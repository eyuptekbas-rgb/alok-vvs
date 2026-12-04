import Image from "next/image";
import Link from "next/link";

/**
 * The Alok VVS logo supplied by the owner on 2026-12-03 ("ALOK VVS Watermark-Free Logo.png").
 * Web files are derived by scripts/build-logo.mjs: transparent margin trimmed, artwork and
 * proportions unchanged (2081 × 463, ratio 4.49).
 *
 * The tagline inside the artwork is 13.6 % of the logo height, so the logo is sized by WIDTH
 * (height follows via h-auto, keeping the natural aspect ratio) and rendered large enough for
 * the tagline to stay readable. Callers pass width classes per breakpoint and a matching `sizes`.
 */
const WIDTH = 2081;
const HEIGHT = 463;

interface Props {
  tone?: "brand" | "white";
  /** Width classes, e.g. "w-[288px] xl:w-[360px]". Height is always automatic. */
  className?: string;
  /** `sizes` for next/image, matching the width classes. */
  sizes: string;
  priority?: boolean;
}

export function Logo({ tone = "brand", className = "", sizes, priority = false }: Props) {
  return (
    <Link href="/" aria-label="Alok VVS — til forsiden" className="inline-flex min-h-11 min-w-0 shrink items-center">
      <Image
        src={tone === "white" ? "/brand/alok-vvs-logo-v2-white.png" : "/brand/alok-vvs-logo-v2.png"}
        alt="Alok VVS — Autoriseret VVS-installatør & Aut. Kloakmester"
        width={WIDTH}
        height={HEIGHT}
        priority={priority}
        sizes={sizes}
        className={`block h-auto max-w-full ${className}`}
      />
    </Link>
  );
}
