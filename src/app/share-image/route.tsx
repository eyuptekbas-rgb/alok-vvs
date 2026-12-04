import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getCompany } from "@/content";

export const runtime = "nodejs";
export const dynamic = "force-static";

/** A deterministic sharing card using the original logo; no AI or external image request. */
export async function GET() {
  const company = getCompany();
  // Derived from "public/brand/ALOK VVS Watermark-Free Logo.png" by scripts/build-logo.mjs (640 × 142).
  const logo = await readFile(join(process.cwd(), "public/brand/alok-vvs-logo-v2-640.png"));
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", padding: "70px 80px", background: "#f3f8fc", color: "#11123d", borderBottom: "18px solid #2e2f92" }}>
      <div style={{ display: "flex", alignItems: "center", height: 130 }}>
        {/* ImageResponse uses its own renderer, not next/image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={"data:image/png;base64," + logo.toString("base64")} width={640} height={142} alt={company.name} />
      </div>
      <div style={{ display: "flex", marginTop: 66, fontSize: 64, fontWeight: 700, letterSpacing: -2 }}>VVS, varme og kloak</div>
      <div style={{ display: "flex", marginTop: 18, fontSize: 30, color: "#3d4255" }}>Til private og erhverv · {company.serviceArea.display}</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "auto", fontSize: 27, color: "#2e2f92" }}>
        <span>{company.phone.display}</span>
        <span>{new URL(company.siteUrl).hostname}</span>
      </div>
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=3600" } },
  );
}
