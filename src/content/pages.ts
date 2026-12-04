/**
 * Copy for the sub pages. Same truth rules as home.ts: only verified facts
 * (company.ts) and the original service content. No "gratis", "faste priser",
 * response times, guarantees or experience claims until the owner confirms
 * them (CHECKLIST.md → "Afventer bekræftelse").
 */
export const pages = {
  services: {
    seo: {
      title: "Services — VVS, varme og kloak",
      description:
        "Alle 13 services fra Alok VVS: VVS-installation, badeværelse, kloak, fjernvarme, gulvvarme, varmepumpe, gasfyr, varmeservice, akut VVS, service, fejlfinding og erhvervsløsninger.",
    },
    eyebrow: "Vores services",
    title: "Professionelle VVS-løsninger",
    lead: "Alok VVS tilbyder et bredt udvalg af services inden for VVS, varme, kloak og service — til både private og erhverv.",
  },
  service: {
    highlightsTitle: "Hvad vi tilbyder",
    relatedTitle: "Relaterede services",
    formTitle: "Få et tilbud",
    formLead: "Beskriv opgaven, så vender vi tilbage til dig. Har du travlt, er du velkommen til at ringe.",
  },
  quote: {
    seo: {
      title: "Få et tilbud på VVS-arbejde",
      description:
        "Send en tilbudsforespørgsel til Alok VVS — autoriseret VVS-installatør og autoriseret kloakmester på Sjælland. Beskriv opgaven, så vender vi tilbage.",
    },
    eyebrow: "Få tilbud",
    title: "Fortæl os om dit projekt",
    lead: "Beskriv opgaven, så vender vi tilbage med et tilbud. Jo mere du fortæller, desto mere præcist kan vi vurdere opgaven.",
    formTitle: "Beskriv dit projekt",
    points: [
      { title: "Autoriserede fagfolk", text: "Autoriseret VVS-installatør og autoriseret kloakmester." },
      { title: "Private og erhverv", text: "Boliger, virksomheder og boligforeninger." },
      { title: "Du tager stilling i ro og mag", text: "Du modtager et tilbud, før arbejdet sættes i gang." },
    ],
  },
  contact: {
    seo: {
      title: "Kontakt",
      description:
        "Kontakt Alok VVS — autoriseret VVS-installatør og kloakmester. Ring 61 48 48 29, skriv til kontakt@alokvvs.dk eller send en besked via formularen.",
    },
    eyebrow: "Kontakt os",
    title: "Vi er klar til at hjælpe",
    lead: "Har du spørgsmål, brug for hjælp eller ønsker du et tilbud? Ring, skriv eller send en besked via formularen.",
    formTitle: "Send os en besked",
    formLead: "Udfyld formularen herunder, og vi vender tilbage hurtigst muligt.",
  },
  about: {
    seo: {
      title: "Om os",
      description:
        "Alok VVS er autoriseret VVS-installatør og autoriseret kloakmester på Sjælland. VVS, varme og kloak for private og erhverv.",
    },
    eyebrow: "Om os",
    title: "Din lokale VVS-partner",
    lead: [
      "Alok VVS er en autoriseret VVS-installatør og kloakmester med base på Sjælland. Vi tilbyder professionelle løsninger til private og erhverv inden for VVS, varme og kloak.",
    ],
    areasTitle: "Det arbejder vi med",
    authorizationTitle: "Autorisationer",
    authorizations: [
      { title: "Autoriseret VVS-installatør", text: "Arbejde med vand, varme og sanitet." },
      { title: "Autoriseret kloakmester", text: "Kloakarbejde, dræn og TV-inspektion." },
    ],
  },
  cta: {
    title: "Har du brug for hjælp?",
    lead: "Kontakt os for en snak om dit projekt — eller send en forespørgsel, så vender vi tilbage.",
  },
} as const;
