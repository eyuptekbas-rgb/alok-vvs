import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: ReactNode;
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={`mb-4 inline-flex items-center gap-2.5 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] ${
        tone === "dark" ? "text-sky-accent" : "text-brand-600"
      }`}
    >
      <span aria-hidden="true" className={`h-px w-6 ${tone === "dark" ? "bg-sky-accent" : "bg-brand-400"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, lead, id, align = "left", tone = "light", action }: Props) {
  const centered = align === "center";
  return (
    <div
      className={`mb-10 flex flex-col gap-6 lg:mb-12 ${
        centered ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between"
      }`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <h2
          id={id}
          className={`text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.75rem] ${
            tone === "dark" ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {lead && (
          <p className={`mt-5 text-lg leading-relaxed ${tone === "dark" ? "text-brand-100" : "text-muted"}`}>{lead}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
