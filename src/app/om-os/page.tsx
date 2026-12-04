import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { getMedia, getPageContent, getServiceGroups, serviceHref } from "@/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessSection } from "@/components/home/ProcessSection";

const { about } = getPageContent();

export const metadata = buildMetadata({ title: about.seo.title, description: about.seo.description, path: "/om-os" });

export default function OmOsPage() {
  const photo = getMedia("bathroomWork");
  const groups = getServiceGroups();

  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        lead={about.lead.map((p) => <p key={p}>{p}</p>)}
        crumbs={[
          { label: "Forside", href: "/" },
          { label: "Om os", href: "/om-os" },
        ]}
        aside={
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sky-mist shadow-[var(--shadow-lift)]">
            <Image src={photo.src} alt={photo.alt} fill priority fetchPriority="high" sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        }
      />

      <section aria-labelledby="auth-title" className="py-16 lg:py-24">
        <div className="container-page">
          <SectionHeading id="auth-title" eyebrow={about.authorizationTitle} title="Autoriseret til VVS og kloak" />
          <ul className="grid gap-5 md:grid-cols-2">
            {about.authorizations.map((a) => (
              <li key={a.title} className="flex items-start gap-5 rounded-[var(--radius-card)] bg-sky-soft p-7 ring-1 ring-sky-line/70 lg:p-8">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                  <ShieldCheck aria-hidden="true" size={22} />
                </span>
                <span>
                  <span className="block text-xl font-bold text-ink">{a.title}</span>
                  <span className="mt-1.5 block leading-relaxed text-muted">{a.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="areas-title" className="bg-sky-soft py-16 lg:py-24">
        <div className="container-page">
          <SectionHeading id="areas-title" eyebrow="Fagområder" title={about.areasTitle} />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {groups.map((group) => (
              <div key={group.id} className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-soft)] ring-1 ring-sky-line/70 lg:p-7">
                <h3 className="text-lg font-bold text-ink">{group.title}</h3>
                <ul className="mt-4 space-y-1 border-t border-line pt-3">
                  {group.services.map((s) => (
                    <li key={s.slug}>
                      <Link href={serviceHref(s.slug)} className="group -mx-2 flex min-h-11 items-center justify-between gap-3 rounded-lg px-2 font-medium text-ink hover:bg-sky-soft hover:text-brand">
                        {s.title}
                        <ArrowRight aria-hidden="true" size={15} className="text-brand-300 group-hover:text-brand" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />

      <CtaBand title="Lad os tage en snak" />
    </>
  );
}
