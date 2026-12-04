import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "./Breadcrumbs";
import type { Crumb } from "@/lib/seo/structured-data";

interface Props {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  crumbs: Crumb[];
  /** Buttons etc. below the lead */
  actions?: ReactNode;
  /** Right-hand column on desktop (photo, card). Without it the hero is a single column. */
  aside?: ReactNode;
}

/** Shared top section for all sub pages: breadcrumbs, the page's single h1, lead and optional aside. */
export function PageHero({ eyebrow, title, lead, crumbs, actions, aside }: Props) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-gradient-to-b from-sky-soft via-white to-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_30rem_at_90%_-20%,var(--color-sky-mist),transparent_70%)]" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div className="container-page relative pt-4 pb-10 sm:pt-8 sm:pb-14 lg:pt-10 lg:pb-20">
        <Breadcrumbs crumbs={crumbs} />
        <div className={`mt-5 grid items-center gap-10 sm:mt-8 lg:mt-12 ${aside ? "lg:grid-cols-12 lg:gap-16" : ""}`}>
          <div className={aside ? "lg:col-span-7" : "max-w-3xl"}>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 id="page-title" className="text-[2.25rem] leading-[1.08] font-extrabold text-ink sm:text-5xl lg:text-[3.25rem]">
              {title}
            </h1>
            {lead && <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted sm:text-xl">{lead}</div>}
            {actions && <div className="mt-9 flex flex-col gap-3 sm:flex-row">{actions}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
