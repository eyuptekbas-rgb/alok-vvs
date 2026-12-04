// Homepage quality check: axe WCAG 2.2 AA, form submit, bottom nav, JSON-LD.
// Usage: CHROME_PATH=... node tests/browser/home-check.mjs
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const base = process.env.BASE_URL || "http://localhost:3005";
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
let failed = false;

// Sync with the shared dev rate-limit window before the 2 real (simulated-mail) submissions.
// One probe cannot tell how much of the current window is used, so: send harmless invalid
// requests until the limiter answers 429, then wait its own Retry-After. Afterwards a fresh
// window with 5 free slots is guaranteed (CLAUDE.md: never assume timing).
{
  const probeCtx = await browser.newContext();
  let limited = null;
  for (let i = 0; i < 6 && !limited; i++) {
    const r = await probeCtx.request.post(base + "/api/contact", { data: {}, headers: { Origin: base, "Content-Type": "application/json" } });
    if (r.status() === 429) limited = r;
  }
  await probeCtx.close();
  if (!limited) throw new Error("Rate limit-synkronisering: limiteren svarede aldrig 429");
  await new Promise((r) => setTimeout(r, (Number(limited.headers()["retry-after"]) + 1) * 1000));
}

for (const [name, viewport, mobile] of [["desktop", { width: 1440, height: 900 }, false], ["mobile", { width: 390, height: 844 }, true]]) {
  const context = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile });
  const page = await context.newPage();
  await page.goto(base + "/", { waitUntil: "networkidle" });
  const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).exclude("nextjs-portal").analyze();
  console.log(`[${name}] axe violations: ${axe.violations.length}`);
  for (const v of axe.violations) { failed = true; console.log("  -", v.id, v.impact, v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")); }
  const h1 = await page.locator("h1:visible").count();
  console.log(`[${name}] visible h1: ${h1}`);
  if (h1 !== 1) failed = true;
  if (mobile) {
    const items = await page.getByRole("navigation", { name: "Mobilnavigation" }).locator("li").allInnerTexts();
    console.log(`[${name}] bottom nav:`, items.map((t) => t.trim()).join(", "));
    const hamburger = await page.locator('button[aria-label*="menu" i]').count();
    console.log(`[${name}] hamburger buttons: ${hamburger}`);
  }
  // Form submission through the real UI (server runs with MOCK_EMAIL=true: nothing is sent).
  const form = page.locator("#tilbud form");
  await form.getByLabel("Navn").fill("UI Test");
  await form.getByLabel("Email").fill("ui-test@example.invalid");
  await form.getByLabel("Hvilken service").selectOption("Varmepumpe");
  await form.getByRole("button", { name: /Send forespørgsel/ }).click();
  const ok = await page.getByRole("status").filter({ hasText: "Tak for din forespørgsel" }).waitFor({ timeout: 10000 }).then(() => true).catch(async () => { console.log("  alert:", await page.getByRole("alert").allInnerTexts()); return false; });
  console.log(`[${name}] form submit success state: ${ok}`);
  if (!ok) failed = true;
  await context.close();
}
const page = await browser.newPage();
await page.goto(base + "/");
const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
const parsed = JSON.parse(ld);
console.log("JSON-LD types:", parsed.map((d) => d["@type"]).join(", "), "| offers:", parsed[0].hasOfferCatalog.itemListElement.length, "| address:", "address" in parsed[0]);
await browser.close();
process.exit(failed ? 1 : 0);
