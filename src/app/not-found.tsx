import type { Metadata } from "next";
import { ArrowRight, LayoutGrid, Phone } from "lucide-react";
import { getCompany } from "@/content";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Siden blev ikke fundet",
  description: "Siden findes ikke eller er blevet flyttet. Gå til forsiden, se alle services fra Alok VVS, eller ring til os.",
  robots: { index: false },
};

export default function NotFound() {
  const company = getCompany();
  return (
    <section className="bg-sky-soft py-24 lg:py-32">
      <div className="container-page max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">Fejl 404</p>
        <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">Siden blev ikke fundet</h1>
        <p className="mt-5 text-lg text-muted">Siden findes ikke eller er blevet flyttet.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="/">
            Til forsiden <ArrowRight aria-hidden="true" size={17} />
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            <LayoutGrid aria-hidden="true" size={17} /> Alle services
          </ButtonLink>
          <ButtonLink href={company.phone.href} variant="secondary">
            <Phone aria-hidden="true" size={17} /> Ring {company.phone.display}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
