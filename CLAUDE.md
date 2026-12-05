# ALOK VVS v2 — Permanent projektinstruks

Dette er den permanente instruks for alt arbejde i dette projekt. Læs den før hver opgave.
Rapportér altid til ejeren **på dansk**.

## Projekter

- **Nyt projekt (dette):** `C:\Users\eyupt\Desktop\alok-vvs-v2`, Git-branch `v2-rebuild`
- **Gammelt projekt (KUN læsning):** `C:\Users\eyupt\Desktop\alok-vvs`
  - Må **aldrig** ændres, slettes, formateres, bygges i eller få installeret pakker.
  - Git-historikken fra det gamle projekt er klonet ind her (`--no-local`, ingen hardlinks); remote `origin` er fjernet.

## Faste arbejdsregler

- Ingen `git push`, ingen deployment, ingen ny remote uden udtrykkelig tilladelse.
- Ingen køb, betalte abonnementer eller betalte API'er.
- Intet admin-panel, før det offentlige website er godkendt.
- Localhost kører på **port 3005** (`npm run dev`).
- Test før der rapporteres: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, og visuel kontrol i browser.
- Rækkefølge: desktop-forside først → visuel godkendelse → resten af siderne → mobil-finpudsning → SEO-validering.
- Stop og bed om godkendelse ved hver milepæl i `CHECKLIST.md`.

## Indhold — sandhed frem for alt

- **Opfind aldrig** virksomhedsoplysninger, anmeldelser, kundecitater, tal, årstal, certificeringer, priser, garantier, responstider eller referencer.
- Kun verificerede oplysninger må bruges (se `src/content/company.ts`). Ukendte felter står som `null` og vises ikke.
- Påstande fra det gamle site, som ikke er bekræftet af ejeren, er markeret i `CHECKLIST.md` under "Afventer bekræftelse" og bruges ikke.
- Alle 13 services skal bevares med deres slugs (URL'er må ikke ændres): se `src/content/services.ts`.
- Juridisk indhold (privatliv, betingelser, cookies) overføres ordret fra det gamle projekt og må kun ændres efter aftale.
- **Ingen AI-genererede billeder.** Kun rigtige fotos: ejerens egne (foretrukket) eller frit licenserede (Unsplash-licens), registreret i `src/content/media.ts` med fotograf og kilde.
- Logo: ejerens nye logo `public/brand/ALOK VVS Watermark-Free Logo.png` (indsat 2026-12-03 efter ejerens instruks) må ikke tegnes om eller ændres. Webfiler og ikoner afledes med `node scripts/build-logo.mjs` (trimmer kun transparent margen; proportioner og farver bevares). Det gamle logo ligger fortsat i `assets/brand/`.

## Arkitektur

- Next.js (App Router) + TypeScript (strict) + Tailwind CSS v4. Server Components som standard; `"use client"` kun hvor interaktion kræver det.
- `src/content/` — **alt redaktionelt indhold** samlet ét sted (virksomhed, services, navigation, forside, medier). Komponenter læser kun via `src/content/index.ts`, så indholdskilden senere kan skiftes til et CMS/admin uden at røre komponenterne.
- `src/components/ui/` — små genbrugelige byggeklodser (Button, Container, Section, Eyebrow).
- `src/components/layout/` — Header (desktop + mega-menu), MobileTopBar, BottomNav, MoreSheet, Footer.
- `src/components/home/` — forsidesektioner.
- `src/components/page/` — fælles undersidedele: PageHero, Breadcrumbs (+ JSON-LD), ContactDetails, CtaBand, ServiceCard, LegalPage, RichText.
- `src/content/pages.ts` (undersidetekster) og `src/content/legal.ts` (juridiske tekster, ordret).
- Browsertests: `tests/browser/site-check.mjs` (alle sider × 5 bredder), `interaction-check.mjs` (tastatur, formularer, navigation), `mobile-audit.mjs` (390/430/768), `mobile-interaction-check.mjs` ("Mere"-panel, formularer på mobil), `recipient-check.mjs` (alle formularer → `/api/contact`). `a11y-check.mjs` (fokus, labels, reduceret bevægelse). Det er browseremulering, ikke fysiske telefoner. Kør krævende tests sekventielt (maskinen har begrænset hukommelse) og kun én V2-server ad gangen.
- Rate limit i dev er ét fælles fast 60 s-vindue (på `globalThis`). Tests må ikke antage, at andre trins anmodninger ligger i samme vindue — synkronisér på serverens `Retry-After`. Kræver dev-server på 3005 med `MOCK_EMAIL=true`.
- `src/components/forms/` — formularer (klient) mod `/api/contact`.
- `src/lib/contact/` — server-side validering, rate limiting og SMTP-afsendelse via domænets Simply.com-mailkonto (`smtp.simply.com`) med Nodemailer (`smtp.ts`: kun port 587 med påkrævet STARTTLS; `CONTACT_EMAIL` = `SMTP_USER` er både afsender og modtager). Tests sender aldrig rigtig mail.
- `src/lib/seo/` — metadata-hjælper og strukturerede data (JSON-LD).
- `public/images/` — optimerede billeder (AVIF/WebP via `next/image`). Kildefiler genereres med `npm run images`.

## Design

- Premium skandinavisk: meget luft, rolig typografi, hvid + lyseblå + logoets indigo (`--color-brand`).
- Desktop: professionel header med service-mega-menu, stor fotohero, rolig grid, solid footer.
- Mobil (< 1024 px): app-agtig. Fast **bundnavigation** med 5 punkter: Forside, Services, Få tilbud, Kontakt, Mere. **Ingen hamburgermenu.** "Mere" åbner et bottom sheet. Respektér `env(safe-area-inset-*)`.
- WCAG 2.2 AA: kontrast ≥ 4.5:1, synligt fokus, mål ≥ 24×24 px (vi bruger ≥ 44 px på mobil), skip-link, `prefers-reduced-motion`, semantiske landmarks, ingen information alene via farve.

## SEO

- Server-renderet, crawlbart indhold. Én `h1` pr. side.
- Hver side: unik `title`, `description`, canonical, Open Graph. Brug `buildMetadata()`.
- Individuel side pr. service på `/services/[slug]` (statisk genereret).
- `sitemap.xml`, `robots.txt`, `manifest` genereres af App Router.
- JSON-LD (`Plumber`/`LocalBusiness`) kun med verificerede felter. Ingen `aggregateRating`/`review` uden ægte, dokumenterede anmeldelser.
- Search Console: verifikationskode sættes via miljøvariablen `GOOGLE_SITE_VERIFICATION` (ingen kode i repo).
- Mål: Lighthouse 90+ i alle kategorier; LCP-billede med `priority`, ingen layout-skift.

## Sikkerhed & GDPR

- Hemmeligheder kun i `.env.local` (git-ignoreret). Aldrig i kode, logs eller rapporter. `.env.example` dokumenterer variablerne.
- Formularer: server-side validering, honeypot, størrelsesgrænse, Origin-tjek, rate limiting, fail-closed i produktion, ingen persondata i logs.
- Ingen cookies, ingen sporing/analytics uden forudgående samtykkeløsning og ejerens godkendelse.
- Skrifttyper selvhostes via `next/font` (ingen kald til Google ved runtime).
- Sikkerhedsheadere i `next.config.ts`.
