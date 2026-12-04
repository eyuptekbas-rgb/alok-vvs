// Mobile interaction check (phase 3) — Chromium device emulation, NOT a physical phone.
// "Mere" sheet (open/close/scroll/focus/scroll lock) and forms (keyboard state, errors, success).
// Form submits are intercepted in the browser (no server call, no mail) except one end-to-end
// submit against the dev server, which runs with MOCK_EMAIL=true.
// Usage: CHROME_PATH=... node tests/browser/mobile-interaction-check.mjs
import { chromium } from "@playwright/test";

const base = process.env.BASE_URL || "http://localhost:3005";
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const results = [];
const assert = (c, m) => {
  if (!c) throw new Error(m);
};
async function check(name, fn) {
  try {
    results.push([true, name, (await fn()) ?? ""]);
  } catch (e) {
    results.push([false, name, String(e?.message || e).split("\n")[0]]);
  }
}
const navState = (page) =>
  page.evaluate(() => {
    const nav = document.querySelector('nav[aria-label="Mobilnavigation"]');
    return { hidden: nav.hasAttribute("data-hidden"), visibility: getComputedStyle(nav).visibility, top: nav.getBoundingClientRect().top };
  });
/** Element fully visible between the sticky top bar and the bottom nav (if the nav is visible). */
const clear = (page, locator) =>
  locator.evaluate((el) => {
    const b = el.getBoundingClientRect();
    const top = document.querySelector("header.lg\\:hidden").getBoundingClientRect().bottom;
    const nav = document.querySelector('nav[aria-label="Mobilnavigation"]');
    const bottom = getComputedStyle(nav).visibility === "visible" ? nav.getBoundingClientRect().top : innerHeight;
    return { ok: b.top >= top - 1 && b.bottom <= bottom + 1, top: Math.round(b.top), bottom: Math.round(b.bottom), area: [Math.round(top), Math.round(bottom)] };
  });

for (const [width, height] of [
  [390, 844],
  [430, 932],
  [768, 1024],
]) {
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: width < 768, hasTouch: true, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const tag = `[${width}]`;

  await check(`${tag} Mere: åbner, fokus i panel, baggrund låst, Luk-knap lukker og returnerer fokus`, async () => {
    await page.goto(base + "/om-os", { waitUntil: "networkidle" });
    await page.evaluate(() => window.scrollTo(0, 600));
    const more = page.getByRole("button", { name: "Mere" });
    await more.tap();
    const dialog = page.getByRole("dialog", { name: "Mere" });
    await dialog.waitFor();
    assert((await more.getAttribute("aria-expanded")) === "true", "aria-expanded ikke true");
    assert(await page.evaluate(() => !!document.activeElement?.closest("dialog")), "fokus ikke i panel");
    assert((await page.evaluate(() => document.documentElement.style.overflow)) === "hidden", "baggrund ikke låst");
    const y = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(200);
    assert((await page.evaluate(() => scrollY)) === y, "baggrunden scrollede");
    await dialog.getByRole("button", { name: "Luk" }).tap();
    await dialog.waitFor({ state: "hidden" });
    assert((await page.evaluate(() => document.activeElement?.textContent?.trim())) === "Mere", "fokus ikke retur til Mere");
    assert((await page.evaluate(() => document.documentElement.style.overflow)) === "", "scroll-lås ikke fjernet");
    assert((await page.evaluate(() => scrollY)) === y, "scrollposition ændret");
  });

  await check(`${tag} Mere: tastatur — Tab bliver i panelet, Escape lukker, fokus retur`, async () => {
    const more = page.getByRole("button", { name: "Mere" });
    await more.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Mere" });
    await dialog.waitFor();
    const outside = [];
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press("Tab");
      const where = await page.evaluate(() => (document.activeElement?.closest("dialog") ? "in" : document.activeElement === document.body ? "body" : document.activeElement?.textContent?.trim().slice(0, 20)));
      if (where !== "in" && where !== "body") outside.push(where);
    }
    assert(!outside.length, `fokus på sidens indhold bag panelet: ${outside.join(", ")}`);
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert((await page.evaluate(() => document.activeElement?.textContent?.trim())) === "Mere", "fokus ikke retur efter Escape");
    return "14 × Tab uden at forlade panelet";
  });

  await check(`${tag} Mere: tryk på baggrund lukker`, async () => {
    await page.getByRole("button", { name: "Mere" }).tap();
    const dialog = page.getByRole("dialog", { name: "Mere" });
    await dialog.waitFor();
    await page.touchscreen.tap(width / 2, 20);
    await dialog.waitFor({ state: "hidden" });
  });

  await check(`${tag} Mere: kan scrolles på lav skærm (landskab/lille højde), sidste punkt nås`, async () => {
    await page.setViewportSize({ width, height: 420 });
    await page.getByRole("button", { name: "Mere" }).tap();
    const dialog = page.getByRole("dialog", { name: "Mere" });
    await dialog.waitFor();
    await page.waitForTimeout(400); // let the 280 ms slide-up animation finish
    const m = await dialog.evaluate((d) => ({ sh: d.scrollHeight, ch: d.clientHeight, max: innerHeight * 0.85 }));
    assert(m.ch <= m.max + 1, `panel højere end 85dvh (${m.ch} > ${m.max})`);
    assert(m.sh > m.ch, "forventede scrollbart indhold ved 420 px højde");
    await dialog.evaluate((d) => d.scrollTo(0, d.scrollHeight));
    const last = dialog.locator("ul").last().locator("li").last();
    const b = await last.boundingBox();
    assert(b.y + b.height <= 420 + 1, "sidste punkt ikke synligt");
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.setViewportSize({ width, height });
    return `indhold ${m.sh}px i ${m.ch}px panel`;
  });

  await check(`${tag} Formular: felter læsbare (≥16 px), korrekte tastaturtyper og autoudfyldning`, async () => {
    await page.goto(base + "/kontakt", { waitUntil: "networkidle" });
    const form = page.locator("main form");
    const info = await form.evaluate((f) =>
      [...f.querySelectorAll("input:not([tabindex='-1']), select, textarea")].map((el) => ({
        name: el.name,
        size: parseFloat(getComputedStyle(el).fontSize),
        type: el.type,
        mode: el.inputMode,
        ac: el.autocomplete,
        h: Math.round(el.getBoundingClientRect().height),
      })),
    );
    for (const i of info) assert(i.size >= 16, `${i.name} skrift ${i.size}px`);
    for (const i of info) assert(i.h >= 44, `${i.name} højde ${i.h}px`);
    const by = Object.fromEntries(info.map((i) => [i.name, i]));
    assert(by.email.type === "email" && by.email.ac === "email", "email-felt");
    assert(by.phone.type === "tel" && by.phone.mode === "tel" && by.phone.ac === "tel", "telefonfelt");
    assert(by.name.ac === "name", "navnefelt");
    return info.map((i) => `${i.name} ${i.size}px/${i.h}px`).join(", ");
  });

  await check(`${tag} Formular: bundnav viger, mens der skrives, og kommer tilbage bagefter`, async () => {
    const form = page.locator("main form");
    await form.getByLabel("Navn").tap();
    await page.waitForTimeout(300);
    let s = await navState(page);
    assert(s.hidden && s.visibility === "hidden", "nav ikke skjult ved fokus i felt");
    await form.getByLabel("Email").focus(); // moving between fields keeps it hidden
    await page.waitForTimeout(100);
    assert((await navState(page)).hidden, "nav dukkede op mellem felter");
    const c = await clear(page, form.getByLabel("Email"));
    assert(c.ok, `fokuseret felt dækket ${JSON.stringify(c)}`);
    await page.locator("h1").tap();
    await page.waitForTimeout(300);
    s = await navState(page);
    assert(!s.hidden && s.visibility === "visible", "nav kom ikke tilbage");
  });

  await check(`${tag} Formular: fejlbesked og feltfejl synlige og ikke dækket`, async () => {
    const form = page.locator("main form");
    await form.getByRole("button", { name: /Send besked/ }).tap();
    const alert = page.locator("main").getByRole("alert");
    await alert.waitFor();
    await page.waitForTimeout(300);
    const c = await clear(page, alert);
    assert(c.ok, `fejlbesked dækket ${JSON.stringify(c)}`);
    assert(await page.evaluate(() => document.activeElement?.getAttribute("role") === "alert"), "fokus ikke på fejlbesked");
    const fieldErr = await form.locator("p[id$='-error']").count();
    assert(fieldErr === 2, `forventede 2 feltfejl, fandt ${fieldErr}`);
    return `"${(await alert.innerText()).trim()}" + ${fieldErr} feltfejl`;
  });

  await check(`${tag} Formular: succesbesked synlig og fokuseret (indsendelse opsnappet i browseren)`, async () => {
    await page.route("**/api/contact", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"success":true}' }));
    const form = page.locator("main form");
    await form.getByLabel("Navn").fill("Test");
    await form.getByLabel("Email").fill("test@example.invalid");
    await form.getByLabel("Besked").fill("Mobiltest");
    await form.getByRole("button", { name: /Send besked/ }).tap();
    const status = page.getByRole("status").filter({ hasText: "Tak for din besked" });
    await status.waitFor();
    await page.waitForTimeout(300);
    const c = await clear(page, status);
    assert(c.ok, `succesbesked dækket ${JSON.stringify(c)}`);
    assert(await page.evaluate(() => document.activeElement?.getAttribute("role") === "status"), "fokus ikke på succesbesked");
    assert(!(await navState(page)).hidden, "bundnav skjult efter succes");
    await page.unroute("**/api/contact");
  });

  await check(`${tag} Footer helt synlig over bundnav ved sidens bund`, async () => {
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(200);
    const last = page.locator("footer ul").last();
    const c = await clear(page, last);
    assert(c.ok, `footer dækket ${JSON.stringify(c)}`);
  });
  await ctx.close();
}

// One end-to-end submit against the dev server (MOCK_EMAIL=true → simulated delivery, no mail).
await check("[390] End-to-end mod dev-server (simuleret levering): /tilbud", async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(base + "/tilbud", { waitUntil: "networkidle" });
  const form = page.locator("main form");
  await form.getByLabel("Navn").fill("Test");
  await form.getByLabel("Email").fill("test@example.invalid");
  await form.getByLabel("Hvilken service").selectOption("Gulvvarme");
  const submit = () => Promise.all([page.waitForResponse("**/api/contact"), form.getByRole("button", { name: /Send forespørgsel/ }).tap()]).then(([r]) => r);
  let res = await submit();
  // The shared dev limiter may still be full from other test files: wait its own Retry-After once.
  if (res.status() === 429) {
    await new Promise((r) => setTimeout(r, (Number(res.headers()["retry-after"]) + 1) * 1000));
    res = await submit();
  }
  await page.getByRole("status").filter({ hasText: "Tak for din forespørgsel" }).waitFor();
  await ctx.close();
  return `server svarede ${res.status()}`;
});
await browser.close();

let failed = 0;
for (const [ok, name, detail] of results) {
  if (!ok) failed++;
  console.log(`${ok ? "BESTÅET" : "FEJLET "}  ${name}${detail ? `  — ${detail}` : ""}`);
}
console.log(`\n${results.length - failed}/${results.length} bestået`);
process.exit(failed ? 1 : 0);
