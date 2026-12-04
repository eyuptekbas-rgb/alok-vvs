import { Phone } from "lucide-react";
import { getCompany } from "@/content";
import { Logo } from "@/components/ui/Logo";

/** Compact app-style top bar for < 1024 px. No hamburger — navigation lives in BottomNav. */
export function MobileTopBar() {
  const company = getCompany();
  return (
    <header className="pt-safe sticky top-0 z-50 border-b border-line/70 bg-white/[0.97] lg:hidden">
      {/* The logo takes all width next to the call button (max 300/320 px) so its tagline stays readable. */}
      <div className="container-page flex min-h-[4.75rem] items-center justify-between gap-3 py-2">
        <Logo priority className="w-[min(18.75rem,calc(100vw-6.25rem))] sm:w-[20rem]" sizes="(min-width: 640px) 320px, 300px" />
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
