import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowDown, Check, Phone } from "lucide-react";
import {
  getCompany,
  getHomeContent,
  getMedia,
  getPageContent,
  getRelatedServices,
  getService,
  getServiceGroup,
  getServices,
  serviceHref,
} from "@/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { serviceJsonLd } from "@/lib/seo/structured-data";
import { PageHero } from "@/components/page/PageHero";
import { ServiceCard } from "@/components/page/ServiceCard";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { JsonLd } from "@/components/ui/JsonLd";
import { ContactForm } from "@/components/forms/ContactForm";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const photo = service.image ? getMedia(service.image) : undefined;
  return buildMetadata({
    // Local SEO with the verified service area only ("Sjælland & omegn").
    title: `${service.title} på Sjælland`,
    description: service.seoDescription ?? service.description,
    path: serviceHref(service.slug),
    image: photo ? { url: photo.src, width: photo.width, height: photo.height, alt: photo.alt } : undefined,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const company = getCompany();
  const { service: copy } = getPageContent();
  const { process } = getHomeContent();
  const group = getServiceGroup(service.group);
  const related = getRelatedServices(service.slug, 3);
  const photo = service.image ? getMedia(service.image) : undefined;
  const allTitles = getServices().map((s) => s.title);

  const aside = photo ? (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sky-mist shadow-[var(--shadow-lift)]">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        fetchPriority="high"
        sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
        className="object-cover"
      />
    </div>
  ) : (
    // Same 4:3 frame, radius and depth as the photo version, so services without an own photo
    // (e.g. Gasfyr) are presented on equal footing with Gulvvarme/Varmepumpe. aspect-ratio grows
    // with its content on narrow screens, so nothing is clipped.
    <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-brand p-7 text-white shadow-[var(--shadow-lift)] sm:p-9">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(32rem_20rem_at_100%_0%,rgb(127_179_224/0.32),transparent_70%),radial-gradient(24rem_16rem_at_0%_100%,rgb(17_18_61/0.45),transparent_70%)]" />
      <ServiceIcon name={service.icon} size={220} strokeWidth={1} className="pointer-events-none absolute -right-8 -bottom-10 text-white/[0.07]" />
      <div className="relative flex items-center justify-between gap-4">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-white/12 ring-1 ring-white/25">
          <ServiceIcon name={service.icon} size={28} />
        </span>
        {/* No group label here: the hero eyebrow right next to the panel already shows it. */}
      </div>
      <div className="relative mt-8">
        <p className="font-[family-name:var(--font-display)] text-2xl leading-tight font-bold sm:text-3xl">{service.title}</p>
        {group && <p className="mt-3 border-t border-white/20 pt-4 text-sm leading-relaxed text-brand-100">{group.description}</p>}
      </div>
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow={group?.title}
        title={service.title}
        lead={<p>{service.description}</p>}
        crumbs={[
          { label: "Forside", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title, href: serviceHref(service.slug) },
        ]}
        actions={
          <>
            <ButtonLink href="#tilbud-formular" size="lg">
              Få et tilbud <ArrowDown aria-hidden="true" size={18} />
            </ButtonLink>
          </>
        }
        aside={aside}
      />

      <section aria-labelledby="highlights-title" className="section-y border-t border-line bg-gradient-to-b from-white to-sky-soft/50">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>{service.title}</Eyebrow>
            <h2 id="highlights-title" className="text-3xl leading-[1.1] font-bold text-ink sm:text-4xl">
              {copy.highlightsTitle}
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3.5 rounded-2xl bg-white p-5 shadow-[var(--shadow-soft)] ring-1 ring-sky-line/80 transition-shadow duration-200 hover:shadow-[var(--shadow-card-hover)]">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand text-white shadow-[0_6px_14px_-8px_rgb(46_47_146/0.8)]">
                    <Check aria-hidden="true" size={15} strokeWidth={2.75} />
                  </span>
                  <span className="pt-1 font-medium text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside aria-label="Kontakt" className="lg:col-span-5">
            <div className="rounded-[var(--radius-card)] bg-white p-7 shadow-[var(--shadow-soft)] ring-1 ring-line lg:sticky lg:top-28 lg:p-8">
              <p className="text-lg font-bold text-ink">Spørgsmål om {service.title.toLowerCase()}?</p>
              <p className="mt-2 text-muted">Ring til os i åbningstiden, eller send en forespørgsel via formularen.</p>
              <a
                href={company.phone.href}
                className={buttonClasses("primary", "lg", "mt-6 w-full text-lg")}
              >
                <Phone aria-hidden="true" size={19} /> {company.phone.display}
              </a>
              <dl className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Åbningstider</dt>
                  <dd className="font-semibold text-ink">{company.openingHours.display}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Email</dt>
                  <dd>
                    <a href={company.email.href} className="inline-flex min-h-11 items-center font-semibold break-all text-brand underline-offset-2 hover:underline lg:min-h-0">
                      {company.email.display}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section id="tilbud-formular" aria-labelledby="form-title" className="scroll-mt-24 bg-gradient-to-b from-white to-sky-soft py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>{copy.formTitle}</Eyebrow>
            <h2 id="form-title" className="text-3xl leading-[1.1] font-bold text-ink sm:text-4xl">
              Få et tilbud på {service.title.toLowerCase()}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{copy.formLead}</p>
            <h3 className="mt-10 text-sm font-semibold tracking-[0.14em] text-brand-600 uppercase">{process.eyebrow}</h3>
            <ol className="mt-4 space-y-3">
              {process.steps.map((step, i) => (
                <li key={step.title} className="flex items-start gap-3.5 rounded-2xl bg-white p-4 shadow-[var(--shadow-soft)] ring-1 ring-sky-line/80">
                  <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand font-[family-name:var(--font-display)] text-sm font-extrabold text-white">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">
                      <span className="sr-only">Trin {i + 1}: </span>
                      {step.title}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-[var(--shadow-lift)] ring-1 ring-line sm:p-10">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-brand-500 to-sky-accent" />
              <ContactForm variant="quote" serviceOptions={allTitles} defaultService={service.title} phoneDisplay={company.phone.display} />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="related-title" className="bg-sky-soft pb-20 lg:pb-28">
        <div className="container-page border-t border-sky-line pt-16 lg:pt-20">
          <h2 id="related-title" className="text-3xl leading-[1.1] font-bold text-ink sm:text-4xl">
            {copy.relatedTitle}
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <li key={s.slug}>
                <ServiceCard service={s} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd data={serviceJsonLd(service)} />
    </>
  );
}
