import Link from "next/link";
import {
  Wrench,
  Flame,
  Droplets,
  Phone,
  Shield,
  Clock,
  Award,
  ArrowRight,
} from "lucide-react";
import { buttonClass } from "@/lib/ui";

const heroServices = [
  {
    icon: Wrench,
    title: "VVS Installation",
    text: "Professionel installation og udskiftning af VVS-løsninger.",
    href: "/services/vvs-installation",
  },
  {
    icon: Flame,
    title: "Varme & Fjernvarme",
    text: "Effektive varmeløsninger til private og erhverv.",
    href: "/services/fjernvarme",
  },
  {
    icon: Droplets,
    title: "Kloak",
    text: "Autoriseret kloakservice med fokus på kvalitet.",
    href: "/services/kloak",
  },
];

const trustPoints = [
  {
    icon: Shield,
    title: "Autoriseret",
    text: "Godkendt VVS-installatør og kloakmester",
  },
  {
    icon: Clock,
    title: "Hurtig respons",
    text: "Akut hjælp når du har brug for det",
  },
  {
    icon: Award,
    title: "Kvalitetsgaranti",
    text: "Vi står bag vores arbejde",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-sky-50">
        {/* Water animation decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 bg-sky-200/30 rounded-full animate-water-ripple" />
          <div className="absolute top-40 right-20 w-24 h-24 bg-sky-300/20 rounded-full animate-water-glint" />
          <div className="absolute bottom-20 left-1/3 w-16 h-16 bg-sky-200/20 rounded-full animate-water-droplet" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-sky-300/40 to-transparent animate-water-flow" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-100 text-sky-700 rounded-full text-sm font-medium mb-6">
              <Shield size={14} />
              Autoriseret VVS-installatør & Kloakmester
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
              Professionelle{" "}
              <span className="text-sky-600">VVS-løsninger</span> du kan
              stole på
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-10 max-w-2xl">
              Fra badeværelsesrenovering til akut VVS — vi leverer
              kvalitetsarbejde med personlig service. Altid til faste priser og
              med garanti.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/tilbud" className={buttonClass("primary", "lg")}>
                Få gratis tilbud
                <ArrowRight size={18} className="ml-2" />
              </Link>
              <a
                href="tel:+4561484829"
                className={buttonClass("secondary", "lg")}
              >
                <Phone size={18} className="mr-2" />
                Ring 61 48 48 29
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="text-sky-600 font-semibold uppercase tracking-wide text-sm mb-3">
              Vores services
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Alt inden for VVS, varme og kloak
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Vi tilbyder professionelle løsninger til både private og erhverv
              med fokus på kvalitet og pålidelighed.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {heroServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-lg hover:border-sky-200 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center mb-6 group-hover:bg-sky-600 transition-colors">
                    <Icon
                      className="text-sky-600 group-hover:text-white transition-colors"
                      size={28}
                    />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    {service.text}
                  </p>
                  <span className="text-sky-600 font-medium text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Læs mere
                    <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className={buttonClass("soft", "md")}>
              Se alle services
              <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section className="py-16 bg-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-3 gap-8">
            {trustPoints.map((point) => {
              const Icon = point.icon;
              return (
                <div
                  key={point.title}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center shrink-0">
                    <Icon className="text-sky-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">
                      {point.title}
                    </h3>
                    <p className="text-sm text-slate-600">{point.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process section */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="text-sky-600 font-semibold uppercase tracking-wide text-sm mb-3">
              Sådan foregår det
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Fra forespørgsel til færdigt resultat
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Kontakt os",
                text: "Ring eller send en forespørgsel via formularen. Vi svarer hurtigt.",
              },
              {
                step: "02",
                title: "Gratis vurdering",
                text: "Vi kommer forbi og vurderer opgaven — helt uforpligtende.",
              },
              {
                step: "03",
                title: "Fast tilbud",
                text: "Du modtager et detaljeret tilbud med fast pris. Ingen overraskelser.",
              },
              {
                step: "04",
                title: "Udførelse",
                text: "Vi udfører arbejdet professionelt og rydder op efter os.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-sky-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-sky-600">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 bg-gradient-to-br from-sky-600 to-sky-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Klar til at komme i gang?
          </h2>
          <p className="text-sky-100 text-lg mb-10 max-w-2xl mx-auto">
            Kontakt os i dag og få et uforpligtende tilbud. Vi er klar til at
            hjælpe med dit næste VVS-projekt.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tilbud"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-sky-700 font-bold rounded-xl hover:bg-sky-50 transition-colors shadow-lg text-lg"
            >
              Få gratis tilbud
              <ArrowRight size={20} className="ml-2" />
            </Link>
            <a
              href="tel:+4561484829"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-sky-800 text-white font-bold rounded-xl hover:bg-sky-900 transition-colors text-lg"
            >
              <Phone size={20} />
              61 48 48 29
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
