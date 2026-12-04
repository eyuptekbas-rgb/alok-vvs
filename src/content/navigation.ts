export interface NavLink {
  label: string;
  href: string;
}

/** Desktop primary navigation (Services is rendered as a mega menu). */
export const primaryNav: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "Om os", href: "/om-os" },
  { label: "Kontakt", href: "/kontakt" },
];

export const quoteLink: NavLink = { label: "Få tilbud", href: "/tilbud" };

/** Mobile bottom navigation — exactly these five, in this order. */
export const bottomNav = [
  { label: "Forside", href: "/", icon: "home" },
  { label: "Services", href: "/services", icon: "grid" },
  { label: "Få tilbud", href: "/tilbud", icon: "quote" },
  { label: "Kontakt", href: "/kontakt", icon: "phone" },
  { label: "Mere", href: "#mere", icon: "more" },
] as const;

/**
 * Content of the "Mere" sheet on mobile, grouped. It never repeats the bottom navigation
 * (Forside, Services, Få tilbud, Kontakt); the "Services" group links to the four service
 * groups on /services (built from content in the layout).
 */
export const moreNav = {
  company: [{ label: "Om os", href: "/om-os" }] as NavLink[],
  legal: [
    { label: "Privatlivspolitik", href: "/privatliv" },
    { label: "Handelsbetingelser", href: "/betingelser" },
    { label: "Cookiepolitik", href: "/cookies" },
  ] as NavLink[],
};

export const legalNav: NavLink[] = [
  { label: "Privatlivspolitik", href: "/privatliv" },
  { label: "Betingelser", href: "/betingelser" },
  { label: "Cookies", href: "/cookies" },
];

export const companyNav: NavLink[] = [
  { label: "Forside", href: "/" },
  { label: "Alle services", href: "/services" },
  { label: "Om os", href: "/om-os" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "Få tilbud", href: "/tilbud" },
];
