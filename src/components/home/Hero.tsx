import Image from "next/image";
import { ArrowRight, Clock, Phone } from "lucide-react";
import Link from "next/link";
import { getCompany, getHomeContent, getMedia, getServices, serviceHref } from "@/content";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";

/** The service the hero's akut card links to (AllServices skips it to avoid a repeat). */
export const HERO_AKUT_SLUG = "akut-vvs";

export function Hero() {
  const { hero } = getHomeContent();
  const company = getCompany();
  const photo = getMedia(hero.image);
  const serviceCount = getServices().length;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-gradient-to-b from-sky-soft via-white to-white">
      {/* Soft Scandinavian light — decorative only */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_40rem_at_85%_-10%,var(--color-sky-mist),transparent_70%)]" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />

      <div className="container-page relative grid items-center gap-12 pt-10 pb-16 sm:pt-14 lg:grid-cols-12 lg:gap-16 lg:pt-16 lg:pb-20">
        <div className="lg:col-span-7 xl:pr-6">
          {/* The authorisation is in the logo's tagline and the trust cards right below — not repeated here. */}
          <h1 id="hero-title" className="max-w-[16ch] text-[2.375rem] leading-[1.06] font-extrabold text-ink sm:text-5xl lg:text-[3.5rem] xl:text-[3.75rem]">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{hero.lead}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
              <ArrowRight aria-hidden="true" size={18} />
            </ButtonLink>
            <ButtonLink href={company.phone.href} variant="secondary" size="lg">
              <Phone aria-hidden="true" size={18} />
              Ring {company.phone.display}
            </ButtonLink>
          </div>

          {/* Service area is shown in the trust cards right below, so only hours + scope here. */}
          <dl className="mt-12 grid max-w-md grid-cols-2 divide-x divide-line border-t border-line pt-6">
            <div className="pr-4">
              <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted">
                <Clock aria-hidden="true" size={13} /> Åbent
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-ink sm:text-[0.9375rem]">{company.openingHours.display}</dd>
            </div>
            <div className="pl-4">
              <dt className="text-xs font-medium uppercase tracking-wider text-muted">Services</dt>
              <dd className="mt-1.5 text-sm font-semibold text-ink sm:text-[0.9375rem]">{serviceCount} fagområder</dd>
            </div>
          </dl>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sky-mist shadow-[var(--shadow-lift)] lg:aspect-[4/5]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 42vw, 100vw"
              className="object-cover object-[62%_50%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950/35 via-transparent to-transparent" />
          </div>

          {/* Floating contact card */}
          <div className="absolute -bottom-6 left-4 right-4 animate-fade-up rounded-2xl bg-white p-5 shadow-[var(--shadow-lift)] ring-1 ring-line [animation-delay:250ms] sm:left-auto sm:right-6 sm:w-80 lg:-left-10 lg:right-auto lg:bottom-10">
            <p className="text-sm font-semibold text-ink">Akut VVS-problem?</p>
            <p className="mt-1 text-sm text-muted">Vandskade, sprunget rør eller stoppet afløb.</p>
            {/* The phone CTA is the hero's own "Ring" button; this card leads to the service instead. */}
            <Link href={serviceHref(HERO_AKUT_SLUG)} className={buttonClasses("secondary", "md", "mt-4 w-full")}>
              Akut VVS
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
