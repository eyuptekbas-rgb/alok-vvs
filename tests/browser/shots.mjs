// Visual check helper: node tests/browser/shots.mjs <outDir>
import { chromium } from "@playwright/test";
const out = process.argv[2] || "test-results/shots";
const base = process.env.BASE_URL || "http://localhost:3005";
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
for (const [name, viewport, mobile] of [["desktop", { width: 1440, height: 900 }, false], ["mobile", { width: 390, height: 844 }, true]]) {
  const page = await browser.newPage({ viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/${name}-fold.png` });
  await page.screenshot({ path: `${out}/${name}-full.png`, fullPage: true });
  if (!mobile) {
    await page.getByRole("button", { name: "Services" }).hover();
    await page.getByRole("button", { name: "Services" }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${out}/${name}-megamenu.png` });
  } else {
    await page.getByRole("button", { name: "Mere" }).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/${name}-more.png` });
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(name, "horizontal overflow:", overflow, "errors:", errors.length ? errors : "none");
  await page.close();
}
await browser.close();
