/**
 * Legal pages — transferred VERBATIM from the original website
 * (alok-vvs/app/privatliv, /betingelser, /cookies). Change only after
 * agreement with the owner.
 *
 * The owner-confirmed CVR was added to the controller identity on 2026-12-03.
 * 2026-12-04 (approved by the owner): the e-mail provider in "Videregivelse til tredjepart"
 * changed from Resend to the domain's own mail provider (Simply.com, corrected by the owner the same day).
 * Other legal terms remain unchanged pending the owner's review.
 * Inline rich text is kept as simple segments so a future CMS can store it.
 */
import { company } from "./company";

export type Inline = string | { strong: string } | { link: string; href: string; external?: boolean };

export interface LegalSection {
  heading: string;
  paragraphs: Inline[][];
}

export interface LegalDocument {
  slug: "privatliv" | "betingelser" | "cookies";
  title: string;
  /** Short nav/meta label */
  navLabel: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}

// "Alok VVS, CVR 46491130, Lækrogen 66, 2620 Albertslund," — only confirmed parts are included.
const controllerIdentity = [
  company.name,
  company.cvr && `CVR ${company.cvr}`,
  company.address && `${company.address.street}, ${company.address.postalCode} ${company.address.city}`,
]
  .filter(Boolean)
  .join(", ") + (company.cvr || company.address ? "," : "");

const email = { link: "kontakt@alokvvs.dk", href: "mailto:kontakt@alokvvs.dk" } as const;

export const legal: Record<LegalDocument["slug"], LegalDocument> = {
  privatliv: {
    slug: "privatliv",
    title: "Privatlivspolitik",
    navLabel: "Privatlivspolitik",
    description: "Privatlivspolitik for Alok VVS: hvilke oplysninger kontaktformularen indsamler, formål, videregivelse, opbevaring og dine rettigheder.",
    updated: "December 2026",
    sections: [
      {
        heading: "Dataansvarlig",
        paragraphs: [
          [
            `${controllerIdentity} er dataansvarlig for de personoplysninger, vi behandler om dig. Du kan kontakte os på `,
            email,
            " eller tlf. 61 48 48 29 med spørgsmål om dine data.",
          ],
        ],
      },
      {
        heading: "Hvilke oplysninger indsamler vi?",
        paragraphs: [
          [
            "Når du udfylder vores kontaktformular, indsamler vi dit navn, e-mailadresse, eventuelt telefonnummer, valgt service og din besked. Oplysningerne bruges til at håndtere din henvendelse eller tilbudsforespørgsel.",
          ],
          ["Vi anvender ingen analyseredskaber, sporing eller cookies til at indsamle oplysninger om din adfærd på hjemmesiden."],
        ],
      },
      {
        heading: "Formål med behandlingen",
        paragraphs: [
          [
            "Vi behandler dine personoplysninger med det formål at besvare din henvendelse, udarbejde tilbud og udføre det aftalte arbejde. Retsgrundlaget er artikel 6, stk. 1, litra b i databeskyttelsesforordningen (GDPR) — behandlingen er nødvendig for at opfylde en kontrakt eller indgå en aftale med dig.",
          ],
        ],
      },
      {
        heading: "Videregivelse til tredjepart",
        paragraphs: [
          [
            "Kontaktformularen sender din henvendelse som e-mail via vores e-mailudbyder ",
            { strong: "Simply.com" },
            " til vores indbakke. Navn, kontaktoplysninger, valgt service og besked indgår i e-mailen.",
          ],
        ],
      },
      {
        heading: "Beskyttelse mod misbrug",
        paragraphs: [
          [
            "Formularen begrænser antallet af henvendelser for at beskytte tjenesten mod spam. I produktion omdannes IP-adressen til en nøgle, der bruges til en kortvarig tæller. Denne tæller udløber efter højst ét minut. Formularens indhold skrives ikke til applikationens log.",
          ],
        ],
      },
      {
        heading: "Dine rettigheder",
        paragraphs: [
          [
            "Du har ret til at få indsigt i, rette eller slette dine personoplysninger. Du har også ret til at gøre indsigelse mod behandlingen og til dataportabilitet. Kontakt os, hvis du ønsker at gøre brug af dine rettigheder.",
          ],
        ],
      },
      {
        heading: "Opbevaring",
        paragraphs: [
          [
            "Vi opbevarer dine oplysninger så længe det er nødvendigt for at opfylde formålet med behandlingen, og i øvrigt i overensstemmelse med gældende lovgivning.",
          ],
        ],
      },
      {
        heading: "Klage",
        paragraphs: [
          [
            "Du har ret til at indgive en klage til ",
            { link: "Datatilsynet", href: "https://www.datatilsynet.dk", external: true },
            ", hvis du er utilfreds med vores behandling af dine personoplysninger.",
          ],
        ],
      },
    ],
  },
  betingelser: {
    slug: "betingelser",
    title: "Handelsbetingelser",
    navLabel: "Betingelser",
    description: "Handelsbetingelser for Alok VVS: tilbud og priser, betaling, garanti og ansvar.",
    updated: "Oktober 2026",
    sections: [
      {
        heading: "1. Generelt",
        paragraphs: [
          [
            "Disse handelsbetingelser gælder for alle aftaler indgået med Alok VVS. Ved accept af tilbud accepterer kunden samtidig disse betingelser.",
          ],
        ],
      },
      {
        heading: "2. Tilbud og priser",
        paragraphs: [
          [
            "Alle tilbud er gældende i 30 dage fra tilbudsdato, medmindre andet er angivet. Priser er inkl. moms medmindre andet fremgår. Tilbud er baseret på de oplysninger, kunden har givet. Ændringer i opgavens omfang kan medføre prisændring.",
          ],
        ],
      },
      {
        heading: "3. Betaling",
        paragraphs: [
          [
            "Betaling forfalder 8 dage efter fakturadato medmindre andet er aftalt. Ved forsinket betaling påløber renter i henhold til renteloven.",
          ],
        ],
      },
      {
        heading: "4. Garanti",
        paragraphs: [
          [
            "Alok VVS yder garanti på udført arbejde i henhold til gældende lovgivning. Garantien dækker ikke skader forårsaget af forkert brug eller manglende vedligeholdelse.",
          ],
        ],
      },
      {
        heading: "5. Ansvar",
        paragraphs: [
          [
            "Alok VVS er ansvarlig for fejl og mangler i udført arbejde i henhold til dansk rets almindelige regler. Erstatningsansvaret er begrænset til direkte tab.",
          ],
        ],
      },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookiepolitik",
    navLabel: "Cookiepolitik",
    description: "Cookiepolitik for Alok VVS: hjemmesidens egen kode sætter ingen cookies og bruger ingen analyse eller sporing.",
    updated: "December 2026",
    sections: [
      {
        heading: "Hvad er cookies?",
        paragraphs: [["Cookies er små tekstfiler, der gemmes på din computer eller mobile enhed, når du besøger en hjemmeside."]],
      },
      {
        heading: "Vores brug af cookies",
        paragraphs: [
          ["Hjemmesidens egen kode sætter ", { strong: "ingen cookies" }, " og anvender ikke analyseredskaber eller markedsføringssporing."],
          [
            "Skrifttyper er selvhostet og indlæses ikke fra eksterne servere. Kontaktformularen behandler de oplysninger, du indsender. Tekniske oplysninger kan desuden behandles for at beskytte hjemmesiden mod misbrug — se ",
            { link: "privatlivspolitikken", href: "/privatliv" },
            " for detaljer.",
          ],
        ],
      },
      {
        heading: "Samtykke",
        paragraphs: [
          ["Da vi ikke anvender ikke-nødvendige cookies, er der ikke krav om dit samtykke i henhold til cookiebekendtgørelsen."],
        ],
      },
      {
        heading: "Spørgsmål",
        paragraphs: [["Har du spørgsmål til vores cookiepolitik, er du velkommen til at kontakte os på ", email, "."]],
      },
    ],
  },
};
