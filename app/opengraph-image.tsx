import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Alok VVS — Autoriseret VVS-installatør & Kloakmester";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              background: "rgba(255,255,255,0.2)",
              borderRadius: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
              fontWeight: "bold",
            }}
          >
            A
          </div>
          <span style={{ fontSize: "56px", fontWeight: "bold" }}>ALOK VVS</span>
        </div>
        <span
          style={{
            fontSize: "28px",
            opacity: 0.9,
          }}
        >
          Autoriseret VVS-installatør &amp; Kloakmester
        </span>
      </div>
    ),
    { ...size }
  );
}
