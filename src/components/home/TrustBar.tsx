import { BadgeCheck, Building2, MapPin, ShieldCheck } from "lucide-react";
import { getHomeContent } from "@/content";

const icons = [ShieldCheck, BadgeCheck, Building2, MapPin];

/** Verified facts only (home.ts → trust), shown as four raised cards. */
export function TrustBar() {
  const { trust } = getHomeContent();
  return (
    <section aria-label="Om Alok VVS kort fortalt" className="relative border-y border-line bg-gradient-to-b from-white to-sky-soft/70">
      <ul className="container-page grid grid-cols-1 gap-3 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:py-12">
        {trust.map((item, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li key={item.title} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-[var(--shadow-soft)] ring-1 ring-sky-line/80">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-[0_8px_18px_-10px_rgb(46_47_146/0.8)]">
                <Icon aria-hidden="true" size={20} strokeWidth={1.9} />
              </span>
              <span>
                <span className="block font-semibold text-ink">{item.title}</span>
                <span className="mt-0.5 block text-sm leading-snug text-muted">{item.text}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
