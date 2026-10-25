import type { Metadata } from "next";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontakt Alok VVS — din autoriserede VVS-installatør. Ring 61 48 48 29 eller send os en besked via formularen.",
};

const contactInfo = [
  {
    icon: Phone,
    label: "Telefon",
    value: "61 48 48 29",
    href: "tel:+4561484829",
    description: "Ring til os direkte",
  },
  {
    icon: Mail,
    label: "Email",
    value: "kontakt@alokvvs.dk",
    href: "mailto:kontakt@alokvvs.dk",
    description: "Skriv til os",
  },
  {
    icon: Clock,
    label: "Åbningstider",
    value: "Man–Fre: 08:00–16:30",
    description: "Akut VVS også uden for åbningstid",
  },
  {
    icon: MapPin,
    label: "Område",
    value: "Sjælland & omegn",
    description: "Vi dækker hele Sjælland",
  },
];

export default function KontaktPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-sky-50 to-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sky-600 font-semibold uppercase tracking-wide text-sm mb-3">
              Kontakt os
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Vi er klar til at hjælpe
            </h1>
            <p className="text-lg text-slate-600">
              Har du spørgsmål, brug for hjælp eller ønsker du et tilbud? Vi
              svarer hurtigt og uforpligtende.
            </p>
          </div>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              const Wrapper = item.href ? "a" : "div";
              const wrapperProps = item.href
                ? { href: item.href }
                : {};
              return (
                <Wrapper
                  key={item.label}
                  {...wrapperProps}
                  className="flex items-start gap-4 p-5 bg-sky-50 rounded-2xl hover:bg-sky-100 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-100 flex items-center justify-center shrink-0">
                    <Icon className="text-sky-600" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide font-medium">
                      {item.label}
                    </p>
                    <p className="font-semibold text-slate-900">{item.value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </Wrapper>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Send os en besked
            </h2>
            <p className="text-slate-600 mb-8">
              Udfyld formularen herunder, og vi vender tilbage hurtigst muligt.
            </p>
            <ContactForm variant="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
