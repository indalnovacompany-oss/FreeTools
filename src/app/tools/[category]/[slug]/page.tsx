import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  TOOLS,
  getCategoryById,
  getCategoryHref,
  getToolByParams,
  getToolHref,
} from "@/config/tools";
import { absoluteUrl, SITE_CONFIG } from "@/config/site";
import { getToolHreflangAlternates } from "@/config/localizedTools";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";
import { ToolSeoContent } from "@/components/seo/ToolSeoContent";
import { JsonLd } from "@/components/seo/JsonLd";

interface PageProps {
  params: Promise<{ category: string; slug: string }>;
}

export function generateStaticParams() {
  return TOOLS.map((tool) => ({
    category: tool.category,
    slug: tool.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const tool = getToolByParams(category, slug);
  if (!tool) return { title: "Tool Not Found", robots: { index: false, follow: true } };

  const isLive = tool.status === "live";
  const canonical = absoluteUrl(getToolHref(tool));
  const hreflangs = getToolHreflangAlternates(tool.category, tool.slug);
  const toolOgImage = {
    url: absoluteUrl(`${getToolHref(tool)}/opengraph-image`),
    width: 1200,
    height: 630,
    alt: `${tool.name} — ${SITE_CONFIG.name}`,
    type: "image/png",
  };

  return {
    title: tool.seoTitle,
    description: tool.metaDescription,
    keywords: tool.seoKeywords,
    alternates: {
      canonical,
      ...(hreflangs ? { languages: hreflangs } : {}),
    },
    robots: isLive ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title: `${tool.seoTitle} | ${SITE_CONFIG.name}`,
      description: tool.metaDescription,
      url: canonical,
      type: "website",
      images: [toolOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${tool.seoTitle} | ${SITE_CONFIG.name}`,
      description: tool.metaDescription,
      images: [toolOgImage.url],
    },
  };
}

export default async function DynamicToolPage({ params }: PageProps) {
  const { category, slug } = await params;
  const tool = getToolByParams(category, slug);
  if (!tool) notFound();

  const cat = getCategoryById(tool.category);
  const canonical = absoluteUrl(getToolHref(tool));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: cat.name, item: absoluteUrl(getCategoryHref(cat.id)) },
      { "@type": "ListItem", position: 3, name: tool.name, item: canonical },
    ],
  };

  const webAppJsonLd =
    tool.status === "live"
      ? {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: tool.name,
          url: canonical,
          description: tool.metaDescription,
          applicationCategory: tool.applicationCategory,
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          inLanguage: ["en", "hi", "es", "fr", "de", "ar", "pt", "ja"],
          isAccessibleForFree: true,
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
          publisher: {
            "@type": "Organization",
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.url,
          },
        }
      : null;

  return (
    <>
      <JsonLd data={webAppJsonLd ? [breadcrumbJsonLd, webAppJsonLd] : breadcrumbJsonLd} />
      <ToolWorkspace tool={tool} />
      <ToolSeoContent tool={tool} />
    </>
  );
}
