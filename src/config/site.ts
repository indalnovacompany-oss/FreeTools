const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ilovefreetool.com";
const normalizedUrl = rawUrl.replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "iLove Free Tool",
  shortName: "iLove Free Tool",
  domain: normalizedUrl.replace(/^https?:\/\//, ""),
  url: normalizedUrl,
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@ilovefreetool.com",
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "",
  tagline: "Free browser tools. No login.",
  description:
    "45 free online tools that run directly in your browser: PDF utilities, EMI & SIP calculators, student calculators, text tools, QR & barcode generators, and developer helpers.",
  year: 2026,
  defaultLocale: "en",
  supportedSeoLocales: ["en", "hi"] as const,
} as const;

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_CONFIG.url;
  return `${SITE_CONFIG.url}${path.startsWith("/") ? path : `/${path}`}`;
}
