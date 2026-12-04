import { getCompany, getHomeContent, getServices } from "@/content";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";

/** Homepage quote area: information + contact cards left, form right. */
export function QuoteSection() {
  const { quote } = getHomeContent();
  const company = getCompany();

  return (
    <section id="tilbud" aria-labelledby="quote-title" className="section-y relative overflow-hidden bg-gradient-to-b from-white via-sky-soft/60 to-sky-soft">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="container-page relative grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* No contact cards here: the footer directly below shows the full contact block. */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>{quote.eyebrow}</Eyebrow>
          <h2 id="quote-title" className="text-3xl leading-[1.1] font-bold sm:text-4xl lg:text-[2.75rem]">
            {quote.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{quote.lead}</p>
        </div>

        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-[var(--shadow-lift)] ring-1 ring-line sm:p-10">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-brand-500 to-sky-accent" />
            <ContactForm variant="quote" serviceOptions={getServices().map((s) => s.title)} phoneDisplay={company.phone.display} />
          </div>
        </div>
      </div>
    </section>
  );
}
