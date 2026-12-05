import { services } from "../../content/services";
import { escapeHtml } from "./escape-html";
import { readSmtpConfig } from "./smtp";

export const MAX_BODY_BYTES = 24 * 1024;
export type RateResult = { allowed: boolean; retryAfter: number };
export type ContactMail = {
  from: string; to: string; replyTo: string; subject: string; html: string; text: string;
};
type Dependencies = {
  env: Record<string, string | undefined>;
  rateLimit: (request: Request) => Promise<RateResult>;
  sendMail: (mail: ContactMail) => Promise<void>;
};

class RequestError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

async function readBody(request: Request): Promise<unknown> {
  const declared = request.headers.get("content-length");
  if (declared && Number(declared) > MAX_BODY_BYTES) {
    throw new RequestError(413, "Beskeden er for stor.");
  }
  const reader = request.body?.getReader();
  if (!reader) throw new RequestError(400, "Ugyldig forespørgsel.");
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RequestError(413, "Beskeden er for stor.");
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch (error) {
    if (error instanceof RequestError) throw error;
    throw new RequestError(400, "Ugyldig JSON.");
  } finally {
    reader.releaseLock();
  }
}

function validate(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new RequestError(400, "Ugyldig forespørgsel.");
  }
  const input = body as Record<string, unknown>;
  function field(key: string, max: number, required = false, multiline = false) {
    const value = input[key] === undefined && !required ? "" : input[key];
    if (typeof value !== "string" || value.length > max) {
      throw new RequestError(400, "Kontrollér felternes indhold og længde.");
    }
    const text = value.trim();
    // Reject header/control characters while allowing line breaks in the message.
    // eslint-disable-next-line no-control-regex
    const controls = multiline ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/ : /[\u0000-\u001f\u007f]/;
    if ((required && !text) || controls.test(value)) {
      throw new RequestError(400, "Kontrollér felternes indhold.");
    }
    return text;
  }
  const website = field("website", 200);
  if (website) return null;
  const name = field("name", 200, true);
  const email = field("email", 254, true);
  const phone = field("phone", 50);
  const service = field("service", 200);
  const message = field("message", 5000, false, true);
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    throw new RequestError(400, "Angiv venligst en gyldig emailadresse.");
  }
  if (phone && !/^[+\d\s().-]+$/.test(phone)) {
    throw new RequestError(400, "Angiv venligst et gyldigt telefonnummer.");
  }
  if (service && !services.some((item) => item.title === service)) {
    throw new RequestError(400, "Vælg en service fra listen.");
  }
  if (input.type !== "contact" && input.type !== "quote") {
    throw new RequestError(400, "Ugyldig formulartype.");
  }
  return { name, email, phone, service, message, type: input.type };
}

export function createContactHandler({ env, rateLimit, sendMail }: Dependencies) {
  return async function POST(request: Request): Promise<Response> {
    const json = (body: object, status = 200, extra: Record<string, string> = {}) =>
      Response.json(body, { status, headers: {
        "Cache-Control": "no-store",
        // A harmless rejected request lets the local browser runner verify the
        // actual server is mocking email before it submits any valid form.
        ...(env.NODE_ENV !== "production" && env.MOCK_EMAIL?.trim().toLowerCase() === "true"
          ? { "X-Alok-Mock-Email": "true" } : {}),
        ...extra,
      } });
    try {
      const production = env.NODE_ENV === "production";
      const mockSetting = env.MOCK_EMAIL?.trim().toLowerCase();
      // Fail closed; never discard production enquiries or fall back to real mail.
      if (production && mockSetting && mockSetting !== "false") {
        return json({ error: "Kontaktformularen er midlertidigt utilgængelig. Ring venligst til os." }, 503);
      }
      const mock = !production && mockSetting === "true";
      // Next may normalize the development Request URL to localhost even when
      // the browser uses 127.0.0.1. Compare its actual Host in development only.
      const requestUrl = new URL(request.url);
      const devOrigin = `${requestUrl.protocol}//${request.headers.get("host") || requestUrl.host}`;
      const expectedOrigin = production ? env.CONTACT_ORIGIN : devOrigin;
      if (!expectedOrigin || (production && !expectedOrigin.startsWith("https://"))) {
        return json({ error: "Kontaktformularen er midlertidigt utilgængelig." }, 503);
      }
      if (request.headers.get("origin") !== expectedOrigin || request.headers.get("sec-fetch-site") === "cross-site") {
        return json({ error: "Forespørgslen blev afvist." }, 403);
      }
      if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
        return json({ error: "Send formularen som JSON." }, 415);
      }
      let limit: RateResult;
      try { limit = await rateLimit(request); }
      catch { return json({ error: "Kontaktformularen er midlertidigt utilgængelig." }, 503); }
      if (!limit.allowed) {
        return json({ error: "For mange forespørgsler. Prøv igen om et minut." }, 429, { "Retry-After": String(limit.retryAfter) });
      }
      const data = validate(await readBody(request));
      if (!data) return json({ success: true });
      if (mock) return json({ success: true }); // No personal information in logs.
      // SMTP settings come only from the server environment; incomplete settings fail closed.
      const smtp = readSmtpConfig(env);
      if (!smtp.ok) return json({ error: "Kontaktformularen er midlertidigt utilgængelig." }, 503);
      const { contactEmail } = smtp.config;

      const formType = data.type === "quote" ? "Tilbudsforespørgsel" : "Kontaktformular";
      const rows = [
        ["Navn", data.name], ["Email", data.email], ["Telefon", data.phone || "Ikke angivet"],
        ["Service", data.service || "Ikke angivet"], ["Besked", data.message || "Ingen besked"],
      ];
      await sendMail({
        from: `Alok VVS <${contactEmail}>`, to: contactEmail, replyTo: data.email,
        subject: `${formType}: ${data.name}`,
        html: `<h2>${formType}</h2>${rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value).replace(/\n/g, "<br>")}</p>`).join("")}`,
        text: `${formType}\n${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}`,
      });
      return json({ success: true });
    } catch (error) {
      if (error instanceof RequestError) return json({ error: error.message }, error.status);
      // Provider responses and request bodies may contain personal data.
      return json({ error: "Kunne ikke sende besked. Prøv igen senere eller ring til os." }, 502);
    }
  };
}
