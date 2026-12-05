"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ChevronRight, Clock, Cookie, FileText, Mail, Phone, ShieldCheck, Users, X, type LucideIcon } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { ServiceIcon as ServiceIconName } from "@/content/services";

type NavLink = { label: string; href: string };

export interface MoreSheetProps {
  open: boolean;
  onClose: () => void;
  /** Company pages not already in the bottom navigation (e.g. Om os). */
  companyLinks: NavLink[];
  /** The four service groups, linking to their section on /services. */
  serviceGroups: { title: string; href: string; count: number; icon: ServiceIconName }[];
  legalLinks: NavLink[];
  phone: { display: string; href: string };
  email: { display: string; href: string };
  hours: string;
  cvr?: string | null;
  address?: string | null;
}

const legalIcons: Record<string, LucideIcon> = { "/privatliv": ShieldCheck, "/betingelser": FileText, "/cookies": Cookie };

const row =
  "group flex min-h-12 items-center gap-3 px-3.5 text-[0.9375rem] font-medium text-ink transition-colors duration-150 " +
  "hover:bg-sky-soft active:bg-sky-mist focus-visible:outline-offset-[-3px]";
const rowIcon =
  "flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-mist text-brand transition-colors duration-150 group-hover:bg-brand group-hover:text-white";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title}>
      <h3 className="mb-2 px-1 text-[0.6875rem] font-semibold tracking-[0.14em] text-muted uppercase">{title}</h3>
      {/* overflow-hidden for the rounded corners, so focus rings are drawn inside (row class). */}
      <ul className="divide-y divide-line overflow-hidden rounded-2xl bg-white ring-1 ring-line">{children}</ul>
    </section>
  );
}

/**
 * "Mere" sheet built on the native <dialog> (focus trap, Escape, top layer).
 * It floats above the bottom navigation — never covering or repeating it — and holds one
 * compact contact block, grouped links and the company identity once (no footer copy).
 */
export function MoreSheet({ open, onClose, companyLinks, serviceGroups, legalLinks, phone, email, hours, cvr, address }: MoreSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) return;
    // Keep the page behind the sheet still (the native modal does not stop scrolling).
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  const identity = ["Alok VVS", cvr && `CVR ${cvr}`].filter(Boolean).join(" · ");

  return (
    <dialog
      ref={ref}
      aria-labelledby="more-sheet-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={
        // Sits just above the bottom nav (its height + safe area + gap), centred and capped on tablets.
        "mx-2 mt-auto mb-[calc(var(--bottom-nav-h)+env(safe-area-inset-bottom)+0.5rem)] w-[calc(100%-1rem)] max-w-xl " +
        "max-h-[min(78dvh,calc(100dvh-var(--bottom-nav-h)-env(safe-area-inset-bottom)-1.5rem))] sm:mx-auto " +
        "animate-sheet-up overflow-y-auto overscroll-contain rounded-[1.75rem] bg-sky-soft p-0 text-ink " +
        "shadow-[0_24px_60px_-20px_rgb(17_18_61/0.55)] ring-1 ring-white/60 backdrop:bg-ink/45 open:flex open:flex-col lg:hidden"
      }
    >
      <div className="px-safe">
        {/* Top: handle, title, close */}
        <div className="sticky top-0 z-10 border-b border-line/70 bg-white/[0.98] px-5 pt-2.5 pb-3">
          <span aria-hidden="true" className="mx-auto block h-1 w-10 rounded-full bg-sky-line" />
          <div className="mt-2 flex items-center justify-between">
            <h2 id="more-sheet-title" className="text-lg font-bold">
              Mere
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Luk"
              className="flex size-11 items-center justify-center rounded-xl bg-sky-soft text-ink-soft ring-1 ring-line transition-colors duration-150 hover:bg-sky-mist active:bg-sky-line"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>
        </div>

        <div className="space-y-4 px-3.5 pt-3.5 pb-4">
          {/* One compact contact block */}
          <div>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={phone.href}
                className="flex min-h-14 flex-col justify-center rounded-xl bg-brand px-3.5 py-2.5 text-white shadow-[0_8px_20px_-12px_rgb(46_47_146/0.9)] transition-colors duration-150 hover:bg-brand-800 active:bg-brand-900"
              >
                <span className="flex items-center gap-2 text-[0.9375rem] font-semibold">
                  <Phone aria-hidden="true" size={17} /> Ring
                </span>
                <span className="mt-0.5 text-sm text-brand-100 tabular-nums">{phone.display}</span>
              </a>
              <a
                href={email.href}
                className="flex min-h-14 min-w-0 flex-col justify-center rounded-xl bg-white px-3.5 py-2.5 text-brand ring-1 ring-brand-200 transition-colors duration-150 hover:bg-brand-50 active:bg-brand-100"
              >
                <span className="flex items-center gap-2 text-[0.9375rem] font-semibold">
                  <Mail aria-hidden="true" size={17} /> Skriv
                </span>
                <span className="mt-0.5 truncate text-sm text-muted">{email.display}</span>
              </a>
            </div>
            <p className="mt-2 flex items-center justify-center gap-2 text-xs text-muted">
              <Clock aria-hidden="true" size={15} className="text-brand-500" /> {hours}
            </p>
          </div>

          <nav aria-label="Flere sider" className="space-y-3.5">
            <Section title="Virksomhed">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={onClose} className={row}>
                    <span className={rowIcon}>
                      <Users aria-hidden="true" size={17} />
                    </span>
                    <span className="flex-1">{link.label}</span>
                    <ChevronRight aria-hidden="true" size={18} className="text-brand-300" />
                  </Link>
                </li>
              ))}
            </Section>

            <Section title="Services">
              {serviceGroups.map((group) => (
                <li key={group.href}>
                  <Link href={group.href} onClick={onClose} className={row}>
                    <span className={rowIcon}>
                      <ServiceIcon name={group.icon} size={17} />
                    </span>
                    <span className="flex-1">{group.title}</span>
                    <span className="rounded-md bg-sky-soft px-1.5 py-0.5 text-xs font-semibold text-muted tabular-nums">{group.count}</span>
                    <ChevronRight aria-hidden="true" size={18} className="text-brand-300" />
                  </Link>
                </li>
              ))}
            </Section>

            <Section title="Juridisk">
              {legalLinks.map((link) => {
                const Icon = legalIcons[link.href] ?? FileText;
                return (
                  <li key={link.href}>
                    <Link href={link.href} onClick={onClose} className={row}>
                      <span className={rowIcon}>
                        <Icon aria-hidden="true" size={17} />
                      </span>
                      <span className="flex-1">{link.label}</span>
                      <ChevronRight aria-hidden="true" size={18} className="text-brand-300" />
                    </Link>
                  </li>
                );
              })}
            </Section>
          </nav>

          {/* Company identity — shown once, small. */}
          <p className="border-t border-line pt-4 text-center text-xs leading-relaxed text-muted">
            {identity}
            {address && (
              <>
                <br />
                {address}
              </>
            )}
          </p>
        </div>
      </div>
    </dialog>
  );
}
