import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookiepolitik",
  description: "Cookiepolitik for Alok VVS.",
};

export default function CookiesPage() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 prose prose-slate">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          Cookiepolitik
        </h1>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          Hvad er cookies?
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Cookies er små tekstfiler, der gemmes på din computer eller mobile
          enhed, når du besøger en hjemmeside. De bruges til at huske dine
          præferencer og forbedre din oplevelse på sitet.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          Vores brug af cookies
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Vi bruger cookies til at sikre, at hjemmesiden fungerer korrekt og til
          at indsamle anonym statistik om brug af sitet. Vi bruger ikke cookies
          til at identificere dig personligt.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          Typer af cookies
        </h2>
        <p className="text-slate-600 leading-relaxed">
          <strong>Nødvendige cookies:</strong> Disse er nødvendige for at sitet
          kan fungere og kan ikke slås fra. De sættes som svar på dine
          handlinger, såsom at indstille dine privatlivspræferencer.
        </p>
        <p className="text-slate-600 leading-relaxed">
          <strong>Statistiske cookies:</strong> Disse hjælper os med at forstå,
          hvordan besøgende bruger vores hjemmeside ved at indsamle anonym
          information.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          Sådan sletter du cookies
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Du kan til enhver tid slette cookies i din browsers indstillinger. Vær
          opmærksom på, at sletning af cookies kan påvirke din oplevelse på
          hjemmesiden.
        </p>

        <p className="text-sm text-slate-400 mt-12">
          Sidst opdateret: Oktober 2026
        </p>
      </div>
    </section>
  );
}
