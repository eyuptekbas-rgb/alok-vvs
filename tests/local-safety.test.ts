import assert from "node:assert/strict";
import { test } from "node:test";
import { createContactHandler } from "../src/lib/contact/handler";
import { checkProductionConfig } from "../src/lib/contact/production-config";
import { localBusinessJsonLd } from "../src/lib/seo/structured-data";
import { buildMetadata } from "../src/lib/seo/metadata";

for (const [mode, mock, expected] of [
  ["development", "true", "true"], ["test", " TRUE ", "true"],
  ["development", "false", null], ["production", "true", null], ["production", "false", null],
] as const) {
  test(`server mock marker: ${mode}/${mock}`, async () => {
    let deliveries = 0;
    const handler = createContactHandler({
      env: { NODE_ENV: mode, MOCK_EMAIL: mock, CONTACT_ORIGIN: "https://alokvvs.dk" },
      rateLimit: async () => { throw new Error("probe must not consume the rate limit"); },
      sendMail: async () => { deliveries++; },
    });
    const response = await handler(new Request("https://alokvvs.dk/api/contact", {
      method: "POST", headers: { origin: "https://mock-verification.invalid", "sec-fetch-site": "cross-site", "content-type": "application/json" }, body: "{}",
    }));
    assert.equal(response.status, mode === "production" && mock === "true" ? 503 : 403);
    assert.equal(response.headers.get("X-Alok-Mock-Email"), expected);
    assert.equal(deliveries, 0);
  });
}

const valid = { CONTACT_ORIGIN: "https://alokvvs.dk", SMTP_HOST: "smtp.simply.com", SMTP_PORT: "587", SMTP_USER: "kontakt@alokvvs.dk", SMTP_PASSWORD: "test-only", CONTACT_EMAIL: "kontakt@alokvvs.dk", RATE_LIMIT_REDIS_REST_URL: "https://redis.example.invalid", RATE_LIMIT_REDIS_REST_TOKEN: "test-token", CONTACT_TRUSTED_IP_HEADER: "x-real-ip" };
test("preflight rejects settings the live handler cannot match exactly", () => {
  for (const change of [
    { CONTACT_ORIGIN: " https://alokvvs.dk " },
    { CONTACT_TRUSTED_IP_HEADER: " x-real-ip " },
    { RATE_LIMIT_REDIS_REST_URL: " https://redis.example.invalid " },
    { NEXT_PUBLIC_SITE_URL: " " },
    { CONTACT_ORIGIN: "https://other.example.invalid" },
  ]) assert.equal(checkProductionConfig({ ...valid, ...change }).ok, false);
});
test("preflight never echoes even a malformed public setting", () => {
  const output = JSON.stringify(checkProductionConfig({ ...valid, CONTACT_ORIGIN: "https://sensitive-marker.example/", NEXT_PUBLIC_SITE_URL: "https://other.example" }));
  assert.ok(!output.includes("sensitive-marker"));
  assert.ok(!output.includes("test-token"));
  assert.ok(!output.includes("test-only"));
});
test("confirmed CVR is an identifier without inventing VAT registration", () => {
  const data = localBusinessJsonLd();
  assert.deepEqual(data.identifier, { "@type": "PropertyValue", propertyID: "CVR", value: "46491130" });
  assert.ok(!("vatID" in data));
});
test("confirmed address is emitted as an exact PostalAddress", () => {
  assert.deepEqual(localBusinessJsonLd().address, {
    "@type": "PostalAddress",
    streetAddress: "Lækrogen 66",
    postalCode: "2620",
    addressLocality: "Albertslund",
    addressCountry: "DK",
  });
});
test("social metadata has a fallback and keeps existing service photos", () => {
  const fallback = buildMetadata({ title: "Kontakt", description: "Kontakt os", path: "/kontakt" });
  assert.match(JSON.stringify(fallback.openGraph), /share-image/);
  const photo = { url: "/images/test.jpg", width: 1200, height: 800, alt: "Existing photo" };
  const existing = buildMetadata({ title: "Service", description: "Service", path: "/services/test", image: photo });
  assert.ok(!JSON.stringify(existing.openGraph).includes("share-image"));
  assert.match(JSON.stringify(existing.openGraph), /images\/test.jpg/);
});
