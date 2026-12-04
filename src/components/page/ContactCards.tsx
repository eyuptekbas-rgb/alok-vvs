import { Building2, Clock, Mail, MapPin, MapPinHouse, Phone, type LucideIcon } from "lucide-react";
import { formatAddress, getCompany } from "@/content";

type Key = "phone" | "email" | "hours" | "area" | "address" | "cvr";

/**
 * Visual contact cards with verified company data only (company.ts).
 * `only` picks a subset; the default shows all six (address and CVR only when confirmed).
 */
export function ContactCards({
  only,
  className = "",
  columns = "sm:grid-cols-2",
}: {
  only?: Key[];
  className?: string;
  columns?: string;
}) {
  const company = getCompany();
  const address = formatAddress();
  const all: { key: Key; icon: LucideIcon; label: string; value: string; href?: string; hint?: string }[] = [
    { key: "phone", icon: Phone, label: "Telefon", value: company.phone.display, href: company.phone.href, hint: "Ring direkte" },
    { key: "email", icon: Mail, label: "Email", value: company.email.display, href: company.email.href, hint: "Skriv til os" },
    { key: "hours", icon: Clock, label: "Åbningstider", value: company.openingHours.display },
    { key: "area", icon: MapPin, label: "Område", value: company.serviceArea.display },
    ...(address ? [{ key: "address" as const, icon: MapPinHouse, label: "Adresse", value: address }] : []),
    ...(company.cvr ? [{ key: "cvr" as const, icon: Building2, label: "CVR", value: company.cvr }] : []),
  ];
  const cards = only ? all.filter((c) => only.includes(c.key)) : all;

  return (
    <ul className={`grid gap-3 ${columns} ${className}`}>
      {cards.map(({ key, icon: Icon, label, value, href, hint }) => {
        const inner = (
          <>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky-mist text-brand ring-1 ring-sky-line/60 transition-colors duration-200 group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
              <Icon aria-hidden="true" size={19} />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.6875rem] font-semibold tracking-[0.12em] text-muted uppercase">{label}</span>
              <span className="mt-0.5 block font-semibold break-words text-ink">{value}</span>
              {hint && <span className="mt-0.5 block text-sm text-muted">{hint}</span>}
            </span>
          </>
        );
        const cls = "group flex h-full items-start gap-3.5 rounded-2xl bg-white p-4 shadow-[var(--shadow-soft)] ring-1 ring-sky-line/80";
        return (
          <li key={key}>
            {href ? (
              <a href={href} className={`${cls} transition-[box-shadow] duration-200 hover:shadow-[var(--shadow-card-hover)] hover:ring-brand-200`}>
                {inner}
              </a>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
