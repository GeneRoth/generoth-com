// Default Open Graph / Twitter card image for every route (1200x630 PNG),
// served at /opengraph-image and referenced explicitly by lib/seo.ts.
import { ImageResponse } from "next/og";

export const alt =
  "Gene Roth Advisory: practical guidance on civil rights programs and operations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#ffffff",
          borderTop: "16px solid #0369a1",
          color: "#0b1220",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 14,
              background: "#0b1220",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 800,
              color: "#ffffff",
              fontFamily: "sans-serif",
            }}
          >
            GR
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "sans-serif" }}>
            <div style={{ fontSize: 34, fontWeight: 800 }}>Gene Roth</div>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 4, color: "#0369a1" }}>ADVISORY</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000, display: "flex" }}>
            Practical guidance. Clear next steps.
          </div>
          <div style={{ fontSize: 32, color: "#4b5563", lineHeight: 1.35, maxWidth: 1000, display: "flex" }}>
            Civil rights programs and operations support for public agencies, firms, and associations.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 28,
            borderTop: "2px solid #e5e7eb",
            fontSize: 24,
            color: "#4b5563",
            fontFamily: "sans-serif",
          }}
        >
          <span>Gene Roth Advisory, LLC</span>
          <span>generoth.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
