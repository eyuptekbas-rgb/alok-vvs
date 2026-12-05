import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { getCompany, getNavigation, getServiceGroups } from "@/content";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { ServicesMegaMenu } from "./ServicesMegaMenu";
import { ServicesMegaPanel } from "./ServicesMegaPanel";
import { NavLinkItem } from "./NavLinkItem";

/** Desktop header (≥ 1024 px). Mobile uses MobileTopBar + BottomNav. */
export function Header() {
  const company = getCompany();
  const { primaryNav, quoteLink } = getNavigation();
  const groups = getServiceGroups();

  return (
    <>
      {/* Utility bar: a labelled landmark, so all page content sits inside a region (axe "region"). */}
      <aside aria-label="Kontaktinformation" className="hidden bg-sky-soft lg:block text-[0.8125rem] text-ink-soft">
        <div className="container-page flex h-10 items-center justify-end">
          <ul className="flex items-center gap-7">
            <li className="flex items-center gap-2">
              <Clock aria-hidden="true" size={14} className="text-brand-500" />
              {company.openingHours.display}
            </li>
            <li className="flex items-center gap-2">
              <MapPin aria-hidden="true" size={14} className="text-brand-500" />
              {company.serviceArea.display}
            </li>
            <li>
              <a href={company.email.href} className="flex items-center gap-2 hover:text-brand">
                <Mail aria-hidden="true" size={14} className="text-brand-500" />
                {company.email.display}
              </a>
            </li>
          </ul>
        </div>
      </aside>

      <header className="sticky top-0 z-50 hidden border-b border-line/80 bg-white/[0.97] lg:block">
        {/* Keep the brand present without letting the logo crowd the navigation. */}
        <div className="container-page flex h-20 items-center justify-between gap-6 xl:h-24 xl:gap-8">
          <Logo priority className="w-[232px] xl:w-[286px]" sizes="(min-width: 1280px) 286px, 232px" />

          <nav aria-label="Hovednavigation" className="flex items-center gap-0.5">
            <NavLinkItem href="/" label="Forside" />
            <ServicesMegaMenu>
              <ServicesMegaPanel groups={groups} />
            </ServicesMegaMenu>
            {primaryNav
              .filter((item) => item.href !== "/services")
              .map((item) => (
                <NavLinkItem key={item.href} href={item.href} label={item.label} />
              ))}
          </nav>

          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="mr-2 h-7 w-px bg-line" />
            <a
              href={company.phone.href}
              className="group inline-flex h-12 min-w-12 items-center justify-center gap-3 rounded-xl px-1.5 text-ink transition-colors duration-150 hover:bg-sky-soft xl:justify-start xl:pr-3.5"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-sky-mist text-brand transition-colors duration-150 group-hover:bg-brand group-hover:text-white">
                <Phone aria-hidden="true" size={16} />
              </span>
              {/* 1024–1279 px: icon button only (text stays available to screen readers) to give the logo room. */}
              <span className="sr-only leading-tight xl:not-sr-only">
                <span className="block text-[0.6875rem] font-medium uppercase tracking-wider text-muted">Ring til os</span>
                <span className="block text-[0.9375rem] font-bold tabular-nums">{company.phone.display}</span>
              </span>
            </a>
            <ButtonLink href={quoteLink.href} size="md" className="group/cta">
              {quoteLink.label}
              <ArrowRight aria-hidden="true" size={17} className="transition-transform duration-200 group-hover/cta:translate-x-0.5" />
            </ButtonLink>
          </div>
        </div>
      </header>
    </>
  );
}
