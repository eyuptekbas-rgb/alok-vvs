import { ArrowRight } from "lucide-react";
import { getNavigation, getPageContent } from "@/content";
import { ButtonLink } from "@/components/ui/Button";

/** Closing call-to-action band used at the bottom of sub pages. */
export function CtaBand({ title, lead }: { title?: string; lead?: string }) {
  const { cta } = getPageContent();
  const { quoteLink } = getNavigation();

  return (
    <section aria-labelledby="cta-title" className="section-y">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-brand px-6 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_20rem_at_100%_0%,rgb(127_179_224/0.28),transparent_70%)]" />
          <div aria-hidden="true" className="bg-grid-light pointer-events-none absolute inset-0" />
          <div className="relative max-w-2xl">
            <h2 id="cta-title" className="text-3xl leading-[1.1] font-bold sm:text-4xl">
              {title ?? cta.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-100">{lead ?? cta.lead}</p>
          </div>
          <div className="relative mt-8 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0">
            <ButtonLink href={quoteLink.href} variant="inverse" size="lg">
              {quoteLink.label}
              <ArrowRight aria-hidden="true" size={18} />
            </ButtonLink>
            {/* The phone number is in the footer tiles right below; no second phone CTA here. */}
            <ButtonLink href="/kontakt" variant="inverseOutline" size="lg">
              Kontakt os
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
