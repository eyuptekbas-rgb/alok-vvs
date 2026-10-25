import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceGroups } from "@/lib/services";
import { buttonClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Se alle VVS-services fra Alok VVS: installation, badeværelse, kloak, fjernvarme, gulvvarme, akut VVS, service og erhvervsløsninger.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-sky-50 to-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sky-600 font-semibold uppercase tracking-wide text-sm mb-3">
              Vores services
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Professionelle VVS-løsninger
            </h1>
            <p className="text-lg text-slate-600">
              Alok VVS tilbyder et bredt udvalg af services inden for VVS,
              varme, kloak og service — til både private og erhverv.
            </p>
          </div>
        </div>
      </section>

      {/* Service groups */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          {serviceGroups.map((group) => (
            <div key={group.id}>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  {group.title}
                </h2>
                <p className="text-slate-600">{group.description}</p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-sky-200 transition-all duration-300"
                  >
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-sky-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.shortDescription}
                    </p>
                    <span className="text-sky-600 font-medium text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Læs mere
                      <ArrowRight size={14} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-sky-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            Har du brug for hjælp?
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Kontakt os for en uforpligtende snak om dit projekt. Vi rådgiver
            gerne og finder den bedste løsning for dig.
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
