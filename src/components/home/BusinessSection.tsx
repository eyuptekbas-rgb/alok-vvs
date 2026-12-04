import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { getHomeContent, getMedia } from "@/content";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export function BusinessSection() {
  const { business } = getHomeContent();
  const photo = getMedia(business.image);

  return (
    <section aria-labelledby="business-title" className="section-y">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-[1.75rem] bg-brand text-white lg:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-16">
            <Eyebrow tone="dark">{business.eyebrow}</Eyebrow>
            <h2 id="business-title" className="text-3xl leading-[1.1] font-bold sm:text-4xl lg:text-[2.75rem]">
              {business.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-brand-100">{business.lead}</p>

            <ul className="mt-9 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
              {business.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.9375rem]">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <Check aria-hidden="true" size={13} strokeWidth={2.5} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              {business.links.map((link, i) => (
                <ButtonLink key={link.href} href={link.href} variant={i === 0 ? "inverse" : "inverseOutline"}>
                  {link.label}
                  {i === 0 && <ArrowRight aria-hidden="true" size={17} />}
                </ButtonLink>
              ))}
            </div>
          </div>

          <div className="relative min-h-72 lg:min-h-full">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
