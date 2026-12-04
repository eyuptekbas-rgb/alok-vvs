import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "inverse" | "inverseOutline";
type Size = "sm" | "md" | "lg";

/*
 * One button system for desktop and mobile.
 * - Every size is at least 44 px high (WCAG 2.5.5 target size on touch).
 * - Calm 12 px radius, semibold text, no movement on press (pressed = darker tone).
 * - Focus uses the global 3 px outline; on indigo backgrounds it turns white.
 */
const base =
  "relative inline-flex select-none items-center justify-center gap-2 rounded-xl font-semibold tracking-[-0.005em] whitespace-nowrap " +
  "transition-[background-color,color,box-shadow] duration-150 ease-out " +
  "disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-none aria-disabled:cursor-not-allowed aria-disabled:opacity-55";

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-12 px-5 text-[0.9375rem]",
  lg: "min-h-14 px-6 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_1px_2px_rgb(17_18_61/0.20),0_8px_18px_-10px_rgb(46_47_146/0.65)] " +
    "hover:bg-brand-800 active:bg-brand-900 active:shadow-[0_1px_2px_rgb(17_18_61/0.20)]",
  secondary:
    "bg-white text-brand shadow-[inset_0_0_0_1px_var(--color-brand-200),0_1px_2px_rgb(20_23_38/0.05)] " +
    "hover:bg-brand-50 hover:shadow-[inset_0_0_0_1px_var(--color-brand-300),0_1px_2px_rgb(20_23_38/0.05)] active:bg-brand-100",
  ghost: "text-brand hover:bg-brand-50 active:bg-brand-100",
  inverse: "bg-white text-brand hover:bg-sky-mist active:bg-sky-line focus-visible:outline-white",
  inverseOutline:
    "text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.45)] hover:bg-white/10 hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.7)] active:bg-white/15 focus-visible:outline-white",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className = "") {
  return `${base} ${sizes[size]} ${variants[variant]} ${className}`.trim();
}

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

/** Internal links use next/link; tel:, mailto: and hash links use a plain anchor. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...rest
}: CommonProps & { href: string } & Omit<ComponentProps<"a">, "href" | "className">) {
  const cls = buttonClasses(variant, size, className);
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}
