export interface Service {
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  highlights: string[];
  group: "installation" | "varme" | "akut" | "erhverv";
}

export interface ServiceGroup {
  id: string;
  title: string;
  description: string;
  services: Service[];
}

export const services: Service[] = [
  // Installation
  {
    slug: "vvs-installation",
    title: "VVS Installation",
    description:
      "Professionel installation og udskiftning af alle typer VVS-løsninger. Vi håndterer alt fra vandhaner og toiletter til komplette rørsystemer i nybyg og renovering.",
    shortDescription:
      "Professionel installation og udskiftning af VVS-løsninger.",
    highlights: [
      "Komplet rørinstallation",
      "Udskiftning af vandhaner og armaturer",
      "Toiletinstallation og -reparation",
      "Afløbsinstallation",
      "Vandtilslutning",
    ],
    group: "installation",
  },
  {
    slug: "badevaerelse",
    title: "Badeværelse",
    description:
      "Totalrenovering og nyindretning af badeværelser. Fra design til færdigt resultat sørger vi for kvalitetsarbejde med fokus på funktionalitet og æstetik.",
    shortDescription:
      "Renovering og komplette badeværelsesløsninger.",
    highlights: [
      "Totalrenovering af badeværelse",
      "Flisearbejde og vådrumssikring",
      "Installation af brusekabine og badekar",
      "Gulvvarme i badeværelse",
      "Tilgængelighedsløsninger",
    ],
    group: "installation",
  },
  {
    slug: "kloak",
    title: "Kloak",
    description:
      "Autoriseret kloakarbejde med fokus på sikkerhed og korrekt udførelse. Vi udfører alt fra kloakrenovering til nyanlæg og TV-inspektion.",
    shortDescription:
      "Autoriseret kloakservice med fokus på kvalitet.",
    highlights: [
      "Kloakrenovering og -reparation",
      "TV-inspektion af kloakrør",
      "Separatkloakering",
      "Drænarbejde",
      "Højvandslukke",
    ],
    group: "installation",
  },
  // Varme
  {
    slug: "fjernvarme",
    title: "Fjernvarme",
    description:
      "Installation og service af fjernvarmeanlæg. Vi sikrer optimal drift og energieffektivitet af dit fjernvarmesystem.",
    shortDescription:
      "Effektive fjernvarmeløsninger til private og erhverv.",
    highlights: [
      "Fjernvarmeinstallation",
      "Varmeveksler service og udskiftning",
      "Optimering af fjernvarmeanlæg",
      "Energirådgivning",
      "Årlig service og vedligehold",
    ],
    group: "varme",
  },
  {
    slug: "gulvvarme",
    title: "Gulvvarme",
    description:
      "Installation af vandbaseret gulvvarme i alle typer gulve. Behagelig og energieffektiv opvarmning med jævn varmefordeling.",
    shortDescription:
      "Vandbaseret gulvvarme for behagelig opvarmning.",
    highlights: [
      "Vandbaseret gulvvarme",
      "Installation i eksisterende gulve",
      "Gulvvarme i nybyg",
      "Termostatstyrings-opsætning",
      "Service og fejlfinding",
    ],
    group: "varme",
  },
  {
    slug: "varmeservice",
    title: "Varmeservice",
    description:
      "Løbende service og vedligeholdelse af varmeanlæg. Vi sikrer at dit varmesystem kører optimalt og energieffektivt hele året.",
    shortDescription:
      "Service og vedligehold af alle varmeanlæg.",
    highlights: [
      "Årlig serviceeftersyn",
      "Radiatorer og gulvvarme",
      "Cirkulationspumper",
      "Termostater og styring",
      "Energioptimering",
    ],
    group: "varme",
  },
  // Akut & Service
  {
    slug: "akut-vvs",
    title: "Akut VVS",
    description:
      "Hurtig og pålidelig assistance ved akutte VVS-problemer. Vi er klar til at hjælpe med vandskader, sprungne rør, tilstoppede afløb og andre akutte situationer.",
    shortDescription:
      "Hurtig assistance ved akutte VVS-problemer.",
    highlights: [
      "Akut hjælp ved vandskader",
      "Sprungne rør og lækager",
      "Tilstoppede afløb og kloakker",
      "Defekte vandhaner og toiletter",
      "Hurtig responstid",
    ],
    group: "akut",
  },
  {
    slug: "service-vedligehold",
    title: "Service & Vedligehold",
    description:
      "Forebyggende vedligeholdelse af VVS-installationer. Regelmæssig service forlænger levetiden på dine installationer og forebygger dyre reparationer.",
    shortDescription:
      "Forebyggende vedligehold af VVS-installationer.",
    highlights: [
      "Forebyggende vedligeholdelsesplaner",
      "Regelmæssigt eftersyn",
      "Udskiftning af sliddele",
      "Vandtrykstest",
      "Dokumentation og rapportering",
    ],
    group: "akut",
  },
  {
    slug: "fejlfinding",
    title: "Fejlfinding",
    description:
      "Professionel fejlfinding og diagnosticering af VVS-problemer. Med moderne udstyr finder vi hurtigt årsagen til problemer med vand, varme og kloak.",
    shortDescription:
      "Professionel diagnosticering af VVS-problemer.",
    highlights: [
      "Lækagesøgning",
      "Trykprøvning",
      "Termografisk inspektion",
      "TV-inspektion af rør",
      "Fugtmåling",
    ],
    group: "akut",
  },
  // Erhverv
  {
    slug: "erhvervsloesninger",
    title: "Erhvervsløsninger",
    description:
      "Skræddersyede VVS-løsninger til erhverv. Vi håndterer projekter i alle størrelser — fra kontor og butik til industri og institutioner.",
    shortDescription:
      "Skræddersyede VVS-løsninger til erhverv.",
    highlights: [
      "Projektering og rådgivning",
      "Storskala VVS-installation",
      "Industrielle vandbehandlingsanlæg",
      "Erhvervsrenovering",
      "Energioptimering af ejendomme",
    ],
    group: "erhverv",
  },
  {
    slug: "serviceaftaler",
    title: "Serviceaftaler",
    description:
      "Faste serviceaftaler til erhverv og boligforeninger. Få tryghed med planlagt vedligeholdelse, prioriteret service og faste priser.",
    shortDescription:
      "Faste serviceaftaler med planlagt vedligeholdelse.",
    highlights: [
      "Skræddersyede aftaler",
      "Fast månedlig pris",
      "Prioriteret service ved akut behov",
      "Regelmæssige eftersyn",
      "Årsrapport og dokumentation",
    ],
    group: "erhverv",
  },
];

export const serviceGroups: ServiceGroup[] = [
  {
    id: "installation",
    title: "Installation",
    description: "VVS-installation, badeværelse og kloakarbejde",
    services: services.filter((s) => s.group === "installation"),
  },
  {
    id: "varme",
    title: "Varme",
    description: "Fjernvarme, gulvvarme og varmeservice",
    services: services.filter((s) => s.group === "varme"),
  },
  {
    id: "akut",
    title: "Akut & Service",
    description: "Akut VVS, service, vedligehold og fejlfinding",
    services: services.filter((s) => s.group === "akut"),
  },
  {
    id: "erhverv",
    title: "Erhverv",
    description: "Erhvervsløsninger og serviceaftaler",
    services: services.filter((s) => s.group === "erhverv"),
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
