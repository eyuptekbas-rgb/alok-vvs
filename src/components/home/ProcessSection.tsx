import { getHomeContent } from "@/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Numbered process with a connecting line: horizontal on desktop, vertical on mobile. */
export function ProcessSection() {
  const { process } = getHomeContent();
  return (
    <section aria-labelledby="process-title" className="section-y relative overflow-hidden border-t border-line bg-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-sky-soft to-transparent" />
      <div className="container-page relative">
        <SectionHeading id="process-title" eyebrow={process.eyebrow} title={process.title} />
        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Connecting line behind the step numbers (desktop). */}
          <span aria-hidden="true" className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 lg:block" />
          {process.steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center">
              {/* Vertical connector on narrow screens. */}
              {i < process.steps.length - 1 && (
                <span aria-hidden="true" className="absolute top-14 bottom-[-1.25rem] left-7 w-px bg-brand-200 sm:hidden" />
              )}
              <span
                aria-hidden="true"
                className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand font-[family-name:var(--font-display)] text-lg font-extrabold text-white shadow-[0_10px_24px_-12px_rgb(46_47_146/0.85)] ring-4 ring-white"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 rounded-2xl bg-white p-5 shadow-[var(--shadow-soft)] ring-1 ring-sky-line/80 lg:mt-5 lg:w-full lg:p-6">
                <h3 className="text-lg font-bold text-ink">
                  <span className="sr-only">Trin {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-1.5 leading-relaxed text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
