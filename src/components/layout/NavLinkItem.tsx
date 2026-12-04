"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Shared look for desktop nav items; the active page gets an indigo underline (not colour alone). */
export const navItemClasses = (active: boolean) =>
  `relative inline-flex h-10 items-center gap-1.5 rounded-lg px-3.5 text-[0.9375rem] font-medium transition-colors duration-150 hover:bg-sky-soft hover:text-brand ` +
  `after:pointer-events-none after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand after:transition-opacity after:duration-150 ` +
  (active ? "text-brand after:opacity-100" : "text-ink-soft after:opacity-0");

export function NavLinkItem({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={navItemClasses(active)}>
      {label}
    </Link>
  );
}
