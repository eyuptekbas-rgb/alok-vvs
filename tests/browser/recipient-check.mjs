// Every form on the site posts to /api/contact with only the known fields (no recipient).
// Requests are intercepted in the browser and answered locally: nothing reaches the server, no mail.
// Usage: CHROME_PATH=... node tests/browser/recipient-check.mjs
import { chromium } from "@playwright/test";
const base = process.env.BASE_URL || "http://localhost:3005";
const slugs = ["vvs-installation", "badevaerelse", "kloak", "fjernvarme", "gulvvarme", "varmepumpe", "gasfyr", "varmeservice", "akut-vvs", "service-vedligehold", "fejlfinding", "erhvervsloesninger", "serviceaftaler"];
const targets = [["/", "#tilbud form"], ["/kontakt", "main form"], ["/tilbud", "main form"], ...slugs.map((s) => [`/services/${s}`, "#tilbud-formular form"])];
const allowed = ["email", "message", "name", "phone", "service", "type", "website"].join(",");
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
let captured = null;
await page.route("**/api/contact", (route) => {
  const r = route.request();
  captured = { path: new URL(r.url()).pathname, method: r.method(), body: r.postDataJSON() };
  route.fulfill({ status: 200, contentType: "application/json", body: '{"success":true}' });
});
let fail = 0;
let forms = 0;
for (const [path, sel] of targets) {
  await page.goto(base + path, { waitUntil: "networkidle" });
  forms += await page.locator("main form").count();
  const form = page.locator(sel);
  captured = null;
  await form.getByLabel("Navn").fill("Test");
  await form.getByLabel("Email").fill("kunde@example.invalid");
  await form.locator('button[type="submit"]').click();
  await page.getByRole("status").first().waitFor({ timeout: 15000 });
  const b = captured?.body || {};
  const keys = Object.keys(b).sort().join(",");
  const ok = captured?.path === "/api/contact" && captured.method === "POST" && keys === allowed && !JSON.stringify(b).includes("alokvvs");
  if (!ok) fail++;
  console.log(`${ok ? "BESTÅET" : "FEJLET "}  ${path}: POST ${captured?.path} type=${b.type} service="${b.service}"`);
}
await browser.close();
console.log(`\n${targets.length - fail}/${targets.length} formularer bestået (${forms} fundet)`);
process.exit(fail ? 1 : 0);
