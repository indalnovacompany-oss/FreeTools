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
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: "#364230",
                color: "#E4BD62",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              +
            </div>
            <div style={{ fontSize: 26, fontWeight: 700 }}>{SITE_CONFIG.name}</div>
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
