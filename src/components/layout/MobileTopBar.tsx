import { Phone } from "lucide-react";
import { getCompany } from "@/content";
import { Logo } from "@/components/ui/Logo";

/** Compact app-style top bar for < 1024 px. No hamburger — navigation lives in BottomNav. */
export function MobileTopBar() {
  const company = getCompany();
  return (
    <header className="pt-safe sticky top-0 z-50 border-b border-line/70 bg-white/[0.97] lg:hidden">
      <div className="container-page flex min-h-[4.25rem] items-center justify-between gap-3 py-2">
        <Logo priority className="w-[min(13.5rem,calc(100vw-5.75rem))] sm:w-[15.5rem]" sizes="(min-width: 640px) 248px, 216px" />
        <a
          href={company.phone.href}
          aria-label={`Ring til Alok VVS på ${company.phone.display}`}
          className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky-mist text-brand transition-colors duration-150 hover:bg-brand-50 active:bg-brand active:text-white"
        >
          <Phone aria-hidden="true" size={20} />
        </a>
      </div>
    </header>
  );
}
