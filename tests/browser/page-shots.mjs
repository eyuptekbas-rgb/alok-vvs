// Visual check of sub pages: node tests/browser/page-shots.mjs <outDir> [paths...]
import { chromium } from "@playwright/test";
const out = process.argv[2] || "test-results/shots";
const paths = process.argv.slice(3).length ? process.argv.slice(3) : ["/services", "/services/kloak", "/services/varmepumpe", "/tilbud", "/kontakt", "/om-os", "/privatliv"];
const base = process.env.BASE_URL || "http://localhost:3005";
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
for (const [name, viewport, mobile] of [["desktop", { width: 1440, height: 900 }, false], ["mobile", { width: 390, height: 844 }, true]]) {
  const page = await browser.newPage({ viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
  for (const path of paths) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(500);
    const file = `${name}${path.replaceAll("/", "_")}`;
    await page.screenshot({ path: `${out}/${file}.png`, fullPage: true });
  }
  await page.close();
}
await browser.close();
console.log("ok");
