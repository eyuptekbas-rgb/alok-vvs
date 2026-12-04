// Whole-site check (phase 2): every page × 390/430/768/1280/1440.
// - HTTP status, exactly one visible h1, no horizontal overflow, no console errors
// - axe WCAG 2.2 AA at 390 and 1440
// - title/description/canonical present and unique; JSON-LD parses
// - all internal links resolve (no 404)
// Usage: CHROME_PATH=... node tests/browser/site-check.mjs   (server on BASE_URL, default :3005)
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const base = process.env.BASE_URL || "http://localhost:3005";
const slugs = [
  "vvs-installation", "badevaerelse", "kloak", "fjernvarme", "gulvvarme", "varmepumpe", "gasfyr",
  "varmeservice", "akut-vvs", "service-vedligehold", "fejlfinding", "erhvervsloesninger", "serviceaftaler",
];
const paths = ["/", "/services", ...slugs.map((s) => `/services/${s}`), "/tilbud", "/kontakt", "/om-os", "/privatliv", "/betingelser", "/cookies"];
const widths = [390, 430, 768, 1280, 1440];
const axeWidths = new Set([390, 1440]);

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const problems = [];
const seenTitles = new Map();
const seenDescriptions = new Map();
const internalLinks = new Set();
let checks = 0;

for (const width of widths) {
  const mobile = width < 1024;
  const context = await browser.newContext({ viewport: { width, height: mobile ? 844 : 900 }, isMobile: mobile && width < 768, hasTouch: mobile });
  const page = await context.newPage();
  let consoleErrors = [];
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
  page.on("pageerror", (e) => consoleErrors.push(e.message));

  for (const path of paths) {
    consoleErrors = [];
    const res = await page.goto(base + path, { waitUntil: "load", timeout: 180000 });
    await page.waitForLoadState("networkidle").catch(() => {});
    const tag = `[${width}] ${path}`;
    checks++;
    if (res?.status() !== 200) problems.push(`${tag}: status ${res?.status()}`);

    const h1 = await page.locator("h1:visible").count();
    if (h1 !== 1) problems.push(`${tag}: ${h1} synlige h1`);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) {
      const culprits = await page.evaluate(() =>
        [...document.querySelectorAll("body *")]
          .filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
          .slice(0, 3)
          .map((el) => el.tagName + "." + String(el.className).slice(0, 60)),
      );
      problems.push(`${tag}: vandret overflow ${overflow}px ${culprits.join(" | ")}`);
    }

    const bottomNavVisible = await page.getByRole("navigation", { name: "Mobilnavigation" }).isVisible();
    if (bottomNavVisible !== mobile) problems.push(`${tag}: bundnav synlig=${bottomNavVisible}`);
    const desktopNavVisible = await page.getByRole("navigation", { name: "Hovednavigation" }).isVisible().catch(() => false);
    if (!mobile && !desktopNavVisible) problems.push(`${tag}: desktopnavigation ikke synlig`);

    if (width === 1440) {
      const meta = await page.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.getAttribute("content") || "",
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
        ogUrl: document.querySelector('meta[property="og:url"]')?.getAttribute("content") || "",
        robots: document.querySelector('meta[name="robots"]')?.getAttribute("content") || "",
        ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
        links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
      }));
      const expectedCanonical = "https://alokvvs.dk" + (path === "/" ? "" : path);
      if (meta.canonical !== expectedCanonical && meta.canonical !== expectedCanonical + "/") problems.push(`${tag}: canonical ${meta.canonical}`);
      if (!meta.description || meta.description.length < 50) problems.push(`${tag}: kort/manglende description`);
      if (meta.robots.includes("noindex")) problems.push(`${tag}: noindex`);
      if (seenTitles.has(meta.title)) problems.push(`${tag}: dublet-title med ${seenTitles.get(meta.title)}`);
      seenTitles.set(meta.title, path);
      if (seenDescriptions.has(meta.description)) problems.push(`${tag}: dublet-description med ${seenDescriptions.get(meta.description)}`);
      seenDescriptions.set(meta.description, path);
      const types = [];
      for (const raw of meta.ld) {
        try {
          const parsed = JSON.parse(raw);
          for (const d of [parsed].flat()) types.push(d["@type"]);
        } catch {
          problems.push(`${tag}: ugyldig JSON-LD`);
        }
      }
      if (path.startsWith("/services/") && !(types.includes("Service") && types.includes("BreadcrumbList"))) problems.push(`${tag}: mangler Service/BreadcrumbList JSON-LD`);
      if (path !== "/" && !types.includes("BreadcrumbList")) problems.push(`${tag}: mangler BreadcrumbList`);
      for (const href of meta.links) if (href?.startsWith("/")) internalLinks.add(href.split("#")[0] || "/");
      console.log(`${path}  title="${meta.title}" (${meta.title.length})  JSON-LD: ${types.join(", ")}`);
    }

    if (axeWidths.has(width)) {
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .exclude("nextjs-portal")
        .analyze();
      for (const v of axe.violations) problems.push(`${tag}: axe ${v.id} (${v.impact}) ${v.nodes.slice(0, 2).map((n) => n.target.join(" ")).join(" | ")}`);
    }

    const errs = consoleErrors.filter((e) => !/Download the React DevTools|\[HMR\]|\[Fast Refresh\]/.test(e));
    if (errs.length) problems.push(`${tag}: konsolfejl: ${errs.slice(0, 2).join(" || ").slice(0, 200)}`);
  }
  await context.close();
  console.log(`— ${width}px færdig`);
}

// Internal links resolve
const req = await browser.newContext();
for (const href of [...internalLinks].sort()) {
  const r = await req.request.get(base + href, { maxRedirects: 0 });
  if (r.status() >= 400) problems.push(`link ${href}: ${r.status()}`);
}
await req.close();
await browser.close();

console.log(`\nSider×bredder kontrolleret: ${checks} · interne links: ${internalLinks.size}`);
if (problems.length) {
  console.log(`PROBLEMER (${problems.length}):`);
  for (const p of problems) console.log(" -", p);
  process.exit(1);
}
console.log("Ingen problemer fundet.");
