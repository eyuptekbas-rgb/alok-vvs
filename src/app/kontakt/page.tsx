import { getCompany, getPageContent, getServices } from "@/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/page/PageHero";
import { ContactCards } from "@/components/page/ContactCards";
import { ContactForm } from "@/components/forms/ContactForm";
import { Eyebrow } from "@/components/ui/SectionHeading";

const { contact } = getPageContent();

export const metadata = buildMetadata({ title: contact.seo.title, description: contact.seo.description, path: "/kontakt" });

export default function KontaktPage() {
  const company = getCompany();

  return (
    <>
      <PageHero
        eyebrow={contact.eyebrow}
        title={contact.title}
        lead={<p>{contact.lead}</p>}
        crumbs={[
          { label: "Forside", href: "/" },
          { label: "Kontakt", href: "/kontakt" },
        ]}
      />

      {/* Two-part layout: information left, form right. */}
      <div className="relative bg-gradient-to-b from-white via-sky-soft/60 to-sky-soft pb-16 lg:pb-24">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
          <section aria-labelledby="info-title" className="lg:col-span-5">
            <Eyebrow>Kontaktoplysninger</Eyebrow>
            <h2 id="info-title" className="text-2xl leading-tight font-bold text-ink sm:text-3xl">
              Sådan kontakter du os
            </h2>
            <ContactCards className="mt-7" columns="sm:grid-cols-2 lg:grid-cols-1" />
          </section>

          <section aria-labelledby="form-title" className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-[var(--shadow-lift)] ring-1 ring-line sm:p-10">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-brand-500 to-sky-accent" />
              <h2 id="form-title" className="text-2xl font-bold text-ink sm:text-3xl">
                {contact.formTitle}
              </h2>
              <p className="mt-2 mb-8 text-muted">{contact.formLead}</p>
              <ContactForm variant="contact" serviceOptions={getServices().map((s) => s.title)} phoneDisplay={company.phone.display} />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
