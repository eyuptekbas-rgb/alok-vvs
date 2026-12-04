/**
 * Homepage copy. Only verified facts (see company.ts) and service content from
 * the original site. No unconfirmed promises (prices, guarantees, response
 * times, years of experience) — see CHECKLIST.md "Afventer bekræftelse".
 */
import type { MediaKey } from "./media";

export const home = {
  seo: {
    title: "Alok VVS — Autoriseret VVS-installatør & kloakmester på Sjælland",
    description:
      "Alok VVS er autoriseret VVS-installatør og autoriseret kloakmester på Sjælland. VVS-installation, badeværelse, kloak, fjernvarme, varmepumpe, gasfyr, gulvvarme og akut VVS for private og erhverv.",
  },
  hero: {
    eyebrow: "Autoriseret VVS-installatør & Aut. Kloakmester",
    title: "VVS, varme og kloak — udført af autoriserede fagfolk",
    lead:
      "Fra badeværelsesrenovering og varmepumper til kloakarbejde og akut VVS. Alok VVS løser opgaven for private og erhverv på Sjælland og omegn.",
    primaryCta: { label: "Få et tilbud", href: "/tilbud" },
    image: "hero" as MediaKey,
  },
  trust: [
    { title: "Autoriseret VVS-installatør", text: "Arbejde med vand, varme og sanitet" },
    { title: "Autoriseret kloakmester", text: "Kloakarbejde, dræn og TV-inspektion" },
    { title: "Private og erhverv", text: "Boliger, virksomheder og boligforeninger" },
    { title: "Sjælland & omegn", text: "Vi kommer ud til dig" },
  ],
  featured: {
    eyebrow: "Fagområder",
    title: "Løsninger til hele huset",
    lead: "Vi arbejder med alt fra den enkelte vandhane til komplette varme- og kloakanlæg.",
    items: [
      { slug: "badevaerelse", image: "bathroom" as MediaKey },
      { slug: "varmepumpe", image: "heatPump" as MediaKey },
      // Akut VVS has its own card in the hero, so VVS-installation takes its place (third tile;
      // the narrow fourth tile gets the shorter title Fjernvarme).
      { slug: "vvs-installation", image: "faucet" as MediaKey },
      { slug: "fjernvarme", image: "heatingRoom" as MediaKey },
    ],
  },
  allServices: {
    eyebrow: "Flere services",
    title: "Også inden for VVS, varme og kloak",
    lead: "Ud over fagområderne ovenfor hjælper vi også med disse opgaver — hver service har sin egen side med detaljer.",
  },
  business: {
    eyebrow: "Erhverv & boligforeninger",
    title: "En fast VVS-partner til ejendomme og virksomheder",
    lead:
      "Skræddersyede VVS-løsninger til erhverv — fra kontor og butik til industri og institutioner. Med en serviceaftale får I planlagt vedligeholdelse og prioriteret service.",
    points: [
      "Projektering og rådgivning",
      "Erhvervsrenovering",
      "Energioptimering af ejendomme",
      "Regelmæssige eftersyn",
      "Prioriteret service ved akut behov",
      "Årsrapport og dokumentation",
    ],
    links: [
      { label: "Erhvervsløsninger", href: "/services/erhvervsloesninger" },
      { label: "Serviceaftaler", href: "/services/serviceaftaler" },
    ],
    image: "bathroomWork" as MediaKey,
  },
  process: {
    eyebrow: "Sådan foregår det",
    title: "Fra henvendelse til færdigt arbejde",
    steps: [
      { title: "Kontakt os", text: "Ring på telefon eller send en forespørgsel via formularen." },
      { title: "Vi afklarer opgaven", text: "Vi gennemgår dit behov og ser på opgaven sammen med dig." },
      { title: "Du får et tilbud", text: "Du modtager et tilbud, så du kan tage stilling i ro og mag." },
      { title: "Arbejdet udføres", text: "Autoriserede fagfolk udfører arbejdet efter gældende regler." },
    ],
  },
  quote: {
    eyebrow: "Få et tilbud",
    title: "Fortæl os om din opgave",
    lead: "Udfyld formularen, så vender vi tilbage. Har du travlt, er du velkommen til at ringe.",
  },
} as const;
