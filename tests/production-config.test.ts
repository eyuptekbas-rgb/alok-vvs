import assert from "node:assert/strict";
import { test } from "node:test";
import { checkProductionConfig } from "../src/lib/contact/production-config";

const VALID: Record<string, string> = {
  CONTACT_ORIGIN: "https://alokvvs.dk",
  SMTP_HOST: "smtp.simply.com",
  SMTP_PORT: "587",
  SMTP_USER: "kontakt@alokvvs.dk",
  SMTP_PASSWORD: "test-only-secret-marker",
  CONTACT_EMAIL: "kontakt@alokvvs.dk",
  RATE_LIMIT_REDIS_REST_URL: "https://redis.example.com",
  RATE_LIMIT_REDIS_REST_TOKEN: "tok_abc",
  CONTACT_TRUSTED_IP_HEADER: "x-vercel-forwarded-for",
};

function withChanges(overrides: Record<string, string | undefined>): Record<string, string | undefined> {
  const env: Record<string, string | undefined> = { ...VALID };
  for (const [k, v] of Object.entries(overrides)) {
    if (v === undefined) delete env[k];
    else env[k] = v;
  }
  return env;
}

function failedVars(env: Record<string, string | undefined>): string[] {
  return checkProductionConfig(env).problems.map((p) => p.variable);
}

// --- Happy path ---

test("valid config passes without problems", () => {
  const result = checkProductionConfig(VALID);
  assert.equal(result.ok, true);
  assert.deepEqual(result.problems, []);
  assert.ok(result.note.length > 0, "note should explain the limitation");
});

test("MOCK_EMAIL absent passes", () => {
  assert.equal(checkProductionConfig(withChanges({ MOCK_EMAIL: undefined })).ok, true);
});

test("MOCK_EMAIL empty string passes", () => {
  assert.equal(checkProductionConfig(withChanges({ MOCK_EMAIL: "" })).ok, true);
});

test("MOCK_EMAIL=false passes", () => {
  assert.equal(checkProductionConfig(withChanges({ MOCK_EMAIL: "false" })).ok, true);
});

test("MOCK_EMAIL=FALSE (uppercase) passes via normalisation", () => {
  assert.equal(checkProductionConfig(withChanges({ MOCK_EMAIL: "FALSE" })).ok, true);
});

test("NEXT_PUBLIC_SITE_URL absent passes (uses site default implicitly)", () => {
  assert.equal(checkProductionConfig(withChanges({ NEXT_PUBLIC_SITE_URL: undefined })).ok, true);
});

test("NEXT_PUBLIC_SITE_URL matches CONTACT_ORIGIN passes", () => {
  assert.equal(checkProductionConfig(withChanges({ NEXT_PUBLIC_SITE_URL: "https://alokvvs.dk" })).ok, true);
});

test("NEXT_PUBLIC_SITE_URL with trailing slash normalises and passes when it matches origin", () => {
  assert.equal(checkProductionConfig(withChanges({ NEXT_PUBLIC_SITE_URL: "https://alokvvs.dk/" })).ok, true);
});

test("both trusted header values are accepted", () => {
  assert.equal(checkProductionConfig(withChanges({ CONTACT_TRUSTED_IP_HEADER: "x-real-ip" })).ok, true);
  assert.equal(checkProductionConfig(withChanges({ CONTACT_TRUSTED_IP_HEADER: "x-vercel-forwarded-for" })).ok, true);
});

// --- MOCK_EMAIL ---

test("MOCK_EMAIL=true fails", () => {
  assert.ok(failedVars(withChanges({ MOCK_EMAIL: "true" })).includes("MOCK_EMAIL"));
});

test("MOCK_EMAIL=TRUE (uppercase) fails via normalisation", () => {
  assert.ok(failedVars(withChanges({ MOCK_EMAIL: "TRUE" })).includes("MOCK_EMAIL"));
});

test("MOCK_EMAIL=1 fails", () => {
  assert.ok(failedVars(withChanges({ MOCK_EMAIL: "1" })).includes("MOCK_EMAIL"));
});

// --- CONTACT_ORIGIN ---

test("CONTACT_ORIGIN absent fails", () => {
  assert.ok(failedVars(withChanges({ CONTACT_ORIGIN: undefined })).includes("CONTACT_ORIGIN"));
});

test("CONTACT_ORIGIN empty fails", () => {
  assert.ok(failedVars(withChanges({ CONTACT_ORIGIN: "" })).includes("CONTACT_ORIGIN"));
});

test("CONTACT_ORIGIN with http:// fails", () => {
  assert.ok(failedVars(withChanges({ CONTACT_ORIGIN: "http://alokvvs.dk" })).includes("CONTACT_ORIGIN"));
});

test("CONTACT_ORIGIN with trailing slash fails", () => {
  assert.ok(failedVars(withChanges({ CONTACT_ORIGIN: "https://alokvvs.dk/" })).includes("CONTACT_ORIGIN"));
});

test("CONTACT_ORIGIN with path fails", () => {
  assert.ok(failedVars(withChanges({ CONTACT_ORIGIN: "https://alokvvs.dk/api" })).includes("CONTACT_ORIGIN"));
});

test("CONTACT_ORIGIN with query fails", () => {
  assert.ok(failedVars(withChanges({ CONTACT_ORIGIN: "https://alokvvs.dk?foo=1" })).includes("CONTACT_ORIGIN"));
});

test("CONTACT_ORIGIN with hash fails", () => {
  assert.ok(failedVars(withChanges({ CONTACT_ORIGIN: "https://alokvvs.dk#top" })).includes("CONTACT_ORIGIN"));
});

test("CONTACT_ORIGIN with credentials fails", () => {
  assert.ok(failedVars(withChanges({ CONTACT_ORIGIN: "https://user:pass@alokvvs.dk" })).includes("CONTACT_ORIGIN"));
});

test("CONTACT_ORIGIN with port is accepted as valid HTTPS origin", () => {
  const env = withChanges({ CONTACT_ORIGIN: "https://alokvvs.dk:8443", NEXT_PUBLIC_SITE_URL: "https://alokvvs.dk:8443" });
  assert.equal(checkProductionConfig(env).ok, true);
});

// --- NEXT_PUBLIC_SITE_URL ---

test("NEXT_PUBLIC_SITE_URL that differs from CONTACT_ORIGIN fails", () => {
  assert.ok(
    failedVars(withChanges({ NEXT_PUBLIC_SITE_URL: "https://other.example.com" })).includes("NEXT_PUBLIC_SITE_URL"),
  );
});

// --- SMTP (Simply.com) ---

for (const variable of ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASSWORD", "CONTACT_EMAIL"]) {
  test(`${variable} absent fails`, () => {
    assert.ok(failedVars(withChanges({ [variable]: undefined })).includes(variable));
  });
  test(`${variable} empty string fails`, () => {
    assert.ok(failedVars(withChanges({ [variable]: "" })).includes(variable));
  });
}

test("SMTP_PASSWORD whitespace-only fails", () => {
  assert.ok(failedVars(withChanges({ SMTP_PASSWORD: "   " })).includes("SMTP_PASSWORD"));
});

for (const port of ["465", "25", "2525", " 587", "587 ", "abc"]) {
  test(`SMTP_PORT ${JSON.stringify(port)} fails (only 587 with STARTTLS)`, () => {
    assert.ok(failedVars(withChanges({ SMTP_PORT: port })).includes("SMTP_PORT"));
  });
}

for (const host of ["smtp://smtp.simply.com", "smtp.simply.com:587", "smtp.simply.com/", " smtp.simply.com", "smtp simply.com", "localhost"]) {
  test(`SMTP_HOST ${JSON.stringify(host)} fails`, () => {
    assert.ok(failedVars(withChanges({ SMTP_HOST: host })).includes("SMTP_HOST"));
  });
}

test("CONTACT_EMAIL must equal SMTP_USER (sender is the authenticated mailbox)", () => {
  assert.ok(failedVars(withChanges({ CONTACT_EMAIL: "andet@alokvvs.dk" })).includes("CONTACT_EMAIL"));
});

test("CONTACT_EMAIL comparison with SMTP_USER ignores letter case", () => {
  assert.equal(checkProductionConfig(withChanges({ CONTACT_EMAIL: "Kontakt@AlokVVS.dk" })).ok, true);
});

for (const value of ["kontakt@alokvvs.dk,x@example.invalid", "Alok <kontakt@alokvvs.dk>", "kontakt@alokvvs", "kontakt @alokvvs.dk"]) {
  test(`CONTACT_EMAIL and SMTP_USER reject ${JSON.stringify(value)}`, () => {
    const vars = failedVars(withChanges({ CONTACT_EMAIL: value, SMTP_USER: value }));
    assert.ok(vars.includes("CONTACT_EMAIL") && vars.includes("SMTP_USER"));
  });
}

test("SMTP problem descriptions never contain the password", () => {
  const env = withChanges({ SMTP_PORT: "25", CONTACT_EMAIL: "andet@alokvvs.dk", SMTP_HOST: "bad host" });
  const output = JSON.stringify(checkProductionConfig(env));
  assert.ok(!output.includes("test-only-secret-marker"));
});

// --- RATE_LIMIT_REDIS_REST_URL ---

test("RATE_LIMIT_REDIS_REST_URL absent fails", () => {
  assert.ok(failedVars(withChanges({ RATE_LIMIT_REDIS_REST_URL: undefined })).includes("RATE_LIMIT_REDIS_REST_URL"));
});

test("RATE_LIMIT_REDIS_REST_URL with http:// fails", () => {
  assert.ok(
    failedVars(withChanges({ RATE_LIMIT_REDIS_REST_URL: "http://redis.example.com" })).includes(
      "RATE_LIMIT_REDIS_REST_URL",
    ),
  );
});

test("RATE_LIMIT_REDIS_REST_URL with credentials fails", () => {
  assert.ok(
    failedVars(
      withChanges({ RATE_LIMIT_REDIS_REST_URL: "https://user:pass@redis.example.com" }),
    ).includes("RATE_LIMIT_REDIS_REST_URL"),
  );
});

// --- RATE_LIMIT_REDIS_REST_TOKEN ---

test("RATE_LIMIT_REDIS_REST_TOKEN absent fails", () => {
  assert.ok(
    failedVars(withChanges({ RATE_LIMIT_REDIS_REST_TOKEN: undefined })).includes("RATE_LIMIT_REDIS_REST_TOKEN"),
  );
});

test("RATE_LIMIT_REDIS_REST_TOKEN empty fails", () => {
  assert.ok(
    failedVars(withChanges({ RATE_LIMIT_REDIS_REST_TOKEN: "" })).includes("RATE_LIMIT_REDIS_REST_TOKEN"),
  );
});

// --- CONTACT_TRUSTED_IP_HEADER ---

test("CONTACT_TRUSTED_IP_HEADER absent fails", () => {
  assert.ok(
    failedVars(withChanges({ CONTACT_TRUSTED_IP_HEADER: undefined })).includes("CONTACT_TRUSTED_IP_HEADER"),
  );
});

test("CONTACT_TRUSTED_IP_HEADER unknown value fails", () => {
  assert.ok(
    failedVars(withChanges({ CONTACT_TRUSTED_IP_HEADER: "x-forwarded-for" })).includes("CONTACT_TRUSTED_IP_HEADER"),
  );
});

test("CONTACT_TRUSTED_IP_HEADER empty string fails", () => {
  assert.ok(
    failedVars(withChanges({ CONTACT_TRUSTED_IP_HEADER: "" })).includes("CONTACT_TRUSTED_IP_HEADER"),
  );
});

// --- Multiple failures reported together ---

test("multiple missing vars all reported in one call", () => {
  const env: Record<string, string | undefined> = {};
  const result = checkProductionConfig(env);
  assert.equal(result.ok, false);
  const vars = result.problems.map((p) => p.variable);
  assert.ok(vars.includes("CONTACT_ORIGIN"), "CONTACT_ORIGIN missing");
  for (const v of ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASSWORD", "CONTACT_EMAIL"]) assert.ok(vars.includes(v), v + " missing");
  assert.ok(vars.includes("RATE_LIMIT_REDIS_REST_URL"), "URL missing");
  assert.ok(vars.includes("RATE_LIMIT_REDIS_REST_TOKEN"), "TOKEN missing");
  assert.ok(vars.includes("CONTACT_TRUSTED_IP_HEADER"), "HEADER missing");
});

test("problem descriptions never mention the actual variable value", () => {
  const env = withChanges({ CONTACT_ORIGIN: "https://secret.internal/path?tok=abc" });
  const result = checkProductionConfig(env);
  for (const p of result.problems) {
    assert.ok(!p.description.includes("secret.internal"), "description must not leak value");
    assert.ok(!p.description.includes("tok=abc"), "description must not leak value");
  }
});
