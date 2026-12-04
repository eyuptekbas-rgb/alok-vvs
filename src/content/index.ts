/**
 * Single access point for all editorial content.
 * Components must import content from here only. When an admin/CMS is added,
 * only these functions change — components stay untouched.
 */
import { company } from "./company";
import { services, serviceGroups, type Service, type ServiceGroup, type ServiceGroupId } from "./services";
import { media, type MediaKey, type MediaItem } from "./media";
import { home } from "./home";
import { pages } from "./pages";
import { legal, type LegalDocument, type Inline } from "./legal";
import * as navigation from "./navigation";

export type { Service, ServiceGroup, ServiceGroupId, MediaKey, MediaItem, LegalDocument, Inline };

export function getCompany() {
  return company;
}

/** "Lækrogen 66, 2620 Albertslund" — one formatting for every place the address is shown. */
export function formatAddress(address: { street: string; postalCode: string; city: string } | null = company.address) {
  return address ? `${address.street}, ${address.postalCode} ${address.city}` : null;
}

export function getServices(): Service[] {
  return services;
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServiceGroups(): (ServiceGroup & { services: Service[] })[] {
  return serviceGroups.map((group) => ({
    ...group,
    services: services.filter((s) => s.group === group.id),
  }));
}

export function getMedia(key: MediaKey): MediaItem {
  return media[key];
}

export function getHomeContent() {
  return home;
}

export function getNavigation() {
  return navigation;
}

export function serviceHref(slug: string) {
  return `/services/${slug}`;
}

export function getServiceGroup(id: ServiceGroupId): ServiceGroup | undefined {
  return serviceGroups.find((g) => g.id === id);
}

/** Other services in the same group first, then the rest — for internal linking. */
export function getRelatedServices(slug: string, limit = 3): Service[] {
  const current = getService(slug);
  if (!current) return [];
  const others = services.filter((s) => s.slug !== slug);
  const sameGroup = others.filter((s) => s.group === current.group);
  const rest = others.filter((s) => s.group !== current.group);
  return [...sameGroup, ...rest].slice(0, limit);
}

export function getPageContent() {
  return pages;
}

export function getLegalDocument(slug: LegalDocument["slug"]): LegalDocument {
  return legal[slug];
}
