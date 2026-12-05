"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Phone, RotateCcw } from "lucide-react";
import { getCompany } from "@/content";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";

/**
 * Branded error state for unexpected render errors in a page (the header, footer and
 * navigation from the root layout stay in place). No error details are shown or logged:
 * they could contain personal data, and visitors cannot act on them.
 */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const company = getCompany();
  const heading = useRef<HTMLHeadingElement>(null);
  // Move focus to the message so keyboard and screen-reader users learn what happened.
  useEffect(() => heading.current?.focus(), []);

  return (
    <section className="bg-sky-soft py-24 lg:py-32">
      <div className="container-page max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">Der opstod en fejl</p>
        <h1 ref={heading} tabIndex={-1} className="mt-4 text-4xl font-extrabold outline-none sm:text-5xl">
          Siden kunne ikke vises
        </h1>
        <p className="mt-5 text-lg text-muted">
          Prøv at indlæse siden igen. Hvis det ikke hjælper, er du velkommen til at ringe til os.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <button type="button" onClick={reset} className={buttonClasses("primary")}>
            <RotateCcw aria-hidden="true" size={17} /> Prøv igen
          </button>
          <ButtonLink href="/" variant="secondary">
            Til forsiden <ArrowRight aria-hidden="true" size={17} />
          </ButtonLink>
          <ButtonLink href={company.phone.href} variant="secondary">
            <Phone aria-hidden="true" size={17} /> Ring {company.phone.display}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
