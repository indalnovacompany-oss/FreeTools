import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, ShieldCheck, Info } from "lucide-react";
import {
  COUNTRY_TOOLS,
  getCountryBySlug,
  getCountryToolByParams,
  getCountryToolHref,
  getToolsByCountry,
} from "@/config/countryTools";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { CountryToolWidget } from "@/components/tools/widgets/CountryToolWidget";
import { CountryToolSeoContent } from "@/components/seo/CountryToolSeoContent";
import { COUNTRY_IN_LANGUAGE } from "@/config/seoLocales";
import { JsonLd } from "@/components/seo/JsonLd";

interface Props {
  params: Promise<{ country: string; slug: string }>;
}

export function generateStaticParams() {
  return COUNTRY_TOOLS.map((t) => ({ country: t.country, slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, slug } = await params;
  const tool = getCountryToolByParams(country, slug);
  const cMeta = getCountryBySlug(country);
  if (!tool || !cMeta) return { title: "Tool Not Found" };

  const title = `${tool.name} (${cMeta.name}) — Free Online`;
  const canonical = absoluteUrl(getCountryToolHref(tool));
  return {
    title,
    description: tool.description,
    alternates: { canonical },
    openGraph: { title: `${title} | ${SITE_CONFIG.name}`, description: tool.description, url: canonical, images: [DEFAULT_OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description: tool.description, images: [DEFAULT_OG_IMAGE.url] },
  };
}

export default async function CountryToolPage({ params }: Props) {
  const { country, slug } = await params;
  const tool = getCountryToolByParams(country, slug);
  const cMeta = getCountryBySlug(country);
  if (!tool || !cMeta) notFound();

  const related = getToolsByCountry(cMeta.slug).filter((t) => t.id !== tool.id);
  const canonical = absoluteUrl(getCountryToolHref(tool));

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: cMeta.name, item: absoluteUrl(`/country/${cMeta.slug}`) },
      { "@type": "ListItem", position: 3, name: tool.name, item: canonical },
    ],
  };

  const webApp = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: canonical,
    description: tool.description,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    inLanguage: COUNTRY_IN_LANGUAGE[cMeta.slug],
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-9 pb-10 space-y-8">
      <JsonLd data={[breadcrumb, webApp]} />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--ink-3)] min-w-0">
        <Link href={`/country/${cMeta.slug}`} className="inline-flex items-center gap-1 hover:text-[var(--primary)] transition whitespace-nowrap shrink-0">
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          {cMeta.name}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
        <span className="text-[var(--ink)] font-medium truncate">{tool.name}</span>
      </nav>

      <header className="flex items-start gap-3.5 sm:gap-4">
        <CountryFlag code={cMeta.code} className="w-10 h-7 mt-1 shrink-0" />
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight leading-tight text-[var(--ink)]">{tool.name}</h1>
          <p className="text-xs sm:text-sm text-[var(--ink-2)] mt-1 leading-relaxed">{tool.description}</p>
        </div>
      </header>

      <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
        <CountryToolWidget tool={tool} />
        <div className="pt-3 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--ink-3)]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#607157] dark:text-[#A3B291] shrink-0" />
            Runs locally in your browser · No upload
          </span>
        </div>
      </section>

      <aside className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed">
        <Info className="w-4 h-4 text-[#8C6A1D] dark:text-[#EBD17C] shrink-0 mt-0.5" />
        <p>{tool.disclaimer}</p>
      </aside>

      <CountryToolSeoContent tool={tool} country={cMeta} />

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[var(--ink)]">More {cMeta.name} tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {related.map((item) => (
            <Link key={item.id} href={getCountryToolHref(item)} className="tool-card p-4 space-y-1 group">
              <div className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition">
                {item.name}
              </div>
              <div className="text-xs text-[var(--ink-3)]">{item.shortDesc}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
