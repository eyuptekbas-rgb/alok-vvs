import Link from "next/link";
import { Fragment } from "react";
import type { Inline } from "@/content";

/** Renders the simple inline segments used by the legal content. */
export function RichText({ segments }: { segments: Inline[] }) {
  return (
    <>
      {segments.map((seg, i) => {
        if (typeof seg === "string") return <Fragment key={i}>{seg}</Fragment>;
        if ("strong" in seg) return <strong key={i} className="font-semibold text-ink">{seg.strong}</strong>;
        const cls = "font-medium text-brand underline underline-offset-2 hover:text-brand-800";
        if (seg.external) {
          return (
            <a key={i} href={seg.href} target="_blank" rel="noopener noreferrer" className={cls}>
              {seg.link}
              <span className="sr-only"> (åbner i et nyt vindue)</span>
            </a>
          );
        }
        if (seg.href.startsWith("/")) {
          return (
            <Link key={i} href={seg.href} className={cls}>
              {seg.link}
            </Link>
          );
        }
        return (
          <a key={i} href={seg.href} className={cls}>
            {seg.link}
          </a>
        );
      })}
    </>
  );
}
