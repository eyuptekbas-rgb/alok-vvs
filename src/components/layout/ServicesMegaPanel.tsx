import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service, ServiceGroup } from "@/content";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { buttonClasses } from "@/components/ui/Button";

interface Props {
  groups: (ServiceGroup & { services: Service[] })[];
}

/** Content of the desktop services mega menu (Server Component). */
export function ServicesMegaPanel({ groups }: Props) {
  const total = groups.reduce((n, g) => n + g.services.length, 0);
  return (
    <div className="container-page grid grid-cols-12 gap-12 py-12">
      <div className="col-span-9 grid grid-cols-4 gap-x-8 gap-y-10">
        {groups.map((group) => (
          <div key={group.id}>
            <p className="flex items-baseline justify-between border-b border-line pb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
              {group.title}
              <span className="font-medium tracking-normal text-muted tabular-nums">{group.services.length}</span>
            </p>
            <ul className="mt-3 space-y-0.5">
              {group.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group -mx-3 flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-sky-soft aria-[current=page]:bg-sky-soft aria-[current=page]:shadow-[inset_3px_0_0_var(--color-brand)]"
                  >
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-mist text-brand transition-colors duration-150 group-hover:bg-brand group-hover:text-white group-aria-[current=page]:bg-brand group-aria-[current=page]:text-white">
                      <ServiceIcon name={service.icon} size={16} />
                    </span>
                    <span>
                      <span className="block text-[0.9375rem] font-semibold text-ink group-hover:text-brand group-aria-[current=page]:text-brand">{service.title}</span>
                      <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">{service.shortDescription}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Overview card. The phone number is already visible in the header right above, so it is not repeated here. */}
      <div className="relative col-span-3 flex flex-col self-start overflow-hidden rounded-2xl bg-brand p-7 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(22rem_14rem_at_100%_0%,rgb(127_179_224/0.28),transparent_70%)]" />
        <div aria-hidden="true" className="bg-grid-light pointer-events-none absolute inset-0" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-accent">Overblik</p>
          <p className="mt-3 font-[family-name:var(--font-display)] text-xl leading-snug font-bold">Alle {total} services samlet ét sted</p>
          <p className="mt-2 text-sm leading-relaxed text-brand-100">Sammenlign fagområderne og find den rette løsning.</p>
        </div>
        <Link href="/services" className={buttonClasses("inverse", "md", "relative mt-7 w-full")}>
          Se alle services
          <ArrowRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </div>
  );
}
