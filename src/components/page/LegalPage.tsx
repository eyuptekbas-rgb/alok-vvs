import { getLegalDocument, type LegalDocument } from "@/content";
import { PageHero } from "./PageHero";
import { RichText } from "./RichText";

/** Renders a verbatim legal document (src/content/legal.ts). */
export function LegalPage({ slug }: { slug: LegalDocument["slug"] }) {
  const doc = getLegalDocument(slug);
  return (
    <>
      <PageHero
        eyebrow="Juridisk"
        title={doc.title}
        crumbs={[
          { label: "Forside", href: "/" },
          { label: doc.title, href: `/${doc.slug}` },
        ]}
      />
      <div className="pb-20 lg:pb-28">
        <article className="container-page max-w-3xl">
          {doc.sections.map((section) => (
            <section key={section.heading} className="border-t border-line py-8 first:border-t-0 first:pt-0">
              <h2 className="text-xl font-bold text-ink sm:text-2xl">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 text-[1.0625rem] leading-relaxed text-ink-soft">
                  <RichText segments={p} />
                </p>
              ))}
            </section>
          ))}
          <p className="mt-8 border-t border-line pt-6 text-sm text-muted">Sidst opdateret: {doc.updated}</p>
        </article>
      </div>
    </>
  );
}
