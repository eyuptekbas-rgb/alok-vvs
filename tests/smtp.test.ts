import assert from "node:assert/strict";
import { test } from "node:test";
import { readSmtpConfig, smtpTransportOptions } from "../src/lib/contact/smtp";

// Pure configuration tests: nothing here creates a transport or opens a connection.
const ENV = {
  SMTP_HOST: "smtp.simply.com",
  SMTP_PORT: "587",
  SMTP_USER: "kontakt@alokvvs.dk",
  SMTP_PASSWORD: "test-only-secret-marker",
  CONTACT_EMAIL: "kontakt@alokvvs.dk",
};

function config() {
  const result = readSmtpConfig(ENV);
  assert.ok(result.ok);
  return result.config;
}

test("valid Simply.com settings are read", () => {
  assert.deepEqual(config(), {
    host: "smtp.simply.com",
    port: 587,
    user: "kontakt@alokvvs.dk",
    password: "test-only-secret-marker",
    contactEmail: "kontakt@alokvvs.dk",
  });
});

test("port 587 uses STARTTLS and refuses to continue without it", () => {
  const options = smtpTransportOptions(config());
  assert.equal(options.port, 587);
  assert.equal(options.secure, false, "587 starts in plain text and upgrades via STARTTLS");
  assert.equal(options.requireTLS, true, "credentials must never be sent before encryption");
});

test("TLS: at least 1.2, certificate verified against the configured host", () => {
  const { tls } = smtpTransportOptions(config());
  assert.equal(tls.minVersion, "TLSv1.2");
  assert.equal(tls.rejectUnauthorized, true);
  assert.equal(tls.servername, "smtp.simply.com");
});

test("serverless-safe: no pool, bounded timeouts", () => {
  const options = smtpTransportOptions(config());
  assert.equal(options.pool, false);
  for (const key of ["connectionTimeout", "greetingTimeout", "socketTimeout"] as const) {
    assert.ok(options[key] > 0 && options[key] <= 15_000, `${key} must be bounded`);
  }
});

test("no logging and no file/URL access from message content", () => {
  const options = smtpTransportOptions(config());
  assert.equal(options.logger, false);
  assert.equal(options.debug, false);
  assert.equal(options.disableFileAccess, true);
  assert.equal(options.disableUrlAccess, true);
});

test("authentication uses the mailbox from the environment", () => {
  assert.deepEqual(smtpTransportOptions(config()).auth, { user: "kontakt@alokvvs.dk", pass: "test-only-secret-marker" });
});

test("problems never contain any configured value", () => {
  const result = readSmtpConfig({ ...ENV, SMTP_PORT: "465", SMTP_HOST: "bad host", CONTACT_EMAIL: "andet@alokvvs.dk" });
  assert.equal(result.ok, false);
  const output = JSON.stringify(result);
  for (const value of ["test-only-secret-marker", "bad host", "andet@alokvvs.dk", "465"]) {
    assert.ok(!output.includes(value), `must not leak ${value}`);
  }
});
