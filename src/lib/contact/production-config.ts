// src/lib/contact/production-config.ts
// Pure TypeScript function that validates production environment variables.
// No network calls, no file I/O, no side effects. Input is process.env (or any
// Record<string,string|undefined>). Output is a list of problems with variable
// names and descriptions — never values.
//
// Usage from a script:  tsx scripts/check-production.mjs
// Usage in tests:       import { checkProductionConfig } from "./production-config"

import { readSmtpConfig } from "./smtp";

export type ConfigProblem = {
  variable: string;
  description: string;
};

export type ConfigResult = {
  ok: boolean;
  problems: ConfigProblem[];
  // Reminder that passing here only checks variable format, not live integrations.
  note: string;
};

const NOTE =
  "Konfigurationen ser korrekt ud. Det verificerer variable- og formatregler, " +
  "ikke at SMTP-login hos Simply.com virker, at Redis er tilgængeligt, eller at HTTPS-certifikater er gyldige.";

// Same normalisation as the handler: trim + lowercase.
function normaliseMockEmail(raw: string | undefined): string {
  return (raw ?? "").trim().toLowerCase();
}

// A clean HTTPS origin: scheme + host (+ optional port). No path, query, hash, credentials,
// or trailing slash. The handler compares request Origin headers with this value directly.
function parseCleanOrigin(raw: string | undefined): { ok: true; value: string } | { ok: false; reason: string } {
  if (!raw || !raw.trim()) return { ok: false, reason: "Variablen er tom eller mangler." };
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return { ok: false, reason: "Ugyldig URL-syntaks." };
  }
  if (url.protocol !== "https:") {
    return { ok: false, reason: "Skal bruge https://." };
  }
  if (url.username || url.password) {
    return { ok: false, reason: "Må ikke indeholde credentials (userinfo)." };
  }
  if (url.pathname !== "/") {
    return { ok: false, reason: "Skal være en ren origin uden sti (pathname skal være '/')." };
  }
  if (url.search) {
    return { ok: false, reason: "Må ikke indeholde query string." };
  }
  if (url.hash) {
    return { ok: false, reason: "Må ikke indeholde hash-fragment." };
  }
  // Reconstruct the canonical origin (removes trailing slash from pathname).
  const canonical = url.origin; // e.g. "https://alokvvs.dk"
  if (canonical !== raw) {
    // This catches trailing slashes and other non-canonical forms.
    return {
      ok: false,
      reason:
        "Skal matche en ren origin præcis, uden trailing slash, mellemrum eller alternative skrivemåder.",
    };
  }
  return { ok: true, value: canonical };
}

const KNOWN_SITE_URL = "https://alokvvs.dk";

// A valid HTTPS Redis REST URL: https, no credentials in URL.
function parseRedisUrl(raw: string | undefined): { ok: true } | { ok: false; reason: string } {
  if (!raw || !raw.trim()) return { ok: false, reason: "Variablen er tom eller mangler." };
  if (raw !== raw.trim() || !raw.startsWith("https://")) return { ok: false, reason: "Skal starte med https:// uden indledende eller afsluttende mellemrum." };
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return { ok: false, reason: "Ugyldig URL-syntaks." };
  }
  if (url.protocol !== "https:") {
    return { ok: false, reason: "Skal bruge https://." };
  }
  if (url.username || url.password) {
    return {
      ok: false,
      reason: "Må ikke indeholde credentials i URL'en — brug RATE_LIMIT_REDIS_REST_TOKEN i stedet.",
    };
  }
  return { ok: true };
}

// The two header names the rate-limit code accepts (see rate-limit.ts).
const TRUSTED_IP_HEADERS = ["x-vercel-forwarded-for", "x-real-ip"] as const;

export function checkProductionConfig(env: Record<string, string | undefined>): ConfigResult {
  const problems: ConfigProblem[] = [];

  function fail(variable: string, description: string) {
    problems.push({ variable, description });
  }

  // 1. MOCK_EMAIL must be absent, empty, or "false".
  const mockVal = normaliseMockEmail(env.MOCK_EMAIL);
  if (mockVal && mockVal !== "false") {
    fail(
      "MOCK_EMAIL",
      `Er sat til en aktiv værdi. I produktion returnerer handleren 503 for alle forespørgsler, ` +
        `når MOCK_EMAIL er sat til noget andet end tom streng eller "false". Fjern variablen eller sæt den til false.`,
    );
  }

  // 2. CONTACT_ORIGIN: clean HTTPS origin, no trailing slash.
  const originResult = parseCleanOrigin(env.CONTACT_ORIGIN);
  if (!originResult.ok) {
    fail("CONTACT_ORIGIN", originResult.reason);
  }

  // 3. NEXT_PUBLIC_SITE_URL: if set, must match CONTACT_ORIGIN (after normalisation).
  //    If unset, the site's known default (https://alokvvs.dk) is used implicitly.
  {
    const siteUrlRaw = (env.NEXT_PUBLIC_SITE_URL || KNOWN_SITE_URL).replace(/\/$/, "");
    const expectedOrigin = originResult.ok ? originResult.value : KNOWN_SITE_URL;
    if (siteUrlRaw !== expectedOrigin) {
      fail(
        "NEXT_PUBLIC_SITE_URL",
        `Stemmer ikke overens med CONTACT_ORIGIN (efter normalisering af trailing slash). ` +
          "Begge skal pege på samme origin; uden NEXT_PUBLIC_SITE_URL bruges sitets standarddomæne.",
      );
    }
  }

  // 4. SMTP (Simply.com): host, port 587, user, password and CONTACT_EMAIL (= SMTP_USER).
  //    Same rules as the live handler, so the preflight cannot pass a config the handler rejects.
  const smtp = readSmtpConfig(env);
  if (!smtp.ok) {
    for (const p of smtp.problems) fail(p.variable, p.description);
  }

  // 5. RATE_LIMIT_REDIS_REST_URL: valid HTTPS, no credentials in URL.
  const redisUrlResult = parseRedisUrl(env.RATE_LIMIT_REDIS_REST_URL);
  if (!redisUrlResult.ok) {
    fail("RATE_LIMIT_REDIS_REST_URL", redisUrlResult.reason);
  }

  // 6. RATE_LIMIT_REDIS_REST_TOKEN must be present and non-empty.
  if (!env.RATE_LIMIT_REDIS_REST_TOKEN || !env.RATE_LIMIT_REDIS_REST_TOKEN.trim()) {
    fail("RATE_LIMIT_REDIS_REST_TOKEN", "Er tom eller mangler. Påkrævet for Redis-autentifikation.");
  }

  // 7. CONTACT_TRUSTED_IP_HEADER must be one of the two values the code accepts.
  const header = env.CONTACT_TRUSTED_IP_HEADER ?? "";
  if (!TRUSTED_IP_HEADERS.includes(header as (typeof TRUSTED_IP_HEADERS)[number])) {
    fail(
      "CONTACT_TRUSTED_IP_HEADER",
      `Skal være én af: ${TRUSTED_IP_HEADERS.join(", ")}. Aktuel værdi er enten tom eller ikke anerkendt.`,
    );
  }

  return {
    ok: problems.length === 0,
    problems,
    note: problems.length === 0 ? NOTE : "",
  };
}
