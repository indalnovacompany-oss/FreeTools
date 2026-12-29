import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/config/site";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE_CONFIG.name} — Free online tools`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#F8F7F2",
          color: "#263022",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#364230",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#E4BD62",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            +
          </div>
          <div style={{ fontSize: 30, fontWeight: 700 }}>{SITE_CONFIG.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, maxWidth: 920 }}>
            Free tools for everyday work
          </div>
          <div style={{ fontSize: 28, color: "#4F5C49", maxWidth: 820 }}>
            45 free browser tools: PDF, EMI &amp; SIP, student calculators, text, QR, barcode &amp; dev utilities.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 22, color: "#607157", fontWeight: 600 }}>{SITE_CONFIG.domain}</div>
          <div style={{ display: "flex", gap: 10 }}>
            {["#364230", "#607157", "#A3B291", "#EBD17C", "#E4BD62"].map((c) => (
              <div key={c} style={{ width: 22, height: 22, borderRadius: 99, background: c }} />
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
