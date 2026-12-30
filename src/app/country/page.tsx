import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COUNTRIES, getToolsByCountry } from "@/config/countryTools";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { JsonLd } from "@/components/seo/JsonLd";

const TITLE = "Country-Specific Student & Utility Tools (9 Countries)";
const DESC = `Explore 45 free region-specific calculators and eligibility checkers for the United States, Germany, Spain, Turkey, Canada, Australia, Brazil, Japan, and South Korea.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: absoluteUrl("/country") },
  openGraph: { title: `${TITLE} | ${SITE_CONFIG.name}`, description: DESC, url: absoluteUrl("/country"), images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [DEFAULT_OG_IMAGE.url] },
};

export default function CountryDirectoryPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Countries", item: absoluteUrl("/country") },
    ],
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10 space-y-8">
      <JsonLd data={breadcrumb} />

      <header className="space-y-2 max-w-2xl">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--primary)]">
          9 Countries · 45 Local Tools
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
          Country-Specific Tools
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-2)] leading-relaxed">{DESC}</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {COUNTRIES.map((c) => {
          const count = getToolsByCountry(c.slug).length;
          return (
            <Link key={c.slug} href={`/country/${c.slug}`} className="tool-card p-5 flex flex-col justify-between gap-4 group">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <CountryFlag code={c.code} className="w-8 h-5 mt-1 shrink-0" />
                  <div className="min-w-0">
                    <h2 className="text-base font-bold text-[var(--ink)] group-hover:text-[var(--primary)] transition leading-snug">
                      {c.name}
                    </h2>
                    <div className="text-[11px] font-mono text-[var(--ink-3)]">
                      {count} tools · {c.currency}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--ink-3)] transition-transform group-hover:translate-x-0.5" />
              </div>
              <p className="text-xs text-[var(--ink-2)] leading-relaxed">{c.tagline}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
