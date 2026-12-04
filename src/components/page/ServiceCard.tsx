import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getMedia, getServiceGroup, serviceHref, type Service } from "@/content";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

/**
 * Service card with a visual header. Services with a registered photo show it; the others get
 * an indigo surface with the service icon — same size, radius and depth, so every service
 * (e.g. Gasfyr next to Gulvvarme and Varmepumpe) is presented on equal footing.
 * Only existing content is used: title, short description, highlights and group name.
 */
export function ServiceCard({
  service,
  headingLevel = "h3",
  highlights = 2,
}: {
  service: Service;
  headingLevel?: "h2" | "h3";
  highlights?: number;
}) {
  const Heading = headingLevel;
  const photo = service.image ? getMedia(service.image) : undefined;
  const group = getServiceGroup(service.group);

  return (
    <Link
      href={serviceHref(service.slug)}
      className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-soft)] ring-1 ring-sky-line/80 transition-[box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] hover:ring-brand-200"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-brand">
        {photo ? (
          <>
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950/55 via-brand-950/5 to-transparent" />
          </>
        ) : (
          <>
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(26rem_16rem_at_100%_0%,rgb(127_179_224/0.35),transparent_70%),radial-gradient(20rem_14rem_at_0%_100%,rgb(17_18_61/0.5),transparent_70%)]" />
            <div aria-hidden="true" className="bg-grid-light absolute inset-0" />
            <ServiceIcon
              name={service.icon}
              size={150}
              strokeWidth={1}
              className="absolute -right-4 -bottom-6 text-white/[0.12] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          </>
        )}
        {group && (
          <span className="absolute top-4 left-4 rounded-lg bg-white/95 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.12em] text-brand uppercase shadow-sm">
            {group.title}
          </span>
        )}
        <span className="absolute bottom-4 left-4 flex size-12 items-center justify-center rounded-xl bg-white text-brand shadow-[0_8px_20px_-10px_rgb(17_18_61/0.6)] transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
          <ServiceIcon name={service.icon} size={22} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <Heading className="text-xl leading-snug font-bold text-ink transition-colors duration-200 group-hover:text-brand">{service.title}</Heading>
        <p className="mt-2 leading-relaxed text-muted">{service.shortDescription}</p>
        {highlights > 0 && (
          <ul className="mt-5 space-y-2 text-[0.9375rem] text-ink-soft">
            {service.highlights.slice(0, highlights).map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <Check aria-hidden="true" size={16} strokeWidth={2.5} className="mt-1 shrink-0 text-brand-600" />
                {h}
              </li>
            ))}
          </ul>
        )}
        {/* mt-auto pins the link to the card bottom; pt-6 keeps a minimum gap above it. */}
        <span className="mt-auto pt-6">
          <span className="flex items-center gap-1.5 border-t border-line pt-4 text-[0.9375rem] font-semibold text-brand">
            Læs mere
            <span className="sr-only"> om {service.title}</span>
            <ArrowRight aria-hidden="true" size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </span>
      </div>
    </Link>
  );
}
