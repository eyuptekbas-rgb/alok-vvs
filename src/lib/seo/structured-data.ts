import { getCompany, getServices, serviceHref } from "@/content";

/**
 * Local business structured data (schema.org/Plumber).
 * Only verified fields are emitted. Address/CVR/ratings are intentionally
 * omitted until confirmed by the owner (see CHECKLIST.md).
 */
export function localBusinessJsonLd() {
  const c = getCompany();
  const url = c.siteUrl;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": `${url}/#business`,
    name: c.name,
    description: `${c.authorization}. VVS, varme og kloak for private og erhverv.`,
    url,
    logo: `${url}/brand/alok-vvs-logo-v2.png`,
    image: `${url}/brand/alok-vvs-logo-v2.png`,
    telephone: c.phone.e164,
    email: c.email.display,
    areaServed: { "@type": "AdministrativeArea", name: c.serviceArea.schemaName },
    openingHoursSpecification: c.openingHours.schema.map((o) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: o.days.map((d) => `https://schema.org/${d}`),
      opens: o.opens,
      closes: o.closes,
    })),
    knowsAbout: ["VVS-installation", "Kloakarbejde", "Fjernvarme", "Varmepumper", "Gasfyr", "Gulvvarme"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "VVS-services",
      itemListElement: getServices().map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.shortDescription, url: `${url}${serviceHref(s.slug)}` },
      })),
    },
  };
  if (c.address) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: c.address.street,
      postalCode: c.address.postalCode,
      addressLocality: c.address.city,
      addressCountry: "DK",
    };
  }
  // A CVR identifies the company; it does not by itself confirm VAT registration.
  if (c.cvr) data.identifier = { "@type": "PropertyValue", propertyID: "CVR", value: c.cvr };
  if (c.sameAs.length) data.sameAs = c.sameAs;
  return data;
}

export function websiteJsonLd() {
  const c = getCompany();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${c.siteUrl}/#website`,
    url: c.siteUrl,
    name: c.name,
    inLanguage: "da-DK",
    publisher: { "@id": `${c.siteUrl}/#business` },
  };
}

/** Serialise safely for a <script type="application/ld+json"> tag. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export interface Crumb {
  label: string;
  href: string;
}

/** schema.org BreadcrumbList — mirrors the visible breadcrumb trail. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  const url = getCompany().siteUrl;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: c.href === "/" ? url : `${url}${c.href}`,
    })),
  };
}

/** schema.org Service for a service page. Provider references the verified business node. */
export function serviceJsonLd(service: { slug: string; title: string; description: string }) {
  const c = getCompany();
  const url = `${c.siteUrl}${serviceHref(service.slug)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.description,
    url,
    provider: { "@id": `${c.siteUrl}/#business` },
    areaServed: { "@type": "AdministrativeArea", name: c.serviceArea.schemaName },
  };
}
