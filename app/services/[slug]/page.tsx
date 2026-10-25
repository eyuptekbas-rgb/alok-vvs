import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle, ArrowRight, Phone } from "lucide-react";
import { services, getService } from "@/lib/services";
import { buttonClass } from "@/lib/ui";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.description,
    openGraph: {
      title: `${service.title} | Alok VVS`,
      description: service.shortDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-sky-50 to-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <Link
              href="/services"
              className="inline-flex items-center text-sm text-sky-600 hover:text-sky-700 mb-4"
            >
              ← Tilbage til services
            </Link>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              {service.title}
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Hvad vi tilbyder
              </h2>
              <ul className="space-y-4">
                {service.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <CheckCircle
                      className="text-sky-600 shrink-0 mt-0.5"
                      size={20}
                    />
                    <span className="text-slate-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA card */}
            <div className="bg-sky-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Interesseret i {service.title.toLowerCase()}?
              </h3>
              <p className="text-slate-600 mb-6">
                Kontakt os for en uforpligtende snak eller få et gratis tilbud
                på dit projekt.
              </p>
              <div className="space-y-3">
                <Link
                  href="/tilbud"
                  className={`${buttonClass("primary", "md")} w-full`}
                >
                  Få gratis tilbud
                  <ArrowRight size={16} className="ml-2" />
                </Link>
                <a
                  href="tel:+4561484829"
                  className={`${buttonClass("secondary", "md")} w-full`}
                >
                  <Phone size={16} className="mr-2" />
                  Ring 61 48 48 29
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">
            Andre services
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services
              .filter((s) => s.slug !== slug)
              .slice(0, 3)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-sky-200 transition-all"
                >
                  <h3 className="font-bold text-slate-900 mb-2 group-hover:text-sky-700 transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3">
                    {s.shortDescription}
                  </p>
                  <span className="text-sky-600 text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Læs mere
                    <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
