# Udviklingstjekliste — ALOK VVS v2

Status: `[x]` færdig · `[ ]` mangler · `[~]` delvist / afventer

## Fase 0 — Fundament
- [x] Git-historik bevaret (klonet fra gammelt projekt, branch `v2-rebuild`, ingen remote)
- [x] `CLAUDE.md` med permanente krav
- [x] Next.js + TypeScript (strict) + Tailwind v4, port 3005
- [x] Centraliseret indhold i `src/content/` (virksomhed, 13 services, navigation, forside, medier)
- [x] Sikkerhedsheadere, `.env.example`, `.gitignore`
- [x] Kontakt-API overført (validering, honeypot, Origin-tjek, rate limit) + enhedstests; afsendelse via Simply.com SMTP (se "Mail via Simply.com" nedenfor)
- [x] Originalt logo overført (transparent PNG/WebP, uændret grafik)

## Fase 1 — Desktop-forside ✓ (godkendt af ejeren)
- [x] Header med kontaktlinje, logo, navigation og service-mega-menu (tastatur + Escape)
- [x] Hero med professionelt foto, H1, CTA'er og telefon
- [x] Alle 13 services præsenteret i 4 grupper
- [x] Fremhævede fagområder med fotos
- [x] Arbejdsgang (uden udokumenterede løfter)
- [x] Tilbudsformular på forsiden (virker mod `/api/contact`)
- [x] Footer med kontakt, services, juridiske links
- [x] Responsiv arkitektur: mobil topbar + fast bundnavigation + "Mere"-sheet, safe-area
- [x] JSON-LD (Plumber) med verificerede felter
- [x] Test: typecheck, lint, 46 enhedstests, axe WCAG 2.2 AA (0 fejl desktop+mobil), formular-submit i browser, ingen vandret scroll
- [x] Lighthouse desktop (lokalt prod-build): Performance 100 · Tilgængelighed 100 · Best Practices 96 · SEO 100
- [~] Lighthouse mobil (lokalt, svinger 60–80 pga. maskinbelastning): Tilgængelighed 100 · SEO 100 — finpudses i fase 3
- [x] Best Practices: 404-prefetch-fejlene er væk, da alle sider nu findes (ny Lighthouse-måling i fase 4)
- [x] Ejerens visuelle godkendelse (fase 2 godkendt)

## Fase 2 — Øvrige sider ✓ (godkendt af ejeren)
- [x] `/services` oversigt (4 grupper, genveje til grupper, alle 13 kort)
- [x] `/services/[slug]` × 13, statisk genereret (`dynamicParams = false`): originale beskrivelser og punkter, brødkrumme, kontaktkort, tilbudsformular med forvalgt service, relaterede services, `BreadcrumbList` + `Service` JSON-LD
- [~] FAQ på servicesider: **ikke tilføjet** — kræver svar bekræftet af ejeren
- [x] `/tilbud`, `/kontakt` (formularer mod `/api/contact`)
- [x] `/om-os` (kun bekræftede oplysninger; gamle påstande om erfaring/garanti/faste priser udeladt)
- [x] `/privatliv`, `/betingelser`, `/cookies` — brødtekst ordret overført (maskinelt sammenlignet med gammelt projekt); kun meta-description er ny
- [x] 404-side (også for ukendte service-slugs)
- [x] Formular: feltfejl pr. felt (`aria-invalid` + `aria-describedby`), fokus flyttes til fejl-/succesbesked, klientvalidering spejler servervalidering
- [x] `MOCK_EMAIL` kan ikke give falsk succes i produktion (afvises med 503, dækket af enhedstests)
- [x] Test (dev, simuleret mail): 21 sider × 390/430/768/1280/1440 — status, én h1, ingen vandret overflow, ingen konsolfejl, bundnav/desktopnav korrekt; axe WCAG 2.2 AA 0 fejl ved 390 og 1440; unikke titler/descriptions; canonical; JSON-LD gyldig; 21 interne links OK (`tests/browser/site-check.mjs`)
- [x] Interaktion 12/12 (`tests/browser/interaction-check.mjs`): skip-link, fokusring, mega-menu (Enter/Escape/fokus retur), aktiv-markering, formularfejl, succes, servervalidering, Origin-tjek, honeypot, rate limit (429 vist i UI), bundnav 5 punkter + touch-mål ≥ 44 px, "Mere"-sheet (fokus, Escape, navigation)
- [ ] Lighthouse på undersider (planlagt i fase 4)

## Fase 3 — Mobil-finpudsning ✓ (godkendt af ejeren)
Alle resultater herunder er **browseremulering** (Chromium/Playwright med mobil-viewport, touch og deviceScaleFactor 2) — **ikke** fysisk telefon.
- [x] Mailmodtager: alle 16 formularer sender til `/api/contact` uden modtagerfelt; serveren har fast modtager `kontakt@alokvvs.dk`, kundens validerede email som Reply-To, uændret afsender. 5 nye enhedstests (manipulation af to/cc/bcc/from/replyTo ignoreres; header-injektion og flere adresser afvises). `tests/browser/recipient-check.mjs` 16/16
- [x] Alle 22 sider (inkl. 404) ved 390, 430 og 768: ingen vandret overflow, ingen afklippet tekst, alle trykflader ≥ 44 px (undtagen links i brødtekst, jf. WCAG 2.5.8), formularfelter ≥ 16 px skrift, footer helt synlig over bundnav, tastaturfokus aldrig skjult under topbar/bundnav (`tests/browser/mobile-audit.mjs`)
- [x] Rettet: trykflader for logo, brødkrumme, footer-links, footer-telefon/-email og email i servicekort (kun < 1024 px; desktop uændret)
- [x] Rettet: `scroll-padding-top/bottom` på mobil, så fokus- og anker-scroll ikke ender under topbar eller bundnav
- [x] Rettet: bundnav viger (skjules), mens et tekstfelt har fokus (skærmtastatur), og kommer tilbage bagefter
- [x] Rettet: "Mere"-panel låser baggrundens scroll, `overscroll-contain`, sideplads til safe-area
- [x] Rettet: safe-area i landskab — sidepadding beregnes for venstre og højre side hver for sig; bundnav og panel respekterer `env(safe-area-inset-left/right)`
- [x] Rettet: mindre luft øverst i undersidernes hero på mobil; footer-services i 2 kolonner på mobil
- [x] "Mere"-panel ved 390/430/768: åbner, fokus i panel, Tab forlader ikke panelet, Escape / Luk / tryk på baggrund lukker, fokus retur til "Mere", scrollbart ved 420 px højde, baggrund scroller ikke
- [x] Formularer ved 390/430/768: tastaturtyper (email/tel) og autoudfyldning, fejlbesked + feltfejl synlige og fokuserede, succesbesked synlig og fokuseret, ét end-to-end-kald med simuleret levering (`tests/browser/mobile-interaction-check.mjs` 28/28)
- [x] Desktop 1440: 7 undersider pixel-identiske med fase 2 (0 afvigende pixels); forsiden identisk bortset fra Next-dev-badgen i fase 1-billedet. 1280 + 1440 bestået i `site-check.mjs` (105 side×bredder, axe 0 fejl)
- [ ] **Test på fysisk iPhone (Safari) og Android (Chrome)**: safe-area, skiftende browserhøjde, rigtigt skærmtastatur — kan ikke udføres her
- [x] Ejerens godkendelse af fase 3

## Fase 4 — Afsluttende teknisk kontrol ← **AKTUEL MILEPÆL (afventer godkendelse — IKKE godkendelse til publicering)**
Målt 2026-12-03 på udviklerens Windows-maskine (15,6 GB RAM, 0,7–1,7 GB fri under testene). Browsertests = Chromium-emulering via Playwright, **ikke** fysiske telefoner.

### Rate limit — den ustabile test (dokumenteret årsag)
- [x] Årsag 1 (**testfejl**, direkte årsag): testen antog, at 6 anmodninger fra *andre* testtrin lå i samme faste 60 s-vindue. Målt: 1. tællede anmodning ved 46 s, testens anmodning ved 161 s → to forskellige vinduer → ingen 429.
- [x] Årsag 2 (**svaghed i dev-begrænsningen**): Next dev genindlæser servermoduler ved filændringer i `src/`, og den modul-lokale tæller nulstilles (eksperiment: blokeret → touch af `escape-html.ts` eller `Footer.tsx` → 200). Ikke ved filer uden for `src/`, ikke ved genkompilering af inaktive sider (kontroller A, E, F, G, H).
- [x] Ingen fejl i selve begrænsningen: præcis 5 tilladt, 6. → 429 med `Retry-After`, udløb efter 60 s.
- [x] Rettet: dev-tæller på `globalThis` (overlever genindlæsning); Redis-script sætter udløb når nøglen mangler TTL (`PTTL < 0`) i stedet for kun ved `count == 1`
- [x] Rettet: browsertesten synkroniserer sig med serverens eget `Retry-After` og tester et garanteret nyt vindue (5×200 + 429); UI-tests opsnapper svar i browseren og afhænger ikke af andre trins forbrug. Bestået 2 gange i træk (anden kørsel med aktivt vindue fra første)
- [x] 11 nye enhedstests (alle mod mocks): samtidige anmodninger deler tæller (20 samtidige → 5 tilladt), global loft (60 IP'er → 50), udløb, 6 typer utilgængeligt lager → fail-closed, kun konfigureret platform-header stoles på, IPv6, rå IP sendes aldrig, dev-tæller overlever modul-genindlæsning. Mutationstjek: de to regressionstests fejler mod den gamle kode
- [ ] **Kræver den faktiske hosting**: rigtig Redis (Upstash el.lign.) — atomisk EVAL og TTL; at `x-vercel-forwarded-for`/`x-real-ip` sættes af platformen og ikke kan forfalskes; at origin ikke kan nås direkte uden om platformen. Bemærk: det globale loft (50/min) betyder, at et angreb fra mange IP'er midlertidigt kan lukke formularen (bevidst valg: fail-closed frem for spam)

### Formularer og sikkerhed
- [x] Fast modtager `kontakt@alokvvs.dk`, Reply-To = valideret kundemail, afsender `Alok VVS <CONTACT_EMAIL>` (= `kontakt@alokvvs.dk`, opdateret 2026-12-04); alle 16 formularer → `/api/contact` uden modtagerfelt
- [x] Feltlængder (navn 200, email 254, telefon 50, service 200, besked 5000), maks. 24 KB body (413), JSON-krav (415), Origin + Sec-Fetch-Site (403), honeypot, HTML-escaping af alle 5 specialtegn, CR/LF afvist (ingen header-injektion), forståelige danske fejlbeskeder
- [x] MOCK_EMAIL: produktionsbuild med `MOCK_EMAIL=true` svarede **503** (ingen falsk succes) — testet live
- [x] Ingen `console`-logning i `src/`; ingen `process.env` i klientkomponenter; 0 fund af hemmelige værdier i 46 klientfiler + 49 prerenderede sider; ingen Set-Cookie på sider/API
- [ ] Levering til indbakken er **ikke** verificeret (kræver SMTP-variabler i Vercel + én rigtig testmail fra Preview/Production)

### Sider, tilgængelighed, ydelse
- [x] `site-check.mjs`: 21 sider × 390/430/768/1280/1440 (105) — status, én h1, ingen overflow, nav, ingen konsolfejl, canonical, unikke titler/descriptions, JSON-LD, 21 interne links; axe WCAG 2.2 AA 0 fejl (390 + 1440)
- [x] `a11y-check.mjs` (ny): synlig fokus på alle 2055 fokuserbare elementer (alle sider × 1280/390), alle felter har label, `prefers-reduced-motion` slår animationer/transitioner fra (0,01 ms)
- [x] `interaction-check` 12/12, `mobile-audit` 0 problemer, `mobile-interaction-check` 28/28, `recipient-check` 16/16
- [~] Lighthouse 13.6.0 mod produktionsbuild (lokalt, simuleret throttling, CPU-benchmarkIndex 1560–1810 = belastet maskine). Tilgængelighed / Best Practices / SEO = **100 på alle 14 målinger**. Ydelse mobil: forside 68, services 79, gulvvarme 60, varmepumpe 62, gasfyr 70, kontakt 72, tilbud 74; desktop: 73, 93, 84, 74, 75, 99, 92. CLS 0 overalt; LCP mobil 0,8–1,3 s (3,3–3,7 s på sider med hero-foto). Rapporter: `lighthouse/phase4/`
- [~] Ydelse under 90 skyldes TBT. A/B-måling med reel 4× CPU-throttling: TBT ≈ 0,5–0,8 s (Lighthouse estimerer 4–5 s); uden JS → 0; `text-wrap: balance` og fontskift inden for støj. JS er primært Next/React-basis (103 af 115 kB), 0 ubrugt JS, ingen render-blokering. Fase 1 målte 100 med samme kode ved benchmarkIndex 2300–3000. **Skal genmåles med PageSpeed Insights på den rigtige hosting**
- [ ] Fysisk iPhone (Safari) og Android (Chrome): **ikke udført** — ingen enheder tilgængelige

### Produktionskontrol
- [x] Metadata, canonical, OG, `sitemap.xml` (21 URL'er), `robots.txt` (disallow /api/), manifest, 404 med `noindex`
- [x] JSON-LD (Plumber, WebSite, BreadcrumbList, Service): ingen anmeldelser, geo, priser eller sameAs. CVR (`identifier`) og adresse (`PostalAddress`) tilføjet 2026-12-03, se nedenfor
- [x] Sikkerhedsheadere: nosniff, Referrer-Policy, X-Frame-Options DENY, Permissions-Policy, CSP (object-src/base-uri/frame-ancestors/form-action). HSTS sættes af hostingen (kontrolleres ved lancering)
- [x] Afhængigheder: `npm audit` fandt 1 høj sårbarhed i `sharp` 0.34.5 (libvips/libheif/librsvg) → opgraderet til 0.35.6 (Next 15.5.29 understøtter `^0.35.5`); nu **0 sårbarheder**. Verificeret: AVIF/WebP/JPEG via `/_next/image`, logo-pipeline giver pixel-identisk logo
- [x] Billeder: alle 8 filer findes med registrerede mål; alle 8 Unsplash-sider tjekket online: fotograf stemmer, "Unsplash License" (gratis kommerciel brug, kreditering ikke påkrævet), ingen Unsplash+; alt-tekster passer til motivet
- [x] Git: branch `v2-rebuild`, ingen remote, ingen commits i V2 (31 staged sletninger fra klonet historik, 14 utrackede, `.gitignore` ændret). Gammelt projekt: `master`, ingen remote, uændret (35 linjer i status). Hverken `.vercel`, `vercel.json` eller `.github` findes i nogen af projekterne. `.env.local`, build-output og Lighthouse-rapporter er git-ignoreret
- [x] OG-billede for sider uden foto: `/share-image` (1200×630 PNG, originalt logo, statisk genereret) — sider med eget foto beholder fotoet
- [ ] Search Console: `GOOGLE_SITE_VERIFICATION` sættes af ejeren
- [ ] Google Business Profile (ejeren) — samme navn, telefon og område som sitet

## Lanceringsforberedelse (2026-12-03) — se `LANCERINGSPLAN.md`
Kun læsende undersøgelse; intet ændret i DNS, GitHub eller Vercel.
- [x] DNS: navneservere hos one.com; web peger på one.com og svarer 503; MX hos one.com; **ingen SPF/DKIM/DMARC**
- [x] Vercel: projekt `alok-vvs` findes med `alokvvs.dk` + `www` tilknyttet, men "not configured properly" (DNS peger ikke på Vercel); 4 gamle deployments
- [x] GitHub: ingen remote, `gh` ikke installeret
- [x] Lokal server: den gentagne "lukning" stopper kun Claude Codes baggrunds-shell ved hukommelsespres; Next-serveren kan overleve som forældreløs proces. Vejledning til separat terminal i rapporten
- [x] Genkontrolleret læsende 2026-12-03 kl. 22:20: DNS uændret (one.com; A + **AAAA** for `@` og `www` skal fjernes ved skift; MX bevares; ingen SPF/DKIM/DMARC), Vercel-domæne stadig "not configured properly", alokvvs.dk svarer 503, Git uændret (ingen remote, ingen nye commits), `gh` ikke installeret.
- [x] Trinvis lanceringsrækkefølge (11 trin) tilføjet i `LANCERINGSPLAN.md` afsnit 8
- [ ] Ejerens beslutninger B1–B8 (`LANCERINGSPLAN.md` afsnit 7) — navn, CVR og adresse er nu bekræftet

## Lokale forbedringer (2026-12-03, aften) — kun lokalt, intet publiceret
Navn bevaret: **Alok VVS**. CVR **46491130** (bekræftet af ejeren). Adresse **tom** (`null`), ingen ApS eller anden virksomhedsform tilføjet.
- [x] CVR vises i footer (alle sider), i `ContactDetails` (forside + /tilbud), i privatlivspolitikkens dataansvarlig-afsnit og i JSON-LD som `identifier` (ikke `vatID` — CVR bekræfter ikke momsregistrering). **Bemærk:** privatlivspolitikkens tekst er ændret med indsat CVR ("Alok VVS, CVR 46491130, er dataansvarlig …") — øvrig juridisk tekst ordret
- [x] Delingsbillede og metadata: `/share-image` som fallback i `buildMetadata`; `twitter:card=summary_large_image`; absolutte URL'er via `metadataBase`
- [x] "Mere"-panel lukker ved skift til desktopbredde (`matchMedia(min-width:1024px)`), frigiver fokus og scroll-lås
- [x] Formularer viser kun succes ved `{"success":true}`; HTTP 200 uden success → fejl, formularindhold bevares; netværksfejl → "Vi kunne ikke bekræfte afsendelsen"
- [x] Modtager fast `kontakt@alokvvs.dk` på serveren; Reply-To = valideret kundemail (uændret, dækket af enhedstests + `recipient-check`)
- [x] Browser-runner (`npm run test:browser`) kræver `MOCK_EMAIL=true` og verificerer serverens dev-only markør `X-Alok-Mock-Email` med en afvist forespørgsel, før nogen formular sendes
- [x] Rettet i tests: `home-check.mjs` antog plads i rate limit-vinduet efter én sonde → synkroniserer nu på serverens `Retry-After`; `regression-check.mjs` udvidet med CVR i JSON-LD/kontaktoplysninger/privatlivspolitik, fravær af adresse/moms/anmeldelser og fotosiders eget delingsbillede
- [x] Resultater: lint 0 fejl · TypeScript 0 fejl · **106/106** enhedstests · produktionsbuild OK (31 sider) · browser-suite **8/8** sekventielt ved 390/430/768/1280/1440: regression 27/27, site-check 105 side×bredder 0 problemer, interaktion 12/12, mobil-audit 0 problemer, mobil-interaktion 28/28, modtager 16/16, a11y 0 problemer, forside (axe 0, formular OK)
- [x] Første suite-kørsel fejlede på en forkert antagelse i min nye test (CVR på /kontakt, som bruger egne kort; CVR står dér i footeren) — testen rettet, ikke sitet; anden kørsel 8/8
- [ ] Maillevering kun simuleret — rigtig levering ikke testet

## Visuel opgradering, adresse og nyt logo (2026-12-03, sent) — kun lokalt
**UI-system**
- [x] Knapper: 5 varianter (primary/secondary/ghost/inverse/inverseOutline), radius 12 px, min. 44/48/56 px høje, mørkere tone ved tryk (ingen bevægelse), disabled-tilstand, hvid fokusring på indigo
- [x] Fokus: global `:focus-visible` flyttet til `@layer base` uden `border-radius` (ændrede tidligere elementernes form ved fokus og kunne ikke overstyres); lys accent-ring i den mørke footer (ca. 7:1 mod 2,6:1 før); fokusring tegnes indvendigt i lister med afrundede hjørner
- [x] Formularer: feltkant `#8790a7` = 3,2:1 mod hvid (WCAG 1.4.11; før ca. 1,2:1), indigo fokusring, røde feltfejl med ikon, fejlboks med ikon, succesboks med ikon og telefonnummer. Validering uændret
**Navigation**
- [x] Desktop: aktiv side med indigo understregning (ikke kun farve), Services-knap åben-tilstand, CTA "Få tilbud" med pil, skillelinje før kontakt; mega-menu med gruppetitler + antal, aktiv service markeret (`aria-current`), CTA-kort med knap-systemet
- [x] Mobil: aktivt punkt med indigo "pille" bag ikonet, Få tilbud som afrundet knap, skygge mod indhold; Mere-panel med grupperne "Sider"/"Juridisk", kontaktkort (telefon, email, åbningstid, område, adresse, CVR), tydelig luk-knap. De 5 punkter uændrede
**Sider**
- [x] Forside: tættere sektionsrytme (`section-y`), diskret linjegitter-flade, trust-kort, fagområder med gruppe-labels, alle 13 services i gruppekort med farvet header, nummereret proces med forbindelseslinje (vandret desktop / lodret mobil), tilbudsområde i to dele med kontaktkort
- [x] Servicekort: ens visuelt hoved for alle 13 — foto hvor det findes, ellers indigo flade med stort ikon og gitter (Gasfyr, Kloak m.fl. på lige fod med Gulvvarme/Varmepumpe); gruppe-label, eksisterende highlights, løft/kant/skygge ved hover
- [x] Servicesider: ikon-panel uden foto i samme 4:3-ramme som fotoversionen, highlights som kort, kontaktkort i tilbudssektionen, relaterede services med de nye kort
- [x] Kontakt + Tilbud: todeling information/formular, kontaktkort (telefon, email, åbningstid, område, adresse, CVR), formular-kort med farvet topkant
- [x] Footer: række med kontakt-kort (telefon, email, åbningstid, adresse), brand-kolonne med område + CVR, servicegrupper med skillelinjer, juridiske links (uden misvisende "ekstern"-pile)
- [x] Fjernet ubrugt `ContactDetails.tsx` (erstattet af `ContactCards.tsx`). Ingen nye påstande; "kig forbi" blev bevidst ikke brugt (adressen er ikke bekræftet som besøgsadresse)
**Adresse (bekræftet af ejeren)**
- [x] Lækrogen 66, 2620 Albertslund i `company.ts`, footer, kontaktkort, Mere-panel, privatlivspolitik ("Alok VVS, CVR 46491130, Lækrogen 66, 2620 Albertslund, er dataansvarlig") og JSON-LD `PostalAddress` (streetAddress/postalCode/addressLocality/addressCountry DK). Testet i enhedstest + regressionstest (synlig i footer ved 5 bredder)
**Nyt logo (ejerens fil `public/brand/ALOK VVS Watermark-Free Logo.png`)**
- [x] Kildefilen uændret (kontrolsum verificeret). `scripts/build-logo.mjs` laver filer uden mellemrum: trimmet fuld opløsning (2081×463, ratio 4,49), 640 px, hvid (640 + fuld) og ikoner (logoets egen dråbe på hvid: icon 512, apple-icon 180, icon-192/512)
- [x] Brugt i desktop-header, mobil-topbar, footer (hvid), delingsbillede (`/share-image`) og JSON-LD `logo`/`image`
- [x] Læsbar undertekst: underteksten udgør 13,6 % af logoets højde. Logoet styres nu af bredde (højde automatisk, proportioner bevaret): desktop 360 px (≥1280) / 288 px (1024–1279, telefonnummer vises da som ikonknap), mobil op til 300/320 px ved siden af ringeknappen, footer 320/360 px
- [x] Målt: 390 → 290×64 (undertekst ≈8,8 px) · 430 → 300×67 (≈9,1) · 768 → 320×71 (≈9,7) · 1280/1440 → 360×80 (≈10,9). Ingen vandret overflow, intet overlap med navigation (også 1024/1152/1279: ≥58 px luft). **Begrænsning:** ved 390 px er ≈8,8 px den største mulige undertekst uden at ændre logoet — mere bredde findes ikke ved siden af ringeknappen
- [x] Det gamle logo (`assets/brand/`) og de gamle afledte filer er bevaret, men bruges ikke længere
**Testresultater (efter design + adresse + logo, samlet kørsel)**
- [x] Lint 0 fejl · TypeScript 0 fejl · **107/107** enhedstests · produktionsbuild OK (31 sider)
- [x] Browser-suite **8/8** sekventielt ved 390/430/768/1280/1440 med simuleret mail: regression 27/27 (CVR, synlig adresse, delingsmetadata, formularfeedback, menu ved skærmskift) · site-check 105 side×bredder 0 problemer (axe WCAG 2.2 AA 0 fejl ved 390 + 1440) · interaktion 12/12 · mobil-audit 0 problemer · mobil-interaktion 28/28 · modtager 16/16 · a11y (synlig fokus, labels, reduceret bevægelse) 0 problemer · forside axe 0 (desktop + mobil), formular OK, JSON-LD med adresse
- [x] Tre tidligere kørsler blev bevidst afbrudt, fordi nye instrukser ændrede koden undervejs; kun denne samlede kørsel er resultatet
- [ ] Fysiske telefoner, Lighthouse på det nye design og rigtig maillevering er **ikke** udført

## Færre gentagelser + nyt Mere-panel (2026-12-04) — kun lokalt
**Fjernede gentagelser (informationen findes stadig mindst ét tydeligt sted)**
- [x] Desktop-topbjælke: autorisationsteksten fjernet (står i logoets undertekst lige under)
- [x] Forside-hero: autorisations-badge fjernet (logo + trust-kort); "Område" fjernet fra nøgletal (trust-kort lige under); akut-kortets ekstra telefonknap erstattet af link til Akut VVS (hero har allerede "Ring")
- [x] Forsidens tilbudssektion: kontaktkortene fjernet — footeren lige under viser den fulde kontaktblok; venstre kolonne er nu fastgjort (sticky) ved siden af formularen
- [x] Footer: autorisationssætningen fjernet fra beskrivelsen (logoets undertekst)
- [x] CTA-bånd (/services, /om-os): telefonknap erstattet af "Kontakt os" (telefon i footer-feltet lige under)
- [x] /tilbud: kun telefon + email (overskriften spørger netop om det); adresse/CVR/åbningstid står i footeren
- [x] Mega-menu: telefon + åbningstid fjernet fra kortet (headerens telefonnummer står lige over) → overbliks-kort "Alle 13 services samlet ét sted"
- [x] Servicesider: hero-panel uden åbningstid/område/autorisation (viser gruppens beskrivelse); hero har én CTA; **én kontaktboks** (spørgsmål, telefon, åbningstid, email); formularsektionen viser de eksisterende 4 trin i stedet for gentagne kontaktkort; gruppe-label i panelet fjernet (hero-eyebrow lige ved siden af)
- [x] /kontakt beholder den fulde kontaktblok (siden er netop til kontakt)
**Mere-panel (mobil)**
- [x] Flydende kort lige over bundnavigationen (dækker den ikke), centreret og maks. 576 px på tablet; håndtag, titel, luk-knap
- [x] Én kompakt kontaktdel: Ring (nummer) + Skriv (email) + åbningstid på én linje
- [x] Grupper: Virksomhed (Om os) · Services (4 servicegrupper med ikon og antal → /services#gruppe) · Juridisk (3 dokumenter). Ingen links fra bundnavigationen gentages; ingen dubletter
- [x] CVR og adresse præcis én gang, nederst i lille skrift; ingen kopi af footerens indhold
- [x] Scrollbar på små skærme (390: 884 px indhold i 717 px; 768: 884 i 870); fokusfælde, Escape, luk-knap, tryk udenfor, fokusretur, scroll-lås bevaret
**Test (samlet kørsel)**
- [x] Lint 0 · TypeScript 0 · **107/107** enhedstests · produktionsbuild OK (31 sider)
- [x] Browser-suite **8/8** ved 390/430/768/1280/1440, simuleret mail: regression **28/28** (ny: én kontaktboks på servicesider, ingen adresse-gentagelse på forside og /tilbud, Mere uden bundnav-links/dubletter, grupperne Virksomhed/Services/Juridisk, CVR/adresse én gang, panel over bundnavigationen, trykflader ≥ 44 px) · site-check 105 side×bredder 0 problemer (axe 0) · interaktion 12/12 · mobil-audit 0 problemer · mobil-interaktion 28/28 · modtager 16/16 · a11y 0 problemer · forside axe 0 (desktop + mobil)
- [ ] Fysiske telefoner og Lighthouse er ikke kørt for denne ændring

**Opfølgning (2026-12-04): gentagne servicekort på forsiden**
- [x] Gennemgang af alle 21 sider (sitemap): telefon, email, åbningstid, CVR og adresse står højst én gang i hver sides indhold (juridiske sider uændret — ordret tekst)
- [x] Forsiden linkede samme service op til 3 gange (fotokort + "Alle services" + erhvervsknapper + hero-akutkort). Nu: fotokortene Badeværelse, Varmepumpe, VVS-installation, Fjernvarme (Akut VVS har hero-kortet); "Flere services" viser kun de øvrige 6 services (gruppebeskrivelser fjernet, de gentog navnene ovenfor). Alle 13 services linkes stadig præcis én gang fra forsiden; fuld liste på /services
- [x] Ny regressionstest: ingen gentagne servicelinks på forsiden, alle 13 linket
- [x] Lint 0 · TypeScript 0 · 107/107 · build OK (31 sider) · browser-suite 8/8 (regression 28/28, site-check 0 problemer, interaktion 12/12, mobil-interaktion 28/28, modtager 16/16, a11y 0, forside axe 0)

## Mail via Simply.com (SMTP) — 2026-12-04, godkendt af ejeren, kun lokalt
- [x] Resend fjernet helt (pakke, kode, miljøvariabel, tests og dokumentation); erstattet af Nodemailer over godkendt SMTP mod domænets egen Simply.com-konto (ejeren rettede samme dag udbyderen fra one.com til Simply.com)
- [x] `kontakt@alokvvs.dk` er både login, afsender og modtager (`SMTP_USER` = `CONTACT_EMAIL`, ellers 503); Reply-To = valideret kundemail som adresseobjekt
- [x] Kun port 587 med påkrævet STARTTLS (`requireTLS`; serveren tilbyder AUTH før kryptering), TLS ≥ 1.2, certifikat verificeres; tidsgrænser, ingen pool, ingen logning
- [x] Kontrolleret læsende: `smtp.simply.com:587` tilbyder STARTTLS (TLS 1.3, certifikat `*.simply.com` godkendt) — intet login udført
- [ ] **Afklar:** offentlig DNS (2026-12-04) viser stadig navneservere og MX hos one.com — mail til `kontakt@alokvvs.dk` leveres dermed til one.com, ikke Simply.com, indtil MX flyttes
- [ ] **Afklar med Simply.com:** `smtp.simply.com` svarer "No automated mails or mass-mailing activities allowed", og `websmtp.simply.com` må kun bruges fra Simply.com's egne webservere — skriftlig bekræftelse på, at kontaktformularens mails fra Vercel er tilladt
- [x] Privatlivspolitik: e-mailudbyder ændret fra Resend (USA) til Simply.com (godkendt af ejeren)
- [x] Validering, honeypot, størrelsesgrænse, Origin-tjek, rate limit og fail-closed uændret; tests sender aldrig rigtig mail
- [ ] Rigtig levering fra Vercel til indbakken er **ikke** testet (kræver SMTP-variabler i Vercel og tilladelse)

## Fase 5 — Lancering (kræver ejerens godkendelse)
- [ ] Produktionsmiljøvariabler: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` (Sensitive), `CONTACT_EMAIL`, `CONTACT_ORIGIN=https://alokvvs.dk`, `RATE_LIMIT_REDIS_REST_URL`/`_TOKEN`, `CONTACT_TRUSTED_IP_HEADER`, `NEXT_PUBLIC_SITE_URL`; **`MOCK_EMAIL` må ikke være sat** (ellers 503)
- [ ] Git-repo/GitHub og hostingprojekt oprettes (findes ikke i dag)
- [ ] Efter deployment: PageSpeed Insights, én rigtig testmail til indbakken, test på fysisk iPhone/Android
- [ ] SPF/DKIM/DMARC for Simply.com — officielle værdier fra Simply.com bekræftes først; ændres kun med tilladelse
- [ ] Deployment (IKKE uden tilladelse)
- [ ] Admin-panel (først efter godkendt offentligt site)

## Afventer bekræftelse fra ejeren (bruges IKKE før bekræftet)
**Nødvendigt før lancering** (juridisk/identitet — ikke valgfrit): juridisk virksomhedsnavn og -form, CVR-nummer, geografisk adresse, gyldige autorisationer, kontaktoplysninger/åbningstid, serviceområde, påstande der står på siden i dag, handelsbetingelsernes vilkår, gennemgang af privatlivspolitik. **Valgfrit**: fotos, FAQ, anmeldelser, sociale medier, Om os-historie. Detaljer i `LANCERINGSPLAN.md` afsnit 6.

- [x] CVR-nummer 46491130 (bekræftet 2026-12-03)
- [x] Fysisk adresse: Lækrogen 66, 2620 Albertslund (bekræftet 2026-12-03)
- [ ] Præcist serviceområde (gammelt site: "Sjælland & omegn") — byer/postnumre?
- [ ] Akut VVS uden for åbningstid? (gammelt site nævnte det — tider/vilkår?)
- [ ] "Gratis tilbud" — er tilbud altid gratis?
- [ ] "Faste priser", "garanti", "svar inden for 1–2 hverdage", "mange års erfaring" (stod på det gamle site, ikke dokumenteret)
- [ ] Egne fotos af firma, bil, medarbejdere og udførte opgaver (erstatter stockfotos)
- [ ] Ægte anmeldelser (fx Trustpilot/Google) — kun med link til kilden
- [ ] Sociale medier / Google Business Profile-link
- [ ] FAQ-spørgsmål og -svar pr. service (må først vises, når ejeren har bekræftet svarene)
- [ ] Om os: historie, stiftelsesår, medarbejdere/ejer, egne fotos (siden viser i dag kun bekræftede fakta)
- [ ] Servicebeskrivelser fra det gamle site indeholder påstande, der bevares ordret, men bør bekræftes: Akut VVS "Hurtig responstid", Serviceaftaler "faste priser"/"Fast månedlig pris"/"Prioriteret service", Fejlfinding "Termografisk inspektion"/"moderne udstyr", Erhverv "Industrielle vandbehandlingsanlæg"
- [ ] Handelsbetingelser (ordret fra gammelt site): bekræft 30 dages tilbudsgyldighed, 8 dages betalingsfrist og "Sidst opdateret"-datoer

## Fotos (kilde og licens)
Alle er rigtige fotos fra Unsplash (Unsplash License: gratis kommerciel brug, ingen køb, ingen krav om kreditering). Registreret med fotograf og kilde i `src/content/media.ts`. Ingen AI-billeder.
| Nøgle | Fotograf | Kilde | Brugt på |
|---|---|---|---|
| hero | Timur Shakerzianov | https://unsplash.com/photos/c314Gh8dXAo | Forside, Service & Vedligehold |
| bathroom | Peter Muniz | https://unsplash.com/photos/9OKuf13OidA | Forside, Badeværelse |
| heatPump | alpha innotec | https://unsplash.com/photos/kblddocwPa0 | Forside, Varmepumpe |
| heatingRoom | Immo Wegmann | https://unsplash.com/photos/U0jpGKtMtWE | Forside, Fjernvarme, Varmeservice |
| thermostat | Erik Mclean | https://unsplash.com/photos/fSLI8RdCdyk | Gulvvarme |
| faucet | Jacek Dylag | https://unsplash.com/photos/Vve7XkiUq_Y | VVS Installation |
| repair | Timur Shakerzianov | https://unsplash.com/photos/kxuz4YrLxSc | Forside, Akut VVS |
| bathroomWork | bhagya laxmi | https://unsplash.com/photos/jaP5ClBdIyU | Forside, Om os, Erhvervsløsninger |

Kloak, Gasfyr, Fejlfinding og Serviceaftaler har intet passende foto og viser et grafisk kort med ikon i stedet — erstattes af ejerens egne fotos, når de findes.
