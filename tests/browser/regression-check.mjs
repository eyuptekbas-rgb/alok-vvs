// Local browser regressions. Every form request is intercepted; no mail is sent.
import assert from "node:assert/strict";
import { chromium } from "@playwright/test";

const base = process.env.BASE_URL || "http://localhost:3005";
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
let checks = 0;
try {
  for (const width of [390, 430, 768, 1280, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    let responseKind = "empty";
    await page.route("**/api/contact", (route) => responseKind === "network"
      ? route.abort("failed")
      : route.fulfill({ status: 200, contentType: "application/json", body: responseKind === "success" ? '{"success":true}' : '{}' }));
    await page.goto(base + "/kontakt", { waitUntil: "networkidle" });
    const footerText = await page.locator("footer").innerText();
    assert.match(footerText, /CVR 46491130/);
    assert.match(footerText, /Lækrogen 66, 2620 Albertslund/);
    // Visible, not only present: the footer address row is on screen when scrolled to.
    const addr = page.locator("footer").getByText("Lækrogen 66, 2620 Albertslund", { exact: true });
    await addr.scrollIntoViewIfNeeded();
    assert.ok(await addr.isVisible(), "adressen er ikke synlig i footeren");
    const h = await page.locator('meta[property="og:image"]').getAttribute("content");
    assert.equal(new URL(h).pathname, "/share-image");
    assert.equal(await page.locator('meta[name="twitter:card"]').getAttribute("content"), "summary_large_image");
    checks++;

    const form = page.locator("main form");
    await form.getByLabel("Navn").fill("Browser Test");
    await form.getByLabel("Email").fill("test@example.invalid");
    await form.getByRole("button", { name: "Send besked" }).click();
    await form.getByRole("alert").waitFor();
    assert.equal(await form.getByRole("status").count(), 0, "HTTP 200 without success must not confirm delivery");
    assert.equal(await form.getByLabel("Email").inputValue(), "test@example.invalid");
    checks++;

    responseKind = "network";
    await form.getByRole("button", { name: "Send besked" }).click();
    await form.getByRole("alert").filter({ hasText: "Vi kunne ikke bekræfte afsendelsen" }).waitFor();
    checks++;
    responseKind = "success";
    await form.getByRole("button", { name: "Send besked" }).click();
    await page.getByRole("status").filter({ hasText: "Tak for din besked" }).waitFor();
    checks++;

    await page.setViewportSize({ width: 390, height: 844 });
    const more = page.getByRole("button", { name: "Mere", exact: true });
    await more.click();
    await page.getByRole("dialog", { name: "Mere" }).waitFor({ state: "visible" });
    await page.setViewportSize({ width: width >= 1024 ? width : 1280, height: 900 });
    await page.waitForFunction(() => !document.querySelector("dialog")?.open && document.documentElement.style.overflow !== "hidden");
    await page.getByRole("navigation", { name: "Hovednavigation", exact: true }).getByRole("link", { name: "Kontakt", exact: true }).click();
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(await more.getAttribute("aria-expanded"), "false");
    await more.click();
    await page.getByRole("dialog", { name: "Mere" }).waitFor({ state: "visible" });
    await page.keyboard.press("Escape");
    await page.getByRole("dialog", { name: "Mere" }).waitFor({ state: "hidden" });
    checks++;
    console.log(`BESTÅET: ${width}px — CVR, synlig adresse, delingsmetadata, ærlig formularfeedback og menu ved skærmskift`);
    await page.close();
  }
  // CVR everywhere it belongs, and still no invented address or VAT claim.
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    // /kontakt is the one page with the full contact block; /tilbud shows only phone + email
    // (the footer below has the rest — no duplicated block). CVR/address in the footer are
    // checked above for every width.
    await page.goto(base + "/tilbud", { waitUntil: "networkidle" });
    const tilbud = await page.locator("main").innerText();
    assert.match(tilbud, /61 48 48 29/, "telefon mangler på /tilbud");
    assert.match(tilbud, /kontakt@alokvvs\.dk/, "email mangler på /tilbud");
    assert.doesNotMatch(tilbud, /Lækrogen 66/, "/tilbud gentager adressen fra footeren");
    await page.goto(base + "/kontakt", { waitUntil: "networkidle" });
    const kontakt = await page.locator("main").innerText();
    assert.match(kontakt, /Lækrogen 66, 2620 Albertslund/, "adresse mangler på /kontakt");
    assert.match(kontakt, /46491130/, "CVR mangler på /kontakt");
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((t) => [JSON.parse(t)].flat());
    const biz = ld.find((d) => d["@type"] === "Plumber");
    assert.deepEqual(biz.identifier, { "@type": "PropertyValue", propertyID: "CVR", value: "46491130" });
    assert.deepEqual(biz.address, { "@type": "PostalAddress", streetAddress: "Lækrogen 66", postalCode: "2620", addressLocality: "Albertslund", addressCountry: "DK" });
    for (const k of ["vatID", "aggregateRating", "review"]) assert.ok(!(k in biz), `JSON-LD må ikke have ${k}`);
    await page.goto(base + "/privatliv", { waitUntil: "networkidle" });
    assert.match(await page.locator("main").innerText(), /Alok VVS, CVR 46491130, Lækrogen 66, 2620 Albertslund, er dataansvarlig/);
    // A page with its own photo keeps it as sharing image (absolute URL), not the fallback card.
    await page.goto(base + "/services/varmepumpe", { waitUntil: "networkidle" });
    const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
    assert.ok(og.startsWith("https://") && og.includes("/images/varmepumpe-parcelhus.jpg"), `og:image: ${og}`);
    assert.ok((await page.locator('meta[name="twitter:image"]').first().getAttribute("content")).includes("varmepumpe-parcelhus.jpg"));
    await page.close();
    checks++;
    console.log("BESTÅET: CVR og adresse på /kontakt (ikke gentaget på /tilbud), JSON-LD PostalAddress (uden moms/anmeldelser) og privatlivspolitik; fotoside beholder eget delingsbillede");
  }

  // Less repetition: one contact box on service pages, a compact "Mere" sheet.
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(base + "/services/gasfyr", { waitUntil: "networkidle" });
    const phoneLinks = await page.locator('main a[href^="tel:"]').count();
    assert.equal(phoneLinks, 1, `servicesiden har ${phoneLinks} telefonlinks i indholdet (forventet 1 kontaktboks)`);
    assert.equal(await page.locator('main a[href^="mailto:"]').count(), 1, "email skal stå ét sted i indholdet");
    await page.goto(base + "/", { waitUntil: "networkidle" });
    assert.equal(await page.locator("main").getByText("Lækrogen 66, 2620 Albertslund").count(), 0, "forsiden gentager adressen fra footeren");
    // Each service page is linked once in the homepage content (no repeated service cards).
    const svcLinks = await page.locator('main a[href^="/services/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    const repeated = svcLinks.filter((h, i) => svcLinks.indexOf(h) !== i);
    assert.deepEqual(repeated, [], `forsiden gentager servicelinks: ${repeated}`);
    assert.equal(new Set(svcLinks).size, 13, `forsiden skal stadig linke alle 13 services (fandt ${new Set(svcLinks).size})`);
    await page.close();

    const m = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await m.goto(base + "/om-os", { waitUntil: "networkidle" });
    await m.getByRole("button", { name: "Mere", exact: true }).tap();
    const dialog = m.getByRole("dialog", { name: "Mere" });
    await dialog.waitFor();
    await m.waitForTimeout(400); // slide-up animation
    const hrefs = await dialog.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    for (const bottom of ["/", "/services", "/tilbud", "/kontakt"]) assert.ok(!hrefs.includes(bottom), `Mere gentager bundnavigationens ${bottom}`);
    const pages = hrefs.filter((h) => h.startsWith("/"));
    assert.equal(new Set(pages).size, pages.length, `gentagne links i Mere: ${pages}`);
    for (const h of ["/om-os", "/privatliv", "/betingelser", "/cookies", "/services#installation", "/services#varme", "/services#akut", "/services#erhverv"]) {
      assert.ok(hrefs.includes(h), `Mere mangler ${h}`);
    }
    const headings = (await dialog.locator("h3").allInnerTexts()).map((t) => t.trim().toLowerCase());
    assert.deepEqual(headings, ["virksomhed", "services", "juridisk"]);
    const text = await dialog.innerText();
    assert.equal(text.split("46491130").length - 1, 1, "CVR skal stå præcis én gang i Mere");
    assert.equal(text.split("Lækrogen 66").length - 1, 1, "adressen skal stå præcis én gang i Mere");
    const box = await dialog.boundingBox();
    const navTop = await m.getByRole("navigation", { name: "Mobilnavigation" }).evaluate((n) => n.getBoundingClientRect().top);
    assert.ok(box.y + box.height <= navTop + 1, `Mere dækker bundnavigationen (${Math.round(box.y + box.height)} > ${Math.round(navTop)})`);
    const small = await dialog.locator("a, button").evaluateAll((els) => els.filter((e) => Math.min(e.getBoundingClientRect().width, e.getBoundingClientRect().height) < 44).length);
    assert.equal(small, 0, "trykflader under 44 px i Mere");
    await m.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await m.close();
    checks++;
    console.log("BESTÅET: én kontaktboks på servicesider, ingen adresse- eller servicegentagelse på forsiden (alle 13 linket én gang); Mere uden dubletter, 3 grupper, CVR/adresse én gang, over bundnavigationen, trykflader ≥ 44 px");
  }

  const context = await browser.newContext();
  const result = await context.request.get(base + "/share-image");
  assert.equal(result.status(), 200);
  assert.match(result.headers()["content-type"], /image\/png/);
  const png = await result.body();
  assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  checks++;
  await context.close();
  console.log(`${checks}/${checks} regressionstjek bestået. Alle formularsvar blev simuleret i browseren.`);
} finally { await browser.close(); }
