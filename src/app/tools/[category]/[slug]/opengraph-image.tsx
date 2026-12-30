import { ImageResponse } from "next/og";
import { getToolByParams, getCategoryById } from "@/config/tools";
import { SITE_CONFIG } from "@/config/site";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ToolOpenGraphImage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const tool = getToolByParams(category, slug);
  const cat = tool ? getCategoryById(tool.category) : null;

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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{ fontSize: 30, fontWeight: 800, color: "#263022", letterSpacing: -0.6 }}>I</div>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#D94E41">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <div style={{ fontSize: 30, fontWeight: 800, color: "#263022", letterSpacing: -0.6 }}>FreeTool</div>
          </div>
          {cat && (
            <div
              style={{
                fontSize: 20,
                padding: "8px 18px",
                borderRadius: 99,
                background: "#EBF0E6",
                color: "#364230",
                fontWeight: 600,
              }}
            >
              {cat.name}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.08, maxWidth: 980 }}>
            {tool ? tool.name : "Online Tool"}
          </div>
          <div style={{ fontSize: 28, color: "#4F5C49", maxWidth: 880 }}>
            {tool ? tool.longDesc : SITE_CONFIG.tagline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 22, color: "#607157", fontWeight: 600 }}>{SITE_CONFIG.domain}</div>
          <div style={{ fontSize: 20, color: "#747F6D" }}>
            {tool?.status === "live" ? "Free · No Login" : "Preview"}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
