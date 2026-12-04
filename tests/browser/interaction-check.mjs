// Interaction check (phase 2): keyboard, focus, mega menu, "Mere" sheet, form errors and success.
// The dev server must run with MOCK_EMAIL=true — no real email is sent.
//
// Rate limiting: the dev limiter is ONE fixed 60 s window shared by all requests. UI checks
// therefore answer /api/contact locally (page.route) and never depend on how many requests
// other steps or earlier runs used. Only the API checks and the self-contained rate-limit
// check talk to the server; they read Retry-After instead of assuming timing.
// Usage: CHROME_PATH=... node tests/browser/interaction-check.mjs
import { chromium } from "@playwright/test";

const base = process.env.BASE_URL || "http://localhost:3005";
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const results = [];
async function check(name, fn) {
  try {
    const detail = await fn();
    results.push([true, name, detail ?? ""]);
  } catch (e) {
    results.push([false, name, String(e?.message || e).split("\n")[0]]);
  }
}
const assert = (cond, msg) => {
  if (!cond) throw new Error(msg);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const apiPost = (page, data, headers = {}) =>
  page.request.post(base + "/api/contact", { data, headers: { Origin: base, "Content-Type": "application/json", ...headers } });
/** For checks that are NOT about rate limiting: if an earlier window is still full, wait it out once. */
async function apiPostUnlimited(page, data, headers) {
  let r = await apiPost(page, data, headers);
  if (r.status() === 429) {
    await sleep((Number(r.headers()["retry-after"]) + 1) * 1000);
    r = await apiPost(page, data, headers);
  }
  return r;
}
/** Answer form posts in the browser (UI-only checks; nothing reaches the server, no mail). */
const fakeSuccess = (page) =>
  page.route("**/api/contact", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"success":true}' }));
const focusInfo = (page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    const cs = el ? getComputedStyle(el) : null;
    return { tag: el?.tagName, text: (el?.textContent || "").trim().slice(0, 40), id: el?.id, outline: cs ? `${cs.outlineStyle} ${cs.outlineWidth}` : "" };
  });

// ---------- Desktop 1440 ----------
const desk = await browser.newContext({ viewport: { width: 1440, height: 900 } });
let page = await desk.newPage();

await check("Skip-link er første tabstop og flytter fokus til indhold", async () => {
  await page.goto(base + "/kontakt", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const f = await focusInfo(page);
  assert(f.text === "Spring til indhold", `første fokus: ${f.text}`);
  assert(f.outline.startsWith("solid"), `fokusring mangler: ${f.outline}`);
  await page.keyboard.press("Enter");
  const after = await focusInfo(page);
  assert(after.id === "indhold", `fokus efter skip-link: ${after.tag}#${after.id}`);
  return `fokusring: ${f.outline}`;
});

await check("Mega-menu: åbner med Enter, lukker med Escape, fokus tilbage", async () => {
  await page.goto(base + "/om-os", { waitUntil: "networkidle" });
  const trigger = page.getByRole("navigation", { name: "Hovednavigation" }).locator("button[aria-expanded]");
  await trigger.focus();
  await page.keyboard.press("Enter");
  assert((await trigger.getAttribute("aria-expanded")) === "true", "åbnede ikke");
  const links = await page.locator(`#${await trigger.getAttribute("aria-controls")} a[href^="/services/"]`).count();
  await page.keyboard.press("Tab");
  const inside = await focusInfo(page);
  await page.keyboard.press("Escape");
  assert((await trigger.getAttribute("aria-expanded")) === "false", "lukkede ikke");
  const f = await focusInfo(page);
  assert(f.tag === "BUTTON", `fokus efter Escape: ${f.tag}`);
  return `${links} servicelinks i panelet, Tab → "${inside.text}"`;
});

await check("Desktop-navigation markerer aktiv side (Services på serviceside)", async () => {
  await page.goto(base + "/services/kloak", { waitUntil: "networkidle" });
  const btn = page.getByRole("navigation", { name: "Hovednavigation" }).locator("button[aria-expanded]");
  const cls = await btn.getAttribute("class");
  assert(cls.includes("text-brand"), "Services ikke markeret aktiv");
  const crumb = await page.getByRole("navigation", { name: "Brødkrumme" }).locator('[aria-current="page"]').innerText();
  assert(crumb === "Kloak", `brødkrumme: ${crumb}`);
});

await check("Kontaktformular: tom indsendelse viser fejl og fokuserer fejlbesked", async () => {
  await page.goto(base + "/kontakt", { waitUntil: "networkidle" });
  const form = page.locator("main form");
  await form.getByRole("button", { name: /Send besked/ }).click();
  const alert = page.locator("main").getByRole("alert");
  await alert.first().waitFor();
  const f = await focusInfo(page);
  assert(f.text.includes("Ret venligst"), `fokus: ${f.text}`);
  assert((await form.getByLabel("Navn").getAttribute("aria-invalid")) === "true", "Navn ikke markeret ugyldig");
  assert((await form.getByLabel("Email").getAttribute("aria-invalid")) === "true", "Email ikke markeret ugyldig");
  const described = await form.getByLabel("Email").getAttribute("aria-describedby");
  const msg = await page.locator(`[id="${described}"]`).innerText();
  return `"${await alert.innerText()}" · email: "${msg}"`;
});

await check("Kontaktformular: ugyldig email og telefon giver feltfejl; fejl forsvinder ved rettelse", async () => {
  const form = page.locator("main form");
  await form.getByLabel("Navn").fill("Test Testesen");
  await form.getByLabel("Email").fill("ikke-en-email");
  await form.getByLabel("Telefon").fill("abc");
  await form.getByRole("button", { name: /Send besked/ }).click();
  await page.waitForTimeout(200);
  assert((await form.getByLabel("Navn").getAttribute("aria-invalid")) === null, "Navn stadig ugyldig");
  assert((await form.getByLabel("Email").getAttribute("aria-invalid")) === "true", "email ikke afvist");
  assert((await form.getByLabel("Telefon").getAttribute("aria-invalid")) === "true", "telefon ikke afvist");
  await form.getByLabel("Telefon").fill("61 48 48 29");
  assert((await form.getByLabel("Telefon").getAttribute("aria-invalid")) === null, "fejl forsvandt ikke");
});

await check("Kontaktformular: gyldig indsendelse viser og fokuserer succesbesked (svar opsnappet i browseren)", async () => {
  await fakeSuccess(page);
  const form = page.locator("main form");
  await form.getByLabel("Email").fill("test@example.invalid");
  await form.getByLabel("Besked").fill("Automatisk test — simuleret levering.");
  await form.getByLabel("Email").press("Enter");
  const status = page.getByRole("status").filter({ hasText: "Tak for din besked" });
  await status.waitFor({ timeout: 15000 });
  const f = await focusInfo(page);
  assert(f.text.includes("Tak for din besked"), `fokus: ${f.text}`);
  await page.unroute("**/api/contact");
});

await check("Serviceside: service forvalgt, 'Få et tilbud' hopper til formularen, indsendelse lykkes (svar opsnappet)", async () => {
  await fakeSuccess(page);
  await page.goto(base + "/services/varmepumpe", { waitUntil: "networkidle" });
  const form = page.locator("#tilbud-formular form");
  const selected = await form.getByLabel("Hvilken service").inputValue();
  assert(selected === "Varmepumpe", `forvalgt: ${selected}`);
  await page.locator("main").getByRole("link", { name: "Få et tilbud" }).first().click();
  await page.waitForTimeout(400);
  assert(page.url().endsWith("#tilbud-formular"), `url: ${page.url()}`);
  await form.getByLabel("Navn").fill("Test Testesen");
  await form.getByLabel("Email").fill("test@example.invalid");
  await form.getByRole("button", { name: /Send forespørgsel/ }).click();
  await page.getByRole("status").filter({ hasText: "Tak for din forespørgsel" }).waitFor({ timeout: 15000 });
  await page.unroute("**/api/contact");
});

await check("Server-validering afviser ugyldige data uden om klienten", async () => {
  const post = (data, headers) => apiPostUnlimited(page, data, headers);
  const bad = await post({ name: "X", email: "ugyldig", type: "contact" });
  const badService = await post({ name: "X", email: "a@b.dk", service: "Opfundet service", type: "quote" });
  const cross = await post({ name: "X", email: "a@b.dk", type: "contact" }, { Origin: "https://evil.example" });
  const honeypot = await post({ name: "X", email: "a@b.dk", type: "contact", website: "spam" });
  assert(bad.status() === 400 && badService.status() === 400 && cross.status() === 403 && honeypot.status() === 200, "uventet status");
  return `ugyldig email ${bad.status()}, opdigtet service ${badService.status()}, fremmed Origin ${cross.status()}, honeypot ${honeypot.status()} (stille afvist)`;
});
await desk.close();

// ---------- Mobile 390 ----------
const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
page = await mob.newPage();

await check("Mobil: bundnav har præcis 5 punkter og markerer Services på serviceside", async () => {
  await page.goto(base + "/services/gasfyr", { waitUntil: "networkidle" });
  const nav = page.getByRole("navigation", { name: "Mobilnavigation" });
  const labels = (await nav.locator("li").allInnerTexts()).map((t) => t.trim());
  assert(labels.join(",") === "Forside,Services,Få tilbud,Kontakt,Mere", labels.join(","));
  const current = await nav.locator('[aria-current="page"]').innerText();
  assert(current.trim() === "Services", `aktiv: ${current}`);
  const hamburger = await page.locator('button[aria-label*="menu" i]').count();
  assert(hamburger === 0, "hamburgermenu fundet");
  const sizes = await nav.locator("a, button").evaluateAll((els) => els.map((e) => Math.round(Math.min(e.getBoundingClientRect().width, e.getBoundingClientRect().height))));
  assert(Math.min(...sizes) >= 44, `touch-mål ${sizes}`);
  return `touch-mål min ${Math.min(...sizes)} px`;
});

await check("Mobil: 'Mere' åbner sheet med fokus indeni; Escape lukker og returnerer fokus", async () => {
  const more = page.getByRole("button", { name: "Mere" });
  await more.tap();
  const dialog = page.getByRole("dialog", { name: "Mere" });
  await dialog.waitFor();
  const inside = await page.evaluate(() => !!document.activeElement?.closest("dialog"));
  assert(inside, "fokus ikke i dialog");
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  const f = await focusInfo(page);
  assert(f.text === "Mere", `fokus efter luk: ${f.text}`);
});

await check("Mobil: navigation via 'Mere' → Handelsbetingelser", async () => {
  await page.getByRole("button", { name: "Mere" }).tap();
  await page.getByRole("dialog", { name: "Mere" }).getByRole("link", { name: "Handelsbetingelser" }).tap();
  await page.waitForURL("**/betingelser");
  await page.getByRole("dialog", { name: "Mere" }).waitFor({ state: "hidden" });
  assert((await page.locator("h1").innerText()) === "Handelsbetingelser", "forkert side");
});

await check("Rate limit (maks. 5/min): selvstændig test — præcis 5 tilladt i nyt vindue, 429 med Retry-After, besked i UI, succes efter udløb (simuleret mail)", async () => {
  const send = () => apiPost(page, { name: "RL Test", email: "rl@example.invalid", type: "contact" });
  // 1) Synchronise with the limiter: send until blocked (state left by earlier steps/runs is unknown),
  //    then wait the server's own Retry-After. Afterwards a fresh window is guaranteed.
  let first = null;
  for (let i = 0; i < 11 && !first; i++) {
    const r = await send();
    if (r.status() === 429) first = r;
  }
  assert(first, "limiteren svarede aldrig 429");
  await sleep((Number(first.headers()["retry-after"]) + 1) * 1000);

  // 2) Fresh window: exactly 5 accepted, the 6th refused with Retry-After and a clear message.
  const statuses = [];
  let last = null;
  for (let i = 0; i < 6; i++) {
    last = await send();
    statuses.push(last.status());
  }
  first = last;
  assert(statuses.join(",") === "200,200,200,200,200,429", `statusser i nyt vindue: ${statuses}`);
  const retryAfter = Number(first.headers()["retry-after"]);
  assert(retryAfter >= 50 && retryAfter <= 60, `Retry-After ${retryAfter}`);
  assert((await first.json()).error.includes("For mange forespørgsler"), "fejltekst");
  const resetAt = Date.now() + retryAfter * 1000;

  // 3) The UI shows the limiter's message (real server response, same window).
  await page.goto(base + "/tilbud", { waitUntil: "networkidle" });
  const form = page.locator("main form");
  await form.getByLabel("Navn").fill("Test Testesen");
  await form.getByLabel("Email").fill("test@example.invalid");
  await form.getByLabel("Hvilken service").selectOption("Kloak");
  await form.getByRole("button", { name: /Send forespørgsel/ }).tap();
  await page.locator("main").getByRole("alert").filter({ hasText: "For mange forespørgsler" }).waitFor({ timeout: 15000 });
  assert(Date.now() < resetAt, "vinduet udløb under UI-trinnet — resultatet er ikke entydigt");

  // 4) After Retry-After the same form succeeds end-to-end (dev server, MOCK_EMAIL=true).
  await sleep(Math.max(0, resetAt - Date.now()) + 1000);
  await form.getByRole("button", { name: /Send forespørgsel/ }).tap();
  await page.getByRole("status").filter({ hasText: "Tak for din forespørgsel" }).waitFor({ timeout: 15000 });
  return `nyt vindue: ${statuses.join(" ")} · Retry-After ${retryAfter}s · UI-besked vist · succes efter udløb`;
});
await mob.close();
await browser.close();

let failed = 0;
for (const [ok, name, detail] of results) {
  if (!ok) failed++;
  console.log(`${ok ? "BESTÅET" : "FEJLET "}  ${name}${detail ? `  — ${detail}` : ""}`);
}
console.log(`\n${results.length - failed}/${results.length} bestået`);
process.exit(failed ? 1 : 0);
