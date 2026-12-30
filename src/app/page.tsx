import type { Metadata } from "next";
import { HomeClient } from "@/components/home/HomeClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Free Online Tools for Everyday Work`,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: absoluteUrl("/"),
    languages: {
      en: absoluteUrl("/"),
      hi: absoluteUrl("/hi"),
      "x-default": absoluteUrl("/"),
    },
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — Free Online Tools for Everyday Work`,
    description: SITE_CONFIG.description,
    url: absoluteUrl("/"),
    type: "website",
    locale: "en_IN",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Free Online Tools for Everyday Work`,
    description: SITE_CONFIG.description,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  description: SITE_CONFIG.description,
  inLanguage: ["en", "hi"],
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  logo: absoluteUrl("/og-image.png"),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[websiteJsonLd, organizationJsonLd]} />
      <HomeClient />
    </>
  );
}
