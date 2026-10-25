import type { Metadata } from "next";
import { Shield, Clock, Banknote } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Få tilbud",
  description:
    "Få et gratis og uforpligtende tilbud på VVS-arbejde fra Alok VVS. Autoriseret VVS-installatør og kloakmester.",
};

const reasons = [
  {
    icon: Shield,
    title: "Autoriseret håndværker",
    text: "Alt arbejde udføres af autoriserede VVS-installatører.",
  },
  {
    icon: Banknote,
    title: "Faste priser",
    text: "Du kender prisen på forhånd — ingen skjulte omkostninger.",
  },
  {
    icon: Clock,
    title: "Hurtigt svar",
    text: "Vi vender tilbage med tilbud inden for 1–2 hverdage.",
  },
];

export default function TilbudPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-sky-50 to-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sky-600 font-semibold uppercase tracking-wide text-sm mb-3">
              Få tilbud
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Gratis og uforpligtende tilbud
            </h1>
            <p className="text-lg text-slate-600">
              Fortæl os om dit projekt, og vi sender dig et detaljeret tilbud
              med fast pris.
            </p>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-3 gap-6">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  className="flex items-start gap-4 p-5 bg-sky-50 rounded-2xl"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-100 flex items-center justify-center shrink-0">
                    <Icon className="text-sky-600" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-slate-600">{reason.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quote form */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Beskriv dit projekt
            </h2>
            <p className="text-slate-600 mb-8">
              Jo mere du fortæller os, desto mere præcist tilbud kan vi give
              dig.
            </p>
            <ContactForm variant="quote" />
          </div>
        </div>
      </section>
    </>
  );
}
