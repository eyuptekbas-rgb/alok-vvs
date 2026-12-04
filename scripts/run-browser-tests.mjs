// Sequential, local-only browser checks. Run against a development server
// started with MOCK_EMAIL=true. The runner also requires that explicit opt-in
// and verifies the server's dev-only mock marker with a rejected request first.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const raw = process.env.BASE_URL || "http://localhost:3005";
let base;
try {
  const url = new URL(raw);
  if (!["http:", "https:"].includes(url.protocol) ||
      !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) ||
      url.username || url.password || url.pathname !== "/" || url.search || url.hash) throw new Error();
  base = url.origin;
} catch {
  console.error("BASE_URL skal være en lokal http(s)-adresse uden sti, login, query eller fragment.");
  process.exit(2);
}
if (process.env.MOCK_EMAIL?.trim().toLowerCase() !== "true") {
  console.error("Start både den lokale server og testkørslen med MOCK_EMAIL=true. Ingen tests er startet.");
  process.exit(2);
}
try {
  // Cross-site Origin + invalid body: this can never be a valid enquiry.
  const response = await fetch(base + "/api/contact", {
    method: "POST",
    headers: { Origin: "https://mock-verification.invalid", "Sec-Fetch-Site": "cross-site", "Content-Type": "application/json" },
    body: "{}",
    redirect: "error",
    signal: AbortSignal.timeout(30000),
  });
  if (response.status !== 403 || response.headers.get("X-Alok-Mock-Email") !== "true") throw new Error();
} catch {
  console.error("STOP: Den lokale server kunne ikke bekræftes med simuleret mail. Start den med MOCK_EMAIL=true. Ingen formularindsendelser er udført.");
  process.exit(2);
}
const checks = ["regression-check.mjs", "site-check.mjs", "interaction-check.mjs", "mobile-audit.mjs", "mobile-interaction-check.mjs", "recipient-check.mjs", "a11y-check.mjs", "home-check.mjs"];
for (const check of checks) {
  console.log("\nKØRER: " + check);
  const result = spawnSync(process.execPath, [path.join(root, "tests/browser", check)], {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, BASE_URL: base },
  });
  if (result.error || result.status !== 0) {
    console.error("STOP: " + check + " fejlede.");
    process.exit(1);
  }
}
console.log("\nAlle " + checks.length + " browserkontroller bestået. Ingen rigtig maillevering er testet. home-check.mjs inkluderet med rate-limit-sync.");
