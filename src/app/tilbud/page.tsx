import { Check } from "lucide-react";
import { getCompany, getPageContent, getServices } from "@/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/page/PageHero";
import { ContactCards } from "@/components/page/ContactCards";
import { ContactForm } from "@/components/forms/ContactForm";

const { quote } = getPageContent();

export const metadata = buildMetadata({ title: quote.seo.title, description: quote.seo.description, path: "/tilbud" });

export default function TilbudPage() {
  const company = getCompany();

  return (
    <>
      <PageHero
        eyebrow={quote.eyebrow}
        title={quote.title}
        lead={<p>{quote.lead}</p>}
        crumbs={[
          { label: "Forside", href: "/" },
          { label: "Få tilbud", href: "/tilbud" },
        ]}
      />

      <section aria-labelledby="form-title" className="bg-gradient-to-b from-white via-sky-soft/60 to-sky-soft pb-16 lg:pb-24">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <ul className="space-y-3">
              {quote.points.map((point) => (
                <li key={point.title} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-[var(--shadow-soft)] ring-1 ring-sky-line/80">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-[0_6px_14px_-8px_rgb(46_47_146/0.8)]">
                    <Check aria-hidden="true" size={17} strokeWidth={2.5} />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{point.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">{point.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <h2 className="mt-10 text-lg font-bold text-ink">Foretrækker du at ringe eller skrive?</h2>
            <ContactCards className="mt-4" only={["phone", "email"]} columns="sm:grid-cols-2 lg:grid-cols-1" />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-[var(--shadow-lift)] ring-1 ring-line sm:p-10">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-brand-500 to-sky-accent" />
              <h2 id="form-title" className="text-2xl font-bold text-ink sm:text-3xl">
                {quote.formTitle}
              </h2>
              <p className="mt-2 mb-8 text-muted">Felter med * skal udfyldes.</p>
              <ContactForm variant="quote" serviceOptions={getServices().map((s) => s.title)} phoneDisplay={company.phone.display} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
