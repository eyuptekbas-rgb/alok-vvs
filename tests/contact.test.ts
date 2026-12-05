import assert from "node:assert/strict";
import { test } from "node:test";
import { createContactHandler, MAX_BODY_BYTES, type ContactMail } from "../src/lib/contact/handler";

// Fake SMTP settings: the handler only reads them. Delivery is always the injected mock below,
// so no test ever opens an SMTP connection or sends a real email.
const SMTP = { SMTP_HOST: "smtp.test.invalid", SMTP_PORT: "587", SMTP_USER: "kontakt@alokvvs.dk", SMTP_PASSWORD: "test-only-not-a-real-password", CONTACT_EMAIL: "kontakt@alokvvs.dk" };

const valid = { name: "Audit Test", email: "audit@example.invalid", phone: "+45 12345678", service: "Varmepumpe", message: "Test only", type: "contact", website: "" };
function request(body: unknown = valid, headers: Record<string, string> = {}) {
  return new Request("https://alokvvs.dk/api/contact", {
    method: "POST", headers: { origin: "https://alokvvs.dk", "content-type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}
function setup(env: Record<string, string | undefined> = {}) {
  const deliveries: ContactMail[] = [];
  const handler = createContactHandler({
    env: { NODE_ENV: "test", ...SMTP, ...env },
    rateLimit: async () => ({ allowed: true, retryAfter: 60 }),
    sendMail: async (mail) => { deliveries.push(mail); },
  });
  return { handler, deliveries };
}
for (const type of ["contact", "quote"]) {
  test(`${type}: successful delivery through injected mail mock`, async () => {
    const { handler, deliveries } = setup();
    const response = await handler(request({ ...valid, type }));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { success: true });
    assert.equal(deliveries.length, 1);
    assert.equal(deliveries[0].to, "kontakt@alokvvs.dk");
    assert.equal(deliveries[0].replyTo, valid.email);
    assert.equal(response.headers.get("cache-control"), "no-store");
  });
}
test("mock mode skips the mail provider", async () => {
  const { handler, deliveries } = setup({ MOCK_EMAIL: "true" });
  assert.equal((await handler(request())).status, 200);
  assert.equal(deliveries.length, 0);
});
for (const setting of ["true", "TRUE", " true ", "1", "enabled"]) {
  test(`production rejects mock configuration ${JSON.stringify(setting)}`, async () => {
    const { handler, deliveries } = setup({ NODE_ENV: "production", MOCK_EMAIL: setting, CONTACT_ORIGIN: "https://alokvvs.dk" });
    assert.equal((await handler(request())).status, 503);
    assert.equal(deliveries.length, 0);
  });
}
for (const [label, body] of Object.entries({
  null: null, array: [], number: 42, empty: {}, whitespace: { ...valid, name: "   " },
  objectName: { ...valid, name: {} }, arrayEmail: { ...valid, email: [valid.email] },
  nullPhone: { ...valid, phone: null }, numericPhone: { ...valid, phone: 123 },
  invalidPhone: { ...valid, phone: "hello" }, invalidEmail: { ...valid, email: "a@b" },
  oversizedName: { ...valid, name: "a".repeat(201) }, oversizedEmail: { ...valid, email: "a".repeat(255) },
  oversizedPhone: { ...valid, phone: "1".repeat(51) }, oversizedMessage: { ...valid, message: "a".repeat(5001) },
  unknownService: { ...valid, service: "not a service" }, wrongType: { ...valid, type: "admin" },
  headerInjection: { ...valid, name: "Name\r\nBcc: other@example.invalid" },
  emailInjection: { ...valid, email: "audit@example.invalid\r\n" },
  invalidHoneypot: { ...valid, website: {} }, objectMessage: { ...valid, message: {} },
})) {
  test(`validation rejects ${label} without delivery`, async () => {
    const { handler, deliveries } = setup();
    assert.equal((await handler(request(body))).status, 400);
    assert.equal(deliveries.length, 0);
  });
}
test("malformed JSON returns 400", async () => {
  assert.equal((await setup().handler(request("{"))).status, 400);
});
test("streamed oversized body returns 413 without content-length", async () => {
  assert.equal((await setup().handler(request("a".repeat(MAX_BODY_BYTES + 1)))).status, 413);
});
test("declared oversized body returns 413", async () => {
  assert.equal((await setup().handler(request(valid, { "content-length": String(MAX_BODY_BYTES + 1) }))).status, 413);
});
test("unsupported content type returns 415", async () => {
  assert.equal((await setup().handler(request(valid, { "content-type": "text/plain" }))).status, 415);
});
test("cross origin and missing origin return 403", async () => {
  for (const origin of ["https://example.invalid", "null", ""]) {
    assert.equal((await setup().handler(request(valid, { origin }))).status, 403);
  }
});
test("cross-site fetch is rejected even with a matching origin", async () => {
  assert.equal((await setup().handler(request(valid, { "sec-fetch-site": "cross-site" }))).status, 403);
});
test("development accepts the actual browser Host when Next normalizes its URL", async () => {
  const { handler, deliveries } = setup({ MOCK_EMAIL: "true" });
  const req = new Request("http://localhost:3105/api/contact", { method: "POST", headers: { host: "127.0.0.1:3105", origin: "http://127.0.0.1:3105", "content-type": "application/json" }, body: JSON.stringify(valid) });
  assert.equal((await handler(req)).status, 200);
  assert.equal(deliveries.length, 0);
});
test("production pins the origin even if the Host header is forged", async () => {
  const { handler, deliveries } = setup({ NODE_ENV: "production", CONTACT_ORIGIN: "https://alokvvs.dk", MOCK_EMAIL: "false" });
  assert.equal((await handler(request(valid, { host: "evil.example", origin: "https://evil.example" }))).status, 403);
  assert.equal(deliveries.length, 0);
  assert.equal((await handler(request())).status, 200);
  assert.equal(deliveries.length, 1);
});
test("honeypot silently discards automated submissions", async () => {
  const { handler, deliveries } = setup();
  assert.equal((await handler(request({ ...valid, website: "spam" }))).status, 200);
  assert.equal(deliveries.length, 0);
});
test("HTML is escaped and multiline text is preserved", async () => {
  const { handler, deliveries } = setup();
  const message = '<script>alert("test")</script>\nSecond line & text';
  assert.equal((await handler(request({ ...valid, message }))).status, 200);
  assert.ok(!deliveries[0].html.includes("<script>"));
  assert.ok(deliveries[0].html.includes("&lt;script&gt;"));
  assert.ok(deliveries[0].html.includes("<br>Second line &amp; text"));
  assert.ok(deliveries[0].text.includes(message));
});
test("production needs an explicit HTTPS origin", async () => {
  for (const CONTACT_ORIGIN of [undefined, "http://alokvvs.dk"]) {
    const { handler, deliveries } = setup({ NODE_ENV: "production", CONTACT_ORIGIN });
    assert.equal((await handler(request())).status, 503);
    assert.equal(deliveries.length, 0);
  }
});
for (const variable of Object.keys(SMTP)) {
  test(`missing ${variable} returns 503 without delivery`, async () => {
    const { handler, deliveries } = setup({ [variable]: undefined });
    assert.equal((await handler(request())).status, 503);
    assert.equal(deliveries.length, 0);
  });
}
for (const [label, change] of Object.entries({
  "port 465": { SMTP_PORT: "465" },
  "port 25": { SMTP_PORT: "25" },
  "CONTACT_EMAIL differs from SMTP_USER": { CONTACT_EMAIL: "andet@alokvvs.dk" },
  "CONTACT_EMAIL with a second address": { CONTACT_EMAIL: "kontakt@alokvvs.dk,x@example.invalid" },
  "SMTP_HOST with scheme": { SMTP_HOST: "smtp://smtp.simply.com" },
  "whitespace-only password": { SMTP_PASSWORD: "   " },
})) {
  test(`invalid SMTP setting (${label}) returns 503 without delivery`, async () => {
    const { handler, deliveries } = setup(change);
    const response = await handler(request());
    assert.equal(response.status, 503);
    assert.equal(deliveries.length, 0);
    assert.ok(!(await response.text()).includes("test-only-not-a-real-password"));
  });
}
test("rate limit returns 429 and Retry-After without delivery", async () => {
  const handler = createContactHandler({ env: {}, rateLimit: async () => ({ allowed: false, retryAfter: 42 }), sendMail: async () => assert.fail("must not deliver") });
  const response = await handler(request());
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "42");
});
test("rate store failure fails closed", async () => {
  const handler = createContactHandler({ env: {}, rateLimit: async () => { throw new Error("offline"); }, sendMail: async () => assert.fail("must not deliver") });
  assert.equal((await handler(request())).status, 503);
});
test("provider failures return a safe error", async () => {
  const handler = createContactHandler({ env: SMTP, rateLimit: async () => ({ allowed: true, retryAfter: 60 }), sendMail: async () => { throw new Error("sensitive-provider-data"); } });
  const response = await handler(request());
  assert.equal(response.status, 502);
  assert.ok(!(await response.text()).includes("sensitive-provider-data"));
});

// Sender and recipient come only from CONTACT_EMAIL on the server: nothing in the request body can change them.
test("recipient and sender cannot be overridden from the request body", async () => {
  const { handler, deliveries } = setup({ NODE_ENV: "production", CONTACT_ORIGIN: "https://alokvvs.dk", MOCK_EMAIL: "false" });
  const tampered = { ...valid, to: "attacker@example.com", cc: "x@example.com", bcc: "y@example.com", recipient: "z@example.com", replyTo: "fake@example.com", from: "fake@example.com" };
  const response = await handler(request(tampered));
  assert.equal(response.status, 200);
  assert.equal(deliveries.length, 1);
  assert.equal(deliveries[0].to, "kontakt@alokvvs.dk");
  assert.equal(deliveries[0].from, "Alok VVS <kontakt@alokvvs.dk>");
  assert.equal(deliveries[0].replyTo, valid.email);
  assert.deepEqual(Object.keys(deliveries[0]).sort(), ["from", "html", "replyTo", "subject", "text", "to"]);
});
test("reply-to is the trimmed, validated customer email", async () => {
  const { handler, deliveries } = setup();
  await handler(request({ ...valid, email: "  kunde@example.invalid  " }));
  assert.equal(deliveries[0].replyTo, "kunde@example.invalid");
});
for (const email of ["a@b.dk\r\nBcc: x@y.dk", "a@b.dk,c@d.dk", "ikke-en-email"]) {
  test(`unsafe reply-to ${JSON.stringify(email)} is rejected without delivery`, async () => {
    const { handler, deliveries } = setup();
    assert.equal((await handler(request({ ...valid, email }))).status, 400);
    assert.equal(deliveries.length, 0);
  });
}
