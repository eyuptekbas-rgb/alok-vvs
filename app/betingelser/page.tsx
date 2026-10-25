import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Betingelser",
  description: "Handelsbetingelser for Alok VVS.",
};

export default function BetingelserPage() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 prose prose-slate">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          Handelsbetingelser
        </h1>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          1. Generelt
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Disse handelsbetingelser gælder for alle aftaler indgået med Alok VVS.
          Ved accept af tilbud accepterer kunden samtidig disse betingelser.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          2. Tilbud og priser
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Alle tilbud er gældende i 30 dage fra tilbudsdato, medmindre andet er
          angivet. Priser er inkl. moms medmindre andet fremgår. Tilbud er
          baseret på de oplysninger, kunden har givet. Ændringer i opgavens
          omfang kan medføre prisændring.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          3. Betaling
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Betaling forfalder 8 dage efter fakturadato medmindre andet er aftalt.
          Ved forsinket betaling påløber renter i henhold til renteloven.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          4. Garanti
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Alok VVS yder garanti på udført arbejde i henhold til gældende
          lovgivning. Garantien dækker ikke skader forårsaget af forkert brug
          eller manglende vedligeholdelse.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          5. Ansvar
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Alok VVS er ansvarlig for fejl og mangler i udført arbejde i henhold
          til dansk rets almindelige regler. Erstatningsansvaret er begrænset
          til direkte tab.
        </p>

        <p className="text-sm text-slate-400 mt-12">
          Sidst opdateret: Oktober 2026
        </p>
      </div>
    </section>
  );
}
