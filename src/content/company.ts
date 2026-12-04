/**
 * Verified company information.
 *
 * Source: the original Alok VVS website and the original logo.
 * Fields set to `null` are NOT verified yet and must never be rendered or
 * emitted in structured data until the owner confirms them (see CHECKLIST.md).
 */
export const company = {
  name: "Alok VVS",
  brandName: "ALOK VVS",
  /** Exact wording from the original logo. */
  authorization: "Autoriseret VVS-installatør & Aut. Kloakmester",
  authorizationShort: "Autoriseret VVS-installatør & kloakmester",
  phone: {
    display: "61 48 48 29",
    e164: "+4561484829",
    href: "tel:+4561484829",
  },
  email: {
    display: "kontakt@alokvvs.dk",
    href: "mailto:kontakt@alokvvs.dk",
  },
  openingHours: {
    display: "Man–fre 08:00–16:30",
    /** schema.org OpeningHoursSpecification */
    schema: [{ days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "16:30" }],
  },
  serviceArea: {
    display: "Sjælland & omegn",
    schemaName: "Sjælland",
  },
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://alokvvs.dk").replace(/\/$/, ""),
  /** CVR confirmed by the owner on 2026-12-03. */
  cvr: "46491130" as string | null,
  /** Confirmed by the owner on 2026-12-03. Rendered in footer, contact details, privacy policy and JSON-LD. */
  address: { street: "Lækrogen 66", postalCode: "2620", city: "Albertslund" } as null | { street: string; postalCode: string; city: string },
  sameAs: [] as string[],
} as const;

export type Company = typeof company;
