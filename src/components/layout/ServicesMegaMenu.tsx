"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { navItemClasses } from "./NavLinkItem";

interface Props {
  /** Server-rendered panel content (keeps the service list out of the client bundle). */
  children: React.ReactNode;
}

export function ServicesMegaMenu({ children }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpenedAt = useRef(0);
  const active = pathname.startsWith("/services");

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => close(), [pathname, close]);

  // The panel is server-rendered, so mark the current service here (aria-current drives the style).
  useEffect(() => {
    document.getElementById(panelId)?.querySelectorAll<HTMLAnchorElement>("a[href^='/services/']").forEach((a) => {
      if (a.getAttribute("href") === pathname) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }, [pathname, panelId]);

  useEffect(() => {
    if (!open) return;
    function onPointer(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open, close]);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(close, 160);
  };

  return (
    <div
      ref={rootRef}
      className="static"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          cancelClose();
          if (!open) hoverOpenedAt.current = Date.now();
          setOpen(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") scheduleClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          close();
          buttonRef.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          // A mouse user who just opened the menu by hovering expects the click to keep it open.
          if (open && Date.now() - hoverOpenedAt.current < 600) return;
          setOpen((v) => !v);
        }}
        className={`${navItemClasses(active)} ${open ? "bg-sky-soft text-brand" : ""}`}
      >
        Services
        <ChevronDown aria-hidden="true" size={16} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 animate-fade-in border-t border-line bg-white shadow-[var(--shadow-menu)]"
      >
        {children}
      </div>
    </div>
  );
}
