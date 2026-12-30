import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, ArrowRight } from "lucide-react";
import { COUNTRIES, getCountryBySlug, getToolsByCountry, getCountryToolHref } from "@/config/countryTools";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { JsonLd } from "@/components/seo/JsonLd";

interface Props {
  params: Promise<{ country: string }>;
}

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  const meta = getCountryBySlug(country);
  if (!meta) return { title: "Country Not Found" };

  const title = `${meta.name} Student & Utility Tools (${meta.tagline})`;
  const canonical = absoluteUrl(`/country/${meta.slug}`);
  return {
    title,
    description: meta.description,
    alternates: { canonical },
    openGraph: { title: `${title} | ${SITE_CONFIG.name}`, description: meta.description, url: canonical, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title, description: meta.description, images: [DEFAULT_OG_IMAGE.url] },
  };
}

export default async function CountryHubPage({ params }: Props) {
  const { country } = await params;
  const meta = getCountryBySlug(country);
  if (!meta) notFound();

  const tools = getToolsByCountry(meta.slug);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Countries", item: absoluteUrl("/country") },
      { "@type": "ListItem", position: 3, name: meta.name, item: absoluteUrl(`/country/${meta.slug}`) },
    ],
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-10 space-y-8">
      <JsonLd data={breadcrumb} />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--ink-3)]">
        <Link href="/country" className="inline-flex items-center gap-1 hover:text-[var(--primary)] transition">
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          Countries
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
        <span className="text-[var(--ink)] font-medium">{meta.name}</span>
      </nav>

      <header className="flex items-start gap-3.5 sm:gap-4">
        <CountryFlag code={meta.code} className="w-11 h-7 sm:w-12 sm:h-8 mt-1 shrink-0" />
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-[var(--ink)]">
            {meta.name} Tools
          </h1>
          <p className="text-sm text-[var(--ink-2)] mt-1 leading-relaxed">{meta.description}</p>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tools.map((tool) => (
          <Link key={tool.id} href={getCountryToolHref(tool)} className="tool-card p-5 flex flex-col justify-between gap-3 group">
            <div>
              <h2 className="text-base font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition">
                {tool.name}
              </h2>
              <p className="text-sm text-[var(--ink-2)] mt-1 leading-relaxed">{tool.description}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary)]">
              Open tool <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
