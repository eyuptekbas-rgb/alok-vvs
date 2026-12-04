import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getHomeContent, getServiceGroups, serviceHref } from "@/content";
import { HERO_AKUT_SLUG } from "./Hero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

/**
 * The services NOT already linked elsewhere on the homepage (photo tiles, the hero's akut card,
 * the business section), grouped. Together the homepage still links every service page once;
 * the complete list lives on /services ("Se alle services").
 */
export function AllServices() {
  const { allServices, featured, business } = getHomeContent();
  const linkedElsewhere = new Set([
    ...featured.items.map((item) => item.slug),
    ...business.links.map((link) => link.href.split("/").pop()),
    HERO_AKUT_SLUG,
  ]);
  const groups = getServiceGroups()
    .map((group) => ({ ...group, services: group.services.filter((s) => !linkedElsewhere.has(s.slug)) }))
    .filter((group) => group.services.length > 0);
  const cols = groups.length === 3 ? "md:grid-cols-3" : `md:grid-cols-2${groups.length >= 4 ? " xl:grid-cols-4" : ""}`;

  return (
    <section aria-labelledby="all-services-title" className="section-y relative overflow-hidden bg-sky-soft">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div className="container-page relative">
        <SectionHeading id="all-services-title" eyebrow={allServices.eyebrow} title={allServices.title} lead={allServices.lead} />

        <div className={`grid gap-5 ${cols}`}>
          {groups.map((group, gi) => (
            <div
              key={group.id}
              className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-soft)] ring-1 ring-sky-line/80 transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
            >
              {/* Group header: alternating indigo / light-blue blocks for rhythm. No group description here —
                  it names the services already shown in the photo tiles above. */}
              <div className={`relative overflow-hidden px-6 py-5 lg:px-7 ${gi % 2 === 0 ? "bg-brand text-white" : "bg-sky-mist text-ink"}`}>
                {gi % 2 === 0 && <div aria-hidden="true" className="bg-grid-light pointer-events-none absolute inset-0" />}
                <div className="relative flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold">{group.title}</h3>
                </div>
              </div>
              <ul className="flex-1 space-y-0.5 p-3 lg:p-4">
                {group.services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={serviceHref(service.slug)}
                      className="group flex min-h-12 items-center gap-3 rounded-xl px-2.5 py-2 transition-colors duration-150 hover:bg-sky-soft"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-sky-mist text-brand transition-colors duration-150 group-hover:bg-brand group-hover:text-white">
                        <ServiceIcon name={service.icon} size={17} />
                      </span>
                      <span className="flex-1 font-medium text-ink group-hover:text-brand">{service.title}</span>
                      <ArrowRight aria-hidden="true" size={16} className="text-brand-300 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
