/**
 * The 13 Alok VVS services.
 * Titles, descriptions and highlights are carried over verbatim from the
 * original website. Slugs are permanent URLs — never change them.
 */
import type { MediaKey } from "./media";

export type ServiceGroupId = "installation" | "varme" | "akut" | "erhverv";

export type ServiceIcon =
  | "wrench"
  | "bath"
  | "pipe"
  | "heat"
  | "floor"
  | "pump"
  | "flame"
  | "gauge"
  | "alert"
  | "shield"
  | "search"
  | "building"
  | "file";

export interface Service {
  slug: string;
  title: string;
  description: string;
  /** Optional shorter search-result text (≤ 160 chars) when `description` is too long. Same claims only. */
  seoDescription?: string;
  shortDescription: string;
  highlights: string[];
  group: ServiceGroupId;
  icon: ServiceIcon;
  /** Key in src/content/media.ts */
  image?: MediaKey;
}

export interface ServiceGroup {
  id: ServiceGroupId;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    slug: "vvs-installation",
    title: "VVS Installation",
    description:
      "Professionel installation og udskiftning af alle typer VVS-løsninger. Vi håndterer alt fra vandhaner og toiletter til komplette rørsystemer i nybyg og renovering.",
    seoDescription:
      "Professionel installation og udskiftning af VVS-løsninger — fra vandhaner og toiletter til komplette rørsystemer i nybyg og renovering.",
    shortDescription: "Professionel installation og udskiftning af VVS-løsninger.",
    highlights: [
      "Komplet rørinstallation",
      "Udskiftning af vandhaner og armaturer",
      "Toiletinstallation og -reparation",
      "Afløbsinstallation",
      "Vandtilslutning",
    ],
    group: "installation",
    icon: "wrench",
    image: "faucet",
  },
  {
    slug: "badevaerelse",
    title: "Badeværelse",
    description:
      "Totalrenovering og nyindretning af badeværelser. Fra design til færdigt resultat sørger vi for kvalitetsarbejde med fokus på funktionalitet og æstetik.",
    shortDescription: "Renovering og komplette badeværelsesløsninger.",
    highlights: [
      "Totalrenovering af badeværelse",
      "Flisearbejde og vådrumssikring",
      "Installation af brusekabine og badekar",
      "Gulvvarme i badeværelse",
      "Tilgængelighedsløsninger",
    ],
    group: "installation",
    icon: "bath",
    image: "bathroom",
  },
  {
    slug: "kloak",
    title: "Kloak",
    description:
      "Autoriseret kloakarbejde med fokus på sikkerhed og korrekt udførelse. Vi udfører alt fra kloakrenovering til nyanlæg og TV-inspektion.",
    shortDescription: "Autoriseret kloakservice med fokus på kvalitet.",
    highlights: [
      "Kloakrenovering og -reparation",
      "TV-inspektion af kloakrør",
      "Separatkloakering",
      "Drænarbejde",
      "Højvandslukke",
    ],
    group: "installation",
    icon: "pipe",
  },
  {
    slug: "fjernvarme",
    title: "Fjernvarme",
    description:
      "Installation og service af fjernvarmeanlæg. Vi sikrer optimal drift og energieffektivitet af dit fjernvarmesystem.",
    shortDescription: "Effektive fjernvarmeløsninger til private og erhverv.",
    highlights: [
      "Fjernvarmeinstallation",
      "Varmeveksler service og udskiftning",
      "Optimering af fjernvarmeanlæg",
      "Energirådgivning",
      "Årlig service og vedligehold",
    ],
    group: "varme",
    icon: "heat",
    image: "heatingRoom",
  },
  {
    slug: "gulvvarme",
    title: "Gulvvarme",
    description:
      "Installation af vandbaseret gulvvarme i alle typer gulve. Behagelig og energieffektiv opvarmning med jævn varmefordeling.",
    shortDescription: "Vandbaseret gulvvarme for behagelig opvarmning.",
    highlights: [
      "Vandbaseret gulvvarme",
      "Installation i eksisterende gulve",
      "Gulvvarme i nybyg",
      "Termostatstyrings-opsætning",
      "Service og fejlfinding",
    ],
    group: "varme",
    icon: "floor",
    image: "thermostat",
  },
  {
    slug: "varmepumpe",
    title: "Varmepumpe",
    description:
      "Installation, service og reparation af alle typer varmepumper. Luft-til-vand, luft-til-luft og jordvarme — vi rådgiver om den bedste løsning til dit hjem og sikrer korrekt dimensionering og installation.",
    seoDescription:
      "Installation, service og reparation af varmepumper: luft-til-vand, luft-til-luft og jordvarme. Vi rådgiver om løsning og dimensionering til dit hjem.",
    shortDescription: "Varmepumpeløsninger til effektiv og grøn opvarmning.",
    highlights: [
      "Luft-til-vand varmepumper",
      "Luft-til-luft varmepumper",
      "Jordvarmeanlæg",
      "Rådgivning og dimensionering",
      "Service og vedligehold af varmepumper",
    ],
    group: "varme",
    icon: "pump",
    image: "heatPump",
  },
  {
    slug: "gasfyr",
    title: "Gasfyr",
    description:
      "Professionel installation, service og reparation af gasfyr. Vi sørger for sikker drift, årligt eftersyn og energioptimering af dit gasfyrede anlæg — også udskiftning til mere energieffektive løsninger.",
    seoDescription:
      "Installation, service og reparation af gasfyr. Sikker drift, årligt eftersyn og energioptimering — også udskiftning til mere energieffektive løsninger.",
    shortDescription: "Installation og service af gasfyr med fokus på sikkerhed.",
    highlights: [
      "Installation af kondenserende gasfyr",
      "Årligt sikkerhedseftersyn",
      "Reparation og fejlfinding",
      "Udskiftning af ældre gasfyr",
      "Rådgivning om alternativ opvarmning",
    ],
    group: "varme",
    icon: "flame",
  },
  {
    slug: "varmeservice",
    title: "Varmeservice",
    description:
      "Løbende service og vedligeholdelse af varmeanlæg. Vi sikrer at dit varmesystem kører optimalt og energieffektivt hele året.",
    shortDescription: "Service og vedligehold af alle varmeanlæg.",
    highlights: [
      "Årlig serviceeftersyn",
      "Radiatorer og gulvvarme",
      "Cirkulationspumper",
      "Termostater og styring",
      "Energioptimering",
    ],
    group: "varme",
    icon: "gauge",
    image: "heatingRoom",
  },
  {
    slug: "akut-vvs",
    title: "Akut VVS",
    description:
      "Hurtig og pålidelig assistance ved akutte VVS-problemer. Vi er klar til at hjælpe med vandskader, sprungne rør, tilstoppede afløb og andre akutte situationer.",
    shortDescription: "Hurtig assistance ved akutte VVS-problemer.",
    highlights: [
      "Akut hjælp ved vandskader",
      "Sprungne rør og lækager",
      "Tilstoppede afløb og kloakker",
      "Defekte vandhaner og toiletter",
      "Hurtig responstid",
    ],
    group: "akut",
    icon: "alert",
    image: "repair",
  },
  {
    slug: "service-vedligehold",
    title: "Service & Vedligehold",
    description:
      "Forebyggende vedligeholdelse af VVS-installationer. Regelmæssig service forlænger levetiden på dine installationer og forebygger dyre reparationer.",
    shortDescription: "Forebyggende vedligehold af VVS-installationer.",
    highlights: [
      "Forebyggende vedligeholdelsesplaner",
      "Regelmæssigt eftersyn",
      "Udskiftning af sliddele",
      "Vandtrykstest",
      "Dokumentation og rapportering",
    ],
    group: "akut",
    icon: "shield",
    image: "hero",
  },
  {
    slug: "fejlfinding",
    title: "Fejlfinding",
    description:
      "Professionel fejlfinding og diagnosticering af VVS-problemer. Med moderne udstyr finder vi hurtigt årsagen til problemer med vand, varme og kloak.",
    shortDescription: "Professionel diagnosticering af VVS-problemer.",
    highlights: [
      "Lækagesøgning",
      "Trykprøvning",
      "Termografisk inspektion",
      "TV-inspektion af rør",
      "Fugtmåling",
    ],
    group: "akut",
    icon: "search",
  },
  {
    slug: "erhvervsloesninger",
    title: "Erhvervsløsninger",
    description:
      "Skræddersyede VVS-løsninger til erhverv. Vi håndterer projekter i alle størrelser — fra kontor og butik til industri og institutioner.",
    shortDescription: "Skræddersyede VVS-løsninger til erhverv.",
    highlights: [
      "Projektering og rådgivning",
      "Storskala VVS-installation",
      "Industrielle vandbehandlingsanlæg",
      "Erhvervsrenovering",
      "Energioptimering af ejendomme",
    ],
    group: "erhverv",
    icon: "building",
    image: "bathroomWork",
  },
  {
    slug: "serviceaftaler",
    title: "Serviceaftaler",
    description:
      "Faste serviceaftaler til erhverv og boligforeninger. Få tryghed med planlagt vedligeholdelse, prioriteret service og faste priser.",
    shortDescription: "Faste serviceaftaler med planlagt vedligeholdelse.",
    highlights: [
      "Skræddersyede aftaler",
      "Fast månedlig pris",
      "Prioriteret service ved akut behov",
      "Regelmæssige eftersyn",
      "Årsrapport og dokumentation",
    ],
    group: "erhverv",
    icon: "file",
  },
];

export const serviceGroups: ServiceGroup[] = [
  { id: "installation", title: "Installation", description: "VVS-installation, badeværelse og kloakarbejde" },
  { id: "varme", title: "Varme", description: "Fjernvarme, varmepumpe, gasfyr, gulvvarme og varmeservice" },
  { id: "akut", title: "Akut & Service", description: "Akut VVS, service, vedligehold og fejlfinding" },
  { id: "erhverv", title: "Erhverv", description: "Erhvervsløsninger og serviceaftaler" },
];
