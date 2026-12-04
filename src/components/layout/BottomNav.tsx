"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FileText, Home, LayoutGrid, MoreHorizontal, Phone, type LucideIcon } from "lucide-react";
import { MoreSheet, type MoreSheetProps } from "./MoreSheet";

type Item = { label: string; href: string; icon: "home" | "grid" | "quote" | "phone" | "more" };

const icons: Record<Item["icon"], LucideIcon> = {
  home: Home,
  grid: LayoutGrid,
  quote: FileText,
  phone: Phone,
  more: MoreHorizontal,
};

interface Props extends Omit<MoreSheetProps, "open" | "onClose"> {
  items: readonly Item[];
}

/** Fixed app-style bottom navigation for < 1024 px. */
export function BottomNav({ items, ...sheet }: Props) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreButton = useRef<HTMLButtonElement>(null);

  const [typing, setTyping] = useState(false);

  useEffect(() => setMoreOpen(false), [pathname]);

  // A modal remains in the browser's top layer even when its mobile navigation
  // disappears. Close it at the desktop breakpoint to release focus and scrolling.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setMoreOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    closeOnDesktop();
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  // Step aside while a text field has focus: on phones the on-screen keyboard is open then,
  // and a fixed bar would sit on top of the field being typed in.
  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && el.matches("textarea, select, input:not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button])");
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onOut = (e: FocusEvent) => isField(e.target) && !isField(e.relatedTarget) && setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  // Active item: indigo text + soft indigo pill behind the icon (shape, not colour alone).
  const itemBase =
    "group flex flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[0.6875rem] font-medium transition-colors duration-150 focus-visible:outline-offset-[-4px] active:text-brand";
  const pill = "flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-150 group-active:bg-brand-50";

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <>
      <nav
        aria-label="Mobilnavigation"
        data-hidden={typing || undefined}
        className="pb-safe px-safe fixed inset-x-0 bottom-0 z-50 border-t border-line/80 bg-white/[0.98] shadow-[0_-10px_30px_-20px_rgb(17_18_61/0.25)] transition-[translate,visibility] duration-200 data-[hidden]:invisible data-[hidden]:translate-y-full lg:hidden"
      >
        <ul className="mx-auto grid h-[var(--bottom-nav-h)] max-w-xl grid-cols-5 px-1">
          {items.map((item) => {
            const Icon = icons[item.icon];
            const isQuote = item.icon === "quote";

            if (item.icon === "more") {
              return (
                <li key={item.label} className="flex">
                  <button
                    ref={moreButton}
                    type="button"
                    aria-haspopup="dialog"
                    aria-expanded={moreOpen}
                    onClick={() => setMoreOpen(true)}
                    className={`${itemBase} ${moreOpen ? "text-brand" : "text-muted"}`}
                  >
                    <span className={`${pill} ${moreOpen ? "bg-brand-50" : ""}`}>
                      <Icon aria-hidden="true" size={21} strokeWidth={moreOpen ? 2.25 : 1.75} />
                    </span>
                    <span className={moreOpen ? "font-semibold" : undefined}>{item.label}</span>
                  </button>
                </li>
              );
            }

            const active = isActive(item.href);
            return (
              <li key={item.label} className="flex">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`${itemBase} ${active ? "text-brand" : "text-muted"}`}
                >
                  {isQuote ? (
                    <span className={`flex h-8 w-12 items-center justify-center rounded-xl bg-brand text-white shadow-[0_6px_16px_-8px_rgb(46_47_146/0.8)] transition-colors duration-150 group-active:bg-brand-900 ${active ? "ring-2 ring-brand-200 ring-offset-1" : ""}`}>
                      <Icon aria-hidden="true" size={18} strokeWidth={2} />
                    </span>
                  ) : (
                    <span className={`${pill} ${active ? "bg-brand-50" : ""}`}>
                      <Icon aria-hidden="true" size={21} strokeWidth={active ? 2.25 : 1.75} />
                    </span>
                  )}
                  <span className={active ? "font-semibold" : undefined}>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <MoreSheet
        {...sheet}
        open={moreOpen}
        onClose={() => {
          setMoreOpen(false);
          if (moreButton.current?.getClientRects().length) moreButton.current.focus();
        }}
      />
    </>
  );
}
