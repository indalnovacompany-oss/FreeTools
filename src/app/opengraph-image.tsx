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
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: "#263022", letterSpacing: -0.8 }}>I</div>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="#D94E41">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <div style={{ fontSize: 34, fontWeight: 800, color: "#263022", letterSpacing: -0.8 }}>FreeTool</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, maxWidth: 920 }}>
            Free tools for everyday work
          </div>
          <div style={{ fontSize: 28, color: "#4F5C49", maxWidth: 820 }}>
            118 free browser tools: PDF, EMI &amp; SIP, student, text, QR, 26 Dev &amp; AI &amp; 9-country tools.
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
