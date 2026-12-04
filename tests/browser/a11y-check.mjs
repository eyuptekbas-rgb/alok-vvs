// Accessibility extras (phase 4) — browser emulation.
// 1) Visible focus: Tab through every page (1280 + 390); each focused element must show an
//    outline (≥ 2 px) or a focus ring (box-shadow). WCAG 2.4.7 / 2.4.11.
// 2) Labels: every form control has an accessible name.
// 3) prefers-reduced-motion: animations/transitions are effectively disabled.
// Usage: CHROME_PATH=... node tests/browser/a11y-check.mjs
import { chromium } from "@playwright/test";

const base = process.env.BASE_URL || "http://localhost:3005";
const slugs = ["vvs-installation", "badevaerelse", "kloak", "fjernvarme", "gulvvarme", "varmepumpe", "gasfyr", "varmeservice", "akut-vvs", "service-vedligehold", "fejlfinding", "erhvervsloesninger", "serviceaftaler"];
const paths = ["/", "/services", ...slugs.map((s) => `/services/${s}`), "/tilbud", "/kontakt", "/om-os", "/privatliv", "/betingelser", "/cookies"];
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const problems = [];
let focusChecked = 0;

for (const [width, mobile] of [[1280, false], [390, true]]) {
  const ctx = await browser.newContext({ viewport: { width, height: mobile ? 844 : 900 }, isMobile: mobile, hasTouch: mobile });
  const page = await ctx.newPage();
  for (const path of paths) {
    await page.goto(base + path, { waitUntil: "networkidle", timeout: 180000 });
    const seen = new Set();
    for (let i = 0; i < 150; i++) {
      await page.keyboard.press("Tab");
      const f = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const s = getComputedStyle(el);
        const outline = s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2;
        const ring = s.boxShadow && s.boxShadow !== "none";
        const id = el.id || el.getAttribute("href") || el.getAttribute("name") || el.textContent.trim().slice(0, 30);
        return { key: el.tagName + "|" + id + "|" + Math.round(el.getBoundingClientRect().top + scrollY), label: `${el.tagName.toLowerCase()} "${id}"`, visible: outline || ring };
      });
      if (!f) continue;
      if (seen.has(f.key)) break; // wrapped around
      seen.add(f.key);
      focusChecked++;
      if (!f.visible) problems.push(`[${width}] ${path}: ingen synlig fokus på ${f.label}`);
    }
    const unlabeled = await page.evaluate(() =>
      [...document.querySelectorAll("input:not([type=hidden]):not([tabindex='-1']), select, textarea")]
        .filter((el) => !el.closest("[aria-hidden=true]"))
        .filter((el) => !(el.labels?.length || el.getAttribute("aria-label") || el.getAttribute("aria-labelledby")))
        .map((el) => el.name),
    );
    if (unlabeled.length) problems.push(`[${width}] ${path}: felter uden label: ${unlabeled.join(", ")}`);
  }
  await ctx.close();
  console.log(`— ${width}px færdig`);
}

// Reduced motion
const rm = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
const page = await rm.newPage();
await page.goto(base + "/", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Mere" }).tap();
const dialog = page.getByRole("dialog", { name: "Mere" });
await dialog.waitFor();
const motion = await page.evaluate(() => {
  const d = document.querySelector("dialog");
  const nav = document.querySelector('nav[aria-label="Mobilnavigation"]');
  const link = document.querySelector("main a");
  const ms = (v) => Math.max(...v.split(",").map((x) => parseFloat(x) * (x.trim().endsWith("ms") ? 1 : 1000)));
  return { sheet: ms(getComputedStyle(d).animationDuration), nav: ms(getComputedStyle(nav).transitionDuration), link: ms(getComputedStyle(link).transitionDuration), smooth: getComputedStyle(document.documentElement).scrollBehavior };
});
for (const [k, v] of Object.entries(motion)) if (k !== "smooth" && v > 1) problems.push(`reduceret bevægelse: ${k} varer stadig ${v} ms`);
await rm.close();
await browser.close();

console.log(`Fokus kontrolleret på ${focusChecked} elementer (alle sider × 1280/390). Reduceret bevægelse: panel ${motion.sheet} ms, bundnav ${motion.nav} ms, links ${motion.link} ms`);
if (problems.length) {
  console.log(`PROBLEMER (${problems.length}):`);
  for (const p of [...new Set(problems)].slice(0, 40)) console.log(" -", p);
  process.exit(1);
}
console.log("Ingen problemer fundet.");
