import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getHomeContent, getMedia, getService, getServiceGroup, serviceHref } from "@/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

/** Photo-led bento of four key service areas. */
export function FeaturedServices() {
  const { featured } = getHomeContent();
  const items = featured.items.flatMap((item) => {
    const service = getService(item.slug);
    return service ? [{ service, photo: getMedia(item.image) }] : [];
  });

  // Bento layout: tall | wide / small + small
  const layout = [
    "lg:col-span-5 lg:row-span-2 aspect-[4/5] lg:aspect-auto",
    "lg:col-span-7 aspect-[16/10] lg:aspect-auto",
    "lg:col-span-4 aspect-[4/3] lg:aspect-auto",
    "lg:col-span-3 aspect-[4/3] lg:aspect-auto",
  ];

  return (
    <section aria-labelledby="featured-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="featured-title"
          eyebrow={featured.eyebrow}
          title={featured.title}
          lead={featured.lead}
          action={
            <ButtonLink href="/services" variant="secondary">
              Se alle services
            </ButtonLink>
          }
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:h-[40rem] lg:grid-cols-12 lg:grid-rows-2">
          {items.map(({ service, photo }, i) => (
            <li key={service.slug} className={`relative ${layout[i]}`}>
              <Link
                href={serviceHref(service.slug)}
                className="group absolute inset-0 block overflow-hidden rounded-[var(--radius-card)] bg-brand-900"
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/25 to-transparent" />
                {getServiceGroup(service.group) && (
                  <span className="absolute top-5 left-5 rounded-lg bg-white/95 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.12em] text-brand uppercase shadow-sm">
                    {getServiceGroup(service.group)!.title}
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 lg:p-7">
                  <div>
                    <h3 className="text-xl font-bold text-white lg:text-2xl">{service.title}</h3>
                    <p className="mt-1.5 max-w-sm text-[0.9375rem] leading-snug text-white/85">{service.shortDescription}</p>
                  </div>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-950/40 text-white ring-1 ring-white/30 transition-colors duration-200 group-hover:bg-white group-hover:text-brand">
                    <ArrowUpRight aria-hidden="true" size={20} />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
