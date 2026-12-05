# Lanceringsplan — ALOK VVS v2

Udarbejdet 2026-12-03 efter fase 4. **Intet i denne plan er udført.** Alle trin kræver ejerens godkendelse.
Undersøgt læsende: offentlig DNS, svar fra alokvvs.dk, Vercel-CLI (projekter, domæner, deployments). Ingen ændringer i DNS, GitHub eller Vercel.
**Genkontrolleret 2026-12-03 kl. 22:20** (læsende): DNS, Vercel-domæne/projekt, live-svar, Git og lokal server — uændret i forhold til tabellen nedenfor.

Virksomhedsidentitet på sitet (bekræftet af ejeren 2026-12-03): **Alok VVS**, **CVR 46491130**, **Lækrogen 66, 2620 Albertslund**. Formularmodtager: **kontakt@alokvvs.dk** (fast på serveren).

## 0. Nuværende situation (faktisk kontrolleret)

| Område | Fund |
|---|---|
| Domæne | `alokvvs.dk` — navneservere hos **one.com** (`ns01/ns02.one.com`) |
| Web i dag | `alokvvs.dk` og `www.alokvvs.dk` peger på one.com — **A** 46.30.213.104 og **AAAA** 2a02:2350:5:10b:8042:2f2b:5e3f:2771 — og svarer **HTTP 503** (Apache) — intet live site |
| TLS | Let's Encrypt-certifikat `*.alokvvs.dk` hos one.com, udløber 19. jan. 2027 |
| Mail ind | MX → one.com (`mx1–mx4.pub.mailpod10-cph3.one.com`) — `kontakt@alokvvs.dk` modtages hos one.com |
| SPF / DKIM / DMARC | **Ingen** TXT-poster på domænet; ingen `_dmarc` |
| Vercel | CLI logget ind. Projekt **`alok-vvs`** findes (oprettet 16. maj 2026, Next.js, Node 24). Domænerne `alokvvs.dk` + `www.alokvvs.dk` er tilknyttet projektet, men Vercel melder **"not configured properly"** (DNS peger ikke på Vercel). 4 gamle deployments fra 201 dage siden (CLI, ikke Git). Projektets miljøvariabler er ikke undersøgt (kræver at mappen linkes — ikke gjort) |
| Git / GitHub | Branch `v2-rebuild`, 1 commit (klonet historik), **ingen remote**, ingen nye commits; arbejdstræet har 31 staged sletninger (gamle filer), 15 utrackede og 1 ændret (`.gitignore`). `gh` er ikke installeret; ingen `.github`/`.vercel`/`vercel.json` i projektet |
| Udgående mail | Simply.com: `smtp.simply.com:587` tilbyder STARTTLS (TLS 1.3, certifikat `*.simply.com`); kontrolleret 2026-12-04 uden login. MX peger dog stadig på one.com (rækken "Mail ind") |
| Redis | Ingen konfiguration fundet lokalt. Ukendt om der findes en Upstash-/Redis-integration i Vercel-kontoen |

## 1. Hosting og domæne

Anbefaling: genbrug Vercel-projektet `alok-vvs` (domænet er allerede tilknyttet) — **beslutning B1**.

1. Udrulningsmåde — **beslutning B2**:
   - a) GitHub-repo (privat) forbundet til Vercel → automatisk deployment ved push (kræver repo + første commit), eller
   - b) Vercel CLI-deployment fra denne mappe (som det gamle site).
2. Primært værtsnavn — **beslutning B3: besluttet 2026-12-05**: `alokvvs.dk` er primær (canonical, sitemap, JSON-LD), `www.alokvvs.dk` → 308-omdirigering til `alokvvs.dk` i Vercel, og `CONTACT_ORIGIN=https://alokvvs.dk`. **Vigtigt:** formularen accepterer kun den Origin, der står i `CONTACT_ORIGIN`; uden omdirigering ville formularer på `www` blive afvist (403).
   - Fund 2026-12-05: Vercel omdirigerede omvendt (`alokvvs.dk` → 307 → `www`), og live-formularen svarede 403 for både `https://alokvvs.dk` og `https://www.alokvvs.dk` som Origin. Produktion kørte desuden commit `506060e` (Resend-versionen). DNS: navneservere hos Simply.com, `alokvvs.dk` A → Vercel, `www` CNAME → Vercel, MX → `mx.simply.com`.
3. Sæt miljøvariabler (afsnit 4) i Vercel **før** første produktionsdeployment. Kontrollér formatet lokalt med `npm run check:production` i en shell, hvor variablerne er sat (scriptet viser kun navne og problemer, aldrig værdier, og kalder ingen tjenester).
4. Deploy til **Preview** først og kontrollér (sider, 404, headere). Forms på Preview vil svare 503/403 (fail-closed, korrekt — Preview har en anden Origin).
5. DNS hos one.com (ejeren/den der har adgang) — **først når Preview er godkendt**:
   - `A  alokvvs.dk → 76.76.21.21` (Vercels anbefaling ifølge `vercel domains inspect`)
   - `www`: CNAME → `cname.vercel-dns.com` (eller A 76.76.21.21)
   - **Fjern** de nuværende poster, der peger på one.com: `A @ 46.30.213.104`, `AAAA @ 2a02:2350:5:10b:8042:2f2b:5e3f:2771`, `A www 46.30.213.104`, `AAAA www 2a02:2350:…:2771`. Bliver AAAA-posterne stående, rammer IPv6-brugere fortsat one.com (503)
   - **Rør ikke MX-posterne** — ellers stopper mail til `kontakt@alokvvs.dk`
   - Behold navneserverne hos one.com (anbefalet; mindste ændring)
6. Vercel udsteder certifikat automatisk, når DNS peger rigtigt. HSTS kontrolleres derefter (`curl -I`).
7. Webhotellet hos one.com bruges ikke længere til web (mail bevares) — **beslutning B4**: skal web-delen opsiges/slukkes?

## Status 2026-12-05 (Vercel, udført efter ejerens godkendelse)

- Domæner: `www.alokvvs.dk` → 308 → `alokvvs.dk`; `alokvvs.dk` har ingen omdirigering (B3).
- Produktionsvariabler: `CONTACT_ORIGIN=https://alokvvs.dk` (pegede før på en `*.vercel.app`-adresse → 403), `SMTP_HOST=smtp.simply.com` og `SMTP_USER=kontakt@alokvvs.dk` rettet (var forkert indtastet), `RESEND_API_KEY` fjernet (nøglen bør også deaktiveres hos Resend).
- Redis (B5): Upstash for Redis `alok-vvs-ratelimit`, plan **Free**, region `fra1` (Frankfurt), ingen auto-upgrade/Prod Pack, forbundet til Production. Integrationens egne variabler hedder `UPSTASH_RL_*`; værdierne er kopieret til `RATE_LIMIT_REDIS_REST_URL`/`_TOKEN` (Secret). `CONTACT_TRUSTED_IP_HEADER=x-vercel-forwarded-for` (Secret).
- Kontrol: `check:production` OK mod de rigtige værdier; Redis accepterer rate-limit-scriptet (`EVAL`, testnøgler med 10 s TTL). Ingen mail sendt; SMTP-login ikke testet.
- Efter deployment (ikke udført): JSON-anmodning med tom krop fra `https://alokvvs.dk` skal give **400** (Origin + Redis virker, ingen mail), ikke 403/503.

## 2. Begrænsning af henvendelser i produktion (Redis)

Koden kræver i produktion en delt Redis med REST-API, der understøtter `EVAL` (Upstash er kompatibel). Uden den svarer formularen **503** (fail-closed) — det er korrekt, men betyder: **ingen henvendelser før Redis er sat op**.

1. Opret Redis — **beslutning B5** (Upstash via Vercel Marketplace har en gratis plan; ingen køb uden ejerens godkendelse). Region i EU (fx Frankfurt) af hensyn til GDPR.
2. Overfør REST-URL og token til projektets egne navne (Marketplace-integrationen opretter typisk `KV_REST_API_URL`/`KV_REST_API_TOKEN` eller `UPSTASH_REDIS_REST_URL`/`_TOKEN` — koden læser **kun** `RATE_LIMIT_REDIS_REST_URL`/`RATE_LIMIT_REDIS_REST_TOKEN`).
3. Sæt `CONTACT_TRUSTED_IP_HEADER=x-vercel-forwarded-for`.
4. Verificér efter deployment (ikke udført — kræver hosting): 6 henvendelser fra samme IP inden for et minut → den 6. får 429; efter 60 s igen tilladt; nøgler i Redis har TTL; at header'en sættes af Vercel.
5. Bemærk: globalt loft 50/min → et angreb fra mange IP'er kan midlertidigt lukke formularen (bevidst fail-closed). Vercel Firewall kan supplere senere (valgfrit).

## 3. Mail via Simply.com (SMTP)

Formularerne sender via domænets egen mailkonto hos Simply.com med Nodemailer (godkendt SMTP). Resend bruges ikke.

Afsender: `Alok VVS <kontakt@alokvvs.dk>` · Modtager: `kontakt@alokvvs.dk` · Login: `kontakt@alokvvs.dk` · Reply-To: kundens validerede email. `CONTACT_EMAIL` skal være lig `SMTP_USER`, ellers svarer formularen 503.

1. Server `smtp.simply.com`, **kun port 587 med STARTTLS**; brugernavn = den fulde mailadresse; login påkrævet (Simply.com: "Setting up email" og "Problems sending via smtp.simply.com"). Koden kræver kryptering (`requireTLS`), fordi serveren tilbyder login før kryptering; TLS ≥ 1.2, og certifikatet verificeres. Kontrolleret læsende 2026-12-04: STARTTLS virker (TLS 1.3, certifikat `*.simply.com`); intet login udført.
2. `websmtp.simply.com` kan **ikke** bruges: ifølge Simply.com kun fra deres egne webservere, ikke "from servers located elsewhere".
3. **Åbent punkt:** `smtp.simply.com` svarer "No automated mails or mass-mailing activities allowed". Få skriftlig bekræftelse fra Simply.com på, at kontaktformularens mails fra Vercel er tilladt, før lancering.
4. **Åbent punkt:** offentlig DNS viser stadig MX hos one.com (afsnit 0). Postkassen hos Simply.com modtager først mail, når MX peger på Simply.com.
5. Vercel blokerer kun port 25; 587 er åben. Forbindelsen fra Vercel til Simply.com verificeres i en Preview.
6. Kodeordet (`SMTP_PASSWORD`) sættes af ejeren direkte i Vercel som **Sensitive** og lokalt i `.env.local` — aldrig i repo, chat eller logs. Lokalt skal `.env.local` altid have `MOCK_EMAIL=true`, ellers sender en lokal formular rigtig mail.
7. SPF/DKIM/DMARC: Simply.com anbefaler dem; de præcise værdier hentes fra Simply.com, når DNS/MX er afklaret — **beslutning B6**.
8. Redis-rate limit (afsnit 2) beskytter mod misbrug af postkassen.

## 4. Produktionsmiljøets indstillinger (kun navne og formål)

| Variabel | Miljø | Hemmelig | Formål |
|---|---|---|---|
| `SMTP_HOST` | Production | nej | `smtp.simply.com` |
| `SMTP_PORT` | Production | nej | `587` (eneste tilladte værdi; STARTTLS påkrævet) |
| `SMTP_USER` | Production | nej | `kontakt@alokvvs.dk` (login) |
| `SMTP_PASSWORD` | Production | **ja — Sensitive** | Kodeordet til mailkontoen; sættes kun af ejeren |
| `CONTACT_EMAIL` | Production | nej | `kontakt@alokvvs.dk` — afsender og modtager; skal være lig `SMTP_USER` |
| `CONTACT_ORIGIN` | Production | nej | Eneste tilladte Origin for formularen, skal være `https://` og matche det primære værtsnavn |
| `NEXT_PUBLIC_SITE_URL` | Production (+ Preview) | nej | Canonical-URL'er, sitemap, robots og JSON-LD |
| `RATE_LIMIT_REDIS_REST_URL` | Production | nej (men privat) | Redis REST-endpoint til den delte tæller |
| `RATE_LIMIT_REDIS_REST_TOKEN` | Production | **ja** | Adgang til Redis; bruges også som HMAC-nøgle, så rå IP aldrig gemmes |
| `CONTACT_TRUSTED_IP_HEADER` | Production | nej | Den header platformen selv sætter: `x-vercel-forwarded-for` |
| `GOOGLE_SITE_VERIFICATION` | Production | nej | Search Console-verifikation (valgfri) |
| `MOCK_EMAIL` | — | — | Skal **ikke have en aktiv værdi** i Production/Preview: `true` eller andre ikke-tomme værdier returnerer 503; `false` eller fraværende er OK. Kun `true` bruges lokalt med dev-serveren |

`NODE_ENV` sættes automatisk af Vercel. `NEXT_DIST_DIR` bruges kun lokalt og må ikke sættes på Vercel.

## 5. Verificering af rigtig levering (senere — ikke udført)

Forudsætninger: SMTP-variabler, Redis og øvrige miljøvariabler sat i Vercel, produktionsdeployment på `https://alokvvs.dk`.

1. Ejeren sender **én** kontakt- og **én** tilbudsforespørgsel fra produktionssitet med en mailadresse, ejeren selv har adgang til, og tydelig testtekst.
2. Kontrollér i indbakken `kontakt@alokvvs.dk` (Simply.com, også spam-mappen):
   - Fra: `Alok VVS <kontakt@alokvvs.dk>`; Til: `kontakt@alokvvs.dk`; emne "Kontaktformular: …"/"Tilbudsforespørgsel: …"
   - "Svar" går til den indtastede kundemail (Reply-To)
   - Mailens headere: `spf=pass`, `dkim=pass` (og `dmarc=pass`, hvis DMARC er sat)
3. Kontrollér, at mailen ikke ligger i spam, og at der ikke er en fejlrapport (bounce) i `kontakt@alokvvs.dk`.
4. Svar på testmailen og bekræft, at svaret når kundeadressen.
5. Dokumentér resultat (tidspunkt, status) i `CHECKLIST.md`. Først derefter må "levering til indbakken" kaldes verificeret.

## 6. Virksomhedsoplysninger, der kræver ejerens bekræftelse

### Nødvendigt før lancering
Efter min forståelse skal en erhvervsdrivende hjemmeside efter dansk ret som udgangspunkt oplyse virksomhedens navn, geografiske adresse, e-mail og CVR-nummer (bl.a. e-handelslovens § 7), og privatlivspolitikken skal identificere den dataansvarlige (GDPR art. 13). Det bør bekræftes af ejeren eller en rådgiver — jeg opfinder intet.

1. ~~Virksomhedsnavn~~ — **bekræftet: "Alok VVS"**. Virksomhedsform (fx ApS/enkeltmandsvirksomhed) er ikke oplyst og tilføjes ikke
2. ~~CVR-nummer~~ — **bekræftet: 46491130** (vises i footer, kontaktoplysninger, privatlivspolitik og JSON-LD som `identifier`)
3. ~~Geografisk adresse~~ — **bekræftet: Lækrogen 66, 2620 Albertslund** (vises i footer, kontaktoplysninger, Mere-panel, privatlivspolitikkens dataansvarlig-afsnit og JSON-LD som `PostalAddress`)
4. **Autorisationerne** "Autoriseret VVS-installatør" og "Aut. Kloakmester" (står på logoet og bruges overalt — bekræft at de er gældende)
5. **Telefon 61 48 48 29, `kontakt@alokvvs.dk` og åbningstid man–fre 08:00–16:30** er stadig korrekte, og at mailboksen læses
6. **Serviceområde "Sjælland & omegn"** (bruges i sidetitler, fx "Varmepumpe på Sjælland")
7. **Påstande, der i dag står på siden** (ordret fra det gamle site): Akut VVS "Hurtig responstid"; Serviceaftaler "Fast månedlig pris", "faste priser", "Prioriteret service"; Fejlfinding "Termografisk inspektion", "moderne udstyr"; Erhverv "Industrielle vandbehandlingsanlæg" — bekræft eller fjern
8. **Handelsbetingelser** (ordret fra det gamle site): 30 dages tilbudsgyldighed, 8 dages betalingsfrist, "priser inkl. moms", "Sidst opdateret"-datoer
9. **Privatlivspolitik**: bør gennemgås — fx databehandlere (Simply.com, Vercel, Redis) og opbevaringsperiode. E-mailudbyderen er ændret fra Resend til Simply.com (godkendt 2026-12-04). Ændres kun efter aftale

### Valgfrie forbedringer (kan komme efter lancering)
- Egne fotos (erstatter Unsplash), Om os-historie, team
- FAQ pr. service (kun bekræftede svar)
- Ægte anmeldelser med kildelink
- Sociale medier, Google Business Profile, Search Console
- Præcist serviceområde med byer/postnumre (forbedrer lokal SEO)

## 7. Beslutninger fra ejeren

| # | Beslutning |
|---|---|
| B1 | Genbrug Vercel-projektet `alok-vvs` (anbefalet) eller nyt projekt? |
| B2 | Udrulning via privat GitHub-repo eller Vercel CLI? (GitHub kræver første commit — kun med tilladelse) |
| B3 | **Besluttet 2026-12-05:** `alokvvs.dk` primær, `www` → 308 til `alokvvs.dk`, `CONTACT_ORIGIN=https://alokvvs.dk` |
| B4 | Hvem ændrer DNS hos one.com, og skal one.com-webhotellet (ikke mailen) lukkes? |
| B5 | **Besluttet og udført 2026-12-05:** gratis Upstash Redis i Frankfurt (`alok-vvs-ratelimit`) |
| B6 | Flyttes MX til Simply.com, og må SPF/DKIM/DMARC for Simply.com tilføjes i DNS? |
| B7 | Oplysningerne i afsnit 6 "Nødvendigt før lancering" (navn, CVR og adresse er bekræftet; resten mangler) |
| B8 | Tidspunkt for DNS-skift og den rigtige testmail |

## 8. Trinvis lanceringsrækkefølge (efter godkendelse — intet udført)

1. **Ejerbeslutninger** B1–B8 og afklaring af påstande, vilkår og privatlivspolitik (afsnit 6).
2. **Kode**: indarbejd evt. ændrede påstande lokalt → kør `npm run lint`, `npm run typecheck`, `npm test`, produktionsbuild og `MOCK_EMAIL=true npm run test:browser`.
3. **Git** (kræver tilladelse): commit på `v2-rebuild`; ved B2a oprettes privat GitHub-repo og der pushes.
4. **Redis** (B5): opret i EU, sæt `RATE_LIMIT_REDIS_REST_URL`/`_TOKEN` og `CONTACT_TRUSTED_IP_HEADER` i Vercel.
5. **Mail via Simply.com** (B6): ejeren sætter `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `CONTACT_EMAIL` og `SMTP_PASSWORD` (Sensitive) i Vercel; afklar MX og Simply.com's tilladelse (afsnit 3).
6. **Miljøvariabler**: sæt resten (afsnit 4); kør `npm run check:production` lokalt med samme værdier i shell; sørg for at `MOCK_EMAIL` ikke har aktiv værdi.
7. **Preview-deployment** i Vercel-projektet `alok-vvs`; kontrollér sider, 404, headere, delingsbillede. (Formular på Preview svarer 403/503 — forventet.)
8. **Produktionsdeployment** (B1/B2) — sitet er stadig ikke synligt på domænet, fordi DNS peger på one.com.
9. **DNS-skift hos one.com** (B4/B8): A/CNAME til Vercel, fjern one.com's A/AAAA for `@` og `www`, **rør ikke MX**. Vercel udsteder certifikat; `www` → 308 til `alokvvs.dk` (B3).
10. **Efterkontrol**: HTTPS/HSTS, sitemap/robots, PageSpeed Insights (mobil + desktop), én kontakt- og én tilbudsmail efter afsnit 5, test af rate limit (6. henvendelse → 429), test på fysisk iPhone og Android. Resultater i `CHECKLIST.md`.
11. **Bagefter (valgfrit)**: Search Console (`GOOGLE_SITE_VERIFICATION`), Google Business Profile med samme navn/telefon/CVR, egne fotos, FAQ.

Rulletilbage: indtil trin 9 er intet synligt for besøgende. Efter trin 9 kan DNS sættes tilbage til one.com's A/AAAA-værdier ovenfor (sitet svarer i dag 503 dér).
