import { getPageContent, getServiceGroups } from "@/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/page/PageHero";
import { ServiceCard } from "@/components/page/ServiceCard";
import { CtaBand } from "@/components/page/CtaBand";

const { services: content } = getPageContent();

export const metadata = buildMetadata({ title: content.seo.title, description: content.seo.description, path: "/services" });

export default function ServicesPage() {
  const groups = getServiceGroups();

  return (
    <>
      <PageHero
        eyebrow={content.eyebrow}
        title={content.title}
        lead={<p>{content.lead}</p>}
        crumbs={[
          { label: "Forside", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      />

      {/* In-page group shortcuts */}
      <nav aria-label="Servicegrupper" className="border-y border-line bg-white">
        <ul className="container-page flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {groups.map((group) => (
            <li key={group.id} className="shrink-0">
              <a
                href={`#${group.id}`}
                className="inline-flex min-h-11 items-center rounded-full bg-sky-soft px-4 text-sm font-semibold text-brand ring-1 ring-sky-line transition-colors hover:bg-sky-mist"
              >
                {group.title}
                <span className="ml-2 text-xs font-medium text-muted">{group.services.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-sky-soft py-16 lg:py-24">
        <div className="container-page space-y-16 lg:space-y-24">
          {groups.map((group) => (
            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-28">
              <div className="mb-8 max-w-2xl lg:mb-10">
                <h2 id={`${group.id}-title`} className="text-3xl leading-[1.1] font-bold text-ink sm:text-4xl">
                  {group.title}
                </h2>
                <p className="mt-3 text-lg text-muted">{group.description}</p>
              </div>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.services.map((service) => (
                  <li key={service.slug}>
                    <ServiceCard service={service} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <CtaBand />
    </>
  );
}
