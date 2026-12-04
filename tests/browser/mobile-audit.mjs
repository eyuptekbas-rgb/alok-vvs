// Mobile audit (phase 3) — browser emulation, NOT a physical phone.
// Every page at 390 / 430 / 768:
//  - horizontal overflow, clipped text
//  - touch targets < 44 px (inline links in running text are exempt, WCAG 2.5.8)
//  - form controls < 16 px font (iOS zooms on focus)
//  - bottom navigation covering content: at the end of the page the footer must sit fully above it
//  - sticky top bar / bottom nav must not hide a focused element (keyboard navigation)
// Usage: CHROME_PATH=... node tests/browser/mobile-audit.mjs
import { chromium } from "@playwright/test";

const base = process.env.BASE_URL || "http://localhost:3005";
const slugs = ["vvs-installation", "badevaerelse", "kloak", "fjernvarme", "gulvvarme", "varmepumpe", "gasfyr", "varmeservice", "akut-vvs", "service-vedligehold", "fejlfinding", "erhvervsloesninger", "serviceaftaler"];
const paths = ["/", "/services", ...slugs.map((s) => `/services/${s}`), "/tilbud", "/kontakt", "/om-os", "/privatliv", "/betingelser", "/cookies", "/findes-ikke"];
const widths = (process.env.WIDTHS || "390,430,768").split(",").map(Number);

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const problems = [];
for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 1024 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const page = await context.newPage();
  for (const path of paths) {
    await page.goto(base + path, { waitUntil: "networkidle", timeout: 180000 });
    const tag = `[${width}] ${path}`;
    const r = await page.evaluate(() => {
      const out = { overflow: 0, clipped: [], small: [], smallFont: [], footerCovered: null };
      const vw = document.documentElement.clientWidth;
      out.overflow = document.documentElement.scrollWidth - vw;
      const visible = (el) => {
        const s = getComputedStyle(el);
        const b = el.getBoundingClientRect();
        return s.visibility !== "hidden" && s.display !== "none" && b.width > 0 && b.height > 0 && !el.closest("[aria-hidden=true], dialog:not([open]), .sr-only");
      };
      const name = (el) => `${el.tagName.toLowerCase()}"${(el.getAttribute("aria-label") || el.textContent || el.getAttribute("name") || "").trim().replace(/\s+/g, " ").slice(0, 30)}"`;
      // Clipped text: content wider than its box where overflow hides it.
      for (const el of document.querySelectorAll("h1,h2,h3,p,a,button,span,dd,dt,li,label")) {
        if (!visible(el)) continue;
        const s = getComputedStyle(el);
        if ((s.overflowX === "hidden" || s.overflow === "hidden" || s.textOverflow === "ellipsis") && el.scrollWidth > el.clientWidth + 1 && !el.closest('[aria-hidden="true"]')) out.clipped.push(name(el));
      }
      // Touch targets
      for (const el of document.querySelectorAll("a[href], button, input:not([type=hidden]), select, textarea, summary")) {
        if (!visible(el) || el.closest('[aria-hidden="true"]') || el.tabIndex < 0) continue;
        const b = el.getBoundingClientRect();
        const inline = el.tagName === "A" && el.closest("p") && getComputedStyle(el).display === "inline";
        const skip = el.getAttribute("href") === "#indhold";
        if (!inline && !skip && Math.min(b.width, b.height) < 44) out.small.push(`${name(el)} ${Math.round(b.width)}×${Math.round(b.height)}`);
        if (/INPUT|SELECT|TEXTAREA/.test(el.tagName) && parseFloat(getComputedStyle(el).fontSize) < 16) out.smallFont.push(name(el));
      }
      return out;
    });
    if (r.overflow > 0) problems.push(`${tag}: vandret overflow ${r.overflow}px`);
    if (r.clipped.length) problems.push(`${tag}: afklippet tekst: ${[...new Set(r.clipped)].slice(0, 4).join(", ")}`);
    if (r.small.length) problems.push(`${tag}: trykflader < 44px (${r.small.length}): ${[...new Set(r.small)].slice(0, 5).join(", ")}`);
    if (r.smallFont.length) problems.push(`${tag}: formularfelt < 16px skrift: ${r.smallFont.join(", ")}`);

    // Bottom nav vs. footer at the very end of the page.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(150);
    const cover = await page.evaluate(() => {
      const nav = document.querySelector('nav[aria-label="Mobilnavigation"]');
      const footer = document.querySelector("footer");
      if (!nav || getComputedStyle(nav).display === "none") return null;
      const navTop = nav.getBoundingClientRect().top;
      const items = [...footer.querySelectorAll("a, p, li")].map((el) => el.getBoundingClientRect().bottom);
      return { navTop: Math.round(navTop), lastBottom: Math.round(Math.max(...items)) };
    });
    if (cover && cover.lastBottom > cover.navTop) problems.push(`${tag}: bundnav dækker footer (${cover.lastBottom} > ${cover.navTop})`);

    // Keyboard: Tab through the page; the focused element must not be hidden under top bar or bottom nav.
    await page.evaluate(() => window.scrollTo(0, 0));
    const hidden = [];
    for (let i = 0; i < 80; i++) {
      await page.keyboard.press("Tab");
      const h = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body || el.getAttribute("href") === "#indhold" || el.closest("header, nav[aria-label='Mobilnavigation'], dialog")) return null;
        const b = el.getBoundingClientRect();
        const top = document.querySelector("header.lg\\:hidden")?.getBoundingClientRect().bottom ?? 0;
        const navEl = document.querySelector('nav[aria-label="Mobilnavigation"]');
        const bottom = navEl && getComputedStyle(navEl).display !== "none" ? navEl.getBoundingClientRect().top : innerHeight;
        return b.top < top - 1 || b.bottom > bottom + 1 ? `${el.tagName.toLowerCase()}"${(el.textContent || el.getAttribute("name") || "").trim().slice(0, 25)}"` : null;
      });
      if (h) hidden.push(h);
    }
    if (hidden.length) problems.push(`${tag}: fokus skjult under fast navigation (${hidden.length}): ${[...new Set(hidden)].slice(0, 3).join(", ")}`);
  }
  await context.close();
  console.log(`— ${width}px færdig`);
}
await browser.close();
if (problems.length) {
  console.log(`PROBLEMER (${problems.length}):`);
  for (const p of problems) console.log(" -", p);
  process.exit(1);
}
console.log("Ingen problemer fundet.");
