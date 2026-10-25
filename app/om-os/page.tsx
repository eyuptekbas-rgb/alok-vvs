import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Users, Award, Clock } from "lucide-react";
import { buttonClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Om os",
  description:
    "Lær mere om Alok VVS — din autoriserede VVS-installatør og kloakmester med fokus på kvalitet, pålidelighed og personlig service.",
};

const values = [
  {
    icon: Shield,
    title: "Kvalitet",
    text: "Vi bruger kun materialer af høj kvalitet og udfører alt arbejde efter gældende regler og standarder.",
  },
  {
    icon: Users,
    title: "Personlig service",
    text: "Hos os er du ikke bare et nummer. Vi lytter til dine behov og finder den bedste løsning for dig.",
  },
  {
    icon: Award,
    title: "Erfaring",
    text: "Vores team har mange års erfaring inden for VVS, varme og kloakarbejde.",
  },
  {
    icon: Clock,
    title: "Pålidelighed",
    text: "Vi overholder aftaler, leverer til tiden og står bag vores arbejde med garanti.",
  },
];

export default function OmOsPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-sky-50 to-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sky-600 font-semibold uppercase tracking-wide text-sm mb-3">
                Om os
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                Din lokale VVS-partner
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed mb-4">
                Alok VVS er en autoriseret VVS-installatør og kloakmester med
                base på Sjælland. Vi tilbyder professionelle løsninger til
                private og erhverv inden for VVS, varme og kloak.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Vores mission er enkel: at levere kvalitetsarbejde med personlig
                service og til faste priser. Vi tror på, at godt håndværk handler
                om at gøre tingene rigtigt første gang.
              </p>
            </div>

            {/* Values visual */}
            <div className="bg-sky-600 rounded-2xl p-8 text-white">
              <h2 className="text-2xl font-bold mb-2">Alok VVS</h2>
              <p className="text-sky-200 mb-6">
                Autoriseret VVS-installatør & Kloakmester
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-sky-300 rounded-full" />
                  <span className="text-sky-100">VVS Installation & Renovering</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-sky-300 rounded-full" />
                  <span className="text-sky-100">Varme & Fjernvarme</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-sky-300 rounded-full" />
                  <span className="text-sky-100">Kloakarbejde</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-sky-300 rounded-full" />
                  <span className="text-sky-100">Akut VVS Service</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-sky-300 rounded-full" />
                  <span className="text-sky-100">Erhvervsløsninger</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              Vores tilgang
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Vi bygger vores forretning på værdier, der sikrer den bedste
              oplevelse for vores kunder.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="flex items-start gap-4 p-6 bg-slate-50 rounded-2xl"
                >
                  <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center shrink-0">
                    <Icon className="text-sky-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {value.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-sky-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            Lad os tage en snak
          </h2>
          <p className="text-slate-600 mb-8">
            Vi er altid klar til at hjælpe med dit næste projekt. Kontakt os for
            en uforpligtende snak.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tilbud" className={buttonClass("primary", "md")}>
              Få gratis tilbud
            </Link>
            <Link href="/kontakt" className={buttonClass("secondary", "md")}>
              Kontakt os
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
