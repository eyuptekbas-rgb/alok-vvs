import Link from "next/link";
import { Building2, Clock, Mail, MapPin, MapPinHouse, Phone } from "lucide-react";
import { formatAddress, getCompany, getNavigation, getServiceGroups, serviceHref } from "@/content";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const company = getCompany();
  const { companyNav, legalNav } = getNavigation();
  const groups = getServiceGroups();
  const year = new Date().getFullYear();
  const address = formatAddress();
  // Top row: the four ways to reach the company. Area and CVR sit with the brand below.
  const tiles = [
    { icon: Phone, label: "Telefon", value: company.phone.display, href: company.phone.href },
    { icon: Mail, label: "Email", value: company.email.display, href: company.email.href },
    { icon: Clock, label: "Åbningstider", value: company.openingHours.display },
    ...(address ? [{ icon: MapPinHouse, label: "Adresse", value: address }] : []),
  ];

  return (
    // Focus ring in the light accent: the default indigo ring is too faint on this dark background.
    <footer className="relative overflow-hidden bg-brand-950 text-brand-100 [&_:focus-visible]:outline-sky-accent">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_24rem_at_85%_0%,rgb(46_47_146/0.55),transparent_70%)]" />
      <div className="container-page relative pt-9 pb-9 lg:pt-16 lg:pb-16">
        <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map(({ icon: Icon, label, value, href }) => {
            const inner = (
              <>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-sky-accent ring-1 ring-white/10 transition-colors duration-200 group-hover:bg-sky-accent group-hover:text-brand-950">
                  <Icon aria-hidden="true" size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.6875rem] font-semibold tracking-[0.14em] text-brand-200 uppercase">{label}</span>
                  <span className="mt-0.5 block font-semibold break-words text-white">{value}</span>
                </span>
              </>
            );
            const cls = "group flex h-full items-center gap-3.5 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10";
            return (
              <li key={label}>
                {href ? (
                  <a href={href} className={`${cls} transition-colors duration-200 hover:bg-white/[0.08] hover:ring-white/20`}>
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-12 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="white" className="w-[220px] sm:w-[250px] xl:w-[286px]" sizes="(min-width: 1280px) 286px, (min-width: 640px) 250px, 220px" />
            <p className="mt-4 max-w-sm leading-relaxed text-brand-200">
              {/* The authorisation is the logo's own tagline just above. */}
              Professionelle løsninger inden for VVS, varme og kloak til private og erhverv.
            </p>
            <dl className="mt-4 space-y-2 text-[0.9375rem]">
              <div className="flex items-center gap-3">
                <MapPin aria-hidden="true" size={17} className="shrink-0 text-sky-accent" />
                <dt className="sr-only">Område</dt>
                <dd>{company.serviceArea.display}</dd>
              </div>
              {company.cvr && (
                <div className="flex items-center gap-3">
                  <Building2 aria-hidden="true" size={17} className="shrink-0 text-sky-accent" />
                  <dt className="sr-only">CVR</dt>
                  <dd>CVR {company.cvr}</dd>
                </div>
              )}
            </dl>
          </div>

          <nav aria-label="Services i footer" className="grid grid-cols-2 gap-x-5 gap-y-7 sm:gap-10 lg:col-span-6 lg:grid-cols-3">
            {[groups.slice(0, 1), groups.slice(1, 2), groups.slice(2)].map((column, i) => (
              <div key={i} className="space-y-5">
                {column.map((group) => (
                  <div key={group.id}>
                    <h2 className="border-b border-white/10 pb-3 text-xs font-semibold uppercase tracking-[0.14em] text-sky-accent">{group.title}</h2>
                    <ul className="mt-2 space-y-0.5 text-[0.9375rem]">
                      {group.services.map((service) => (
                        <li key={service.slug}>
                          <Link href={serviceHref(service.slug)} className="inline-flex min-h-11 min-w-11 items-center lg:min-h-0 lg:min-w-0 lg:py-1 hover:text-white">
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </nav>

          <nav aria-label="Virksomhed" className="lg:col-span-2">
            <h2 className="border-b border-white/10 pb-3 text-xs font-semibold uppercase tracking-[0.14em] text-sky-accent">Alok VVS</h2>
            <ul className="mt-2 space-y-0.5 text-[0.9375rem]">
              {companyNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 min-w-11 items-center lg:min-h-0 lg:min-w-0 lg:py-1 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-4 text-sm text-brand-200 sm:flex-row sm:items-center sm:justify-between lg:py-6">
          <p>
            © {year} {company.name}. Alle rettigheder forbeholdes.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center py-1 underline-offset-4 hover:text-white hover:underline lg:min-h-6">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
