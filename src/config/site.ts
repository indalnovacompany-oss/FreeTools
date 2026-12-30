const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ilovefreetool.in";
const normalizedUrl = rawUrl.replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "iLove Free Tool",
  shortName: "iLove Free Tool",
  domain: normalizedUrl.replace(/^https?:\/\//, ""),
  url: normalizedUrl,
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "",
  tagline: "Free browser tools. No login.",
  description:
    "119 free online tools that run directly in your browser: PDF utilities, EMI & SIP calculators, student calculators, text tools, QR & barcode generators, 26 modern dev & AI tools, and country-specific tools across 9 nations.",
  year: 2026,
  defaultLocale: "en",
  supportedSeoLocales: ["en", "hi", "es", "fr", "de", "ar", "pt", "ja"] as const,
} as const;

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_CONFIG.url;
  return `${SITE_CONFIG.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const DEFAULT_OG_IMAGE = {
  url: absoluteUrl("/og-image.png"),
  width: 1200,
  height: 630,
  alt: `${SITE_CONFIG.name} — 119 free browser tools for everyday work`,
  type: "image/png",
};
