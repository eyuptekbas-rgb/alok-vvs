import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privatlivspolitik",
  description: "Privatlivspolitik for Alok VVS.",
};

export default function PrivatlivPage() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 prose prose-slate">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          Privatlivspolitik
        </h1>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          Dataansvarlig
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Alok VVS er dataansvarlig for de personoplysninger, vi indsamler om
          dig. Du kan kontakte os på{" "}
          <a href="mailto:kontakt@alokvvs.dk" className="text-sky-600 hover:underline">
            kontakt@alokvvs.dk
          </a>{" "}
          eller tlf. 61 48 48 29 med spørgsmål om dine data.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          Hvilke oplysninger indsamler vi?
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Når du udfylder vores kontaktformular, indsamler vi dit navn, email,
          telefonnummer og din besked. Disse oplysninger bruges udelukkende til
          at besvare din henvendelse.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          Formål med behandlingen
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Vi behandler dine personoplysninger med det formål at besvare din
          henvendelse, udarbejde tilbud og udføre det aftalte arbejde. Vi deler
          ikke dine oplysninger med tredjeparter uden dit samtykke.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          Dine rettigheder
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Du har ret til at få indsigt i, rette eller slette dine
          personoplysninger. Du har også ret til at gøre indsigelse mod
          behandlingen og til dataportabilitet. Kontakt os, hvis du ønsker at
          gøre brug af dine rettigheder.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          Opbevaring
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Vi opbevarer dine oplysninger så længe det er nødvendigt for at
          opfylde formålet med behandlingen, dog maksimalt i overensstemmelse
          med gældende lovgivning.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">
          Klage
        </h2>
        <p className="text-slate-600 leading-relaxed">
          Du har ret til at indgive en klage til Datatilsynet, hvis du er
          utilfreds med vores behandling af dine personoplysninger.
        </p>

        <p className="text-sm text-slate-400 mt-12">
          Sidst opdateret: Oktober 2026
        </p>
      </div>
    </section>
  );
}
