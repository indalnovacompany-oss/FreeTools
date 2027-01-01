import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronDown, ShieldCheck } from "lucide-react";
import { CATEGORIES, TOOLS, getToolHref, getCategoryHref } from "@/config/tools";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import {
  SEO_LANGUAGES,
  getSeoLangMeta,
  getHubLanguageAlternates,
} from "@/config/seoLocales";
import { getLocalizedToolName } from "@/config/toolTranslations";
import { hasLocalizedVersion } from "@/config/localizedTools";
import { getCountryBySlug } from "@/config/countryTools";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { JsonLd } from "@/components/seo/JsonLd";

interface LangPageProps {
  params: Promise<{ lang: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return SEO_LANGUAGES.map((item) => ({ lang: item.lang }));
}

export async function generateMetadata({ params }: LangPageProps): Promise<Metadata> {
  const { lang } = await params;
  const meta = getSeoLangMeta(lang);
  if (!meta) return { title: "Not Found", robots: { index: false } };

  const canonical = absoluteUrl(`/${meta.lang}`);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: getHubLanguageAlternates(),
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      type: "website",
      locale: meta.ogLocale,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export default async function LocalizedHubPage({ params }: LangPageProps) {
  const { lang } = await params;
  const meta = getSeoLangMeta(lang);
  if (!meta) notFound();

  const canonical = absoluteUrl(`/${meta.lang}`);
  const countryMeta = meta.countryCta ? getCountryBySlug(meta.countryCta.slug) : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: meta.nativeLabel, item: canonical },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: meta.h1,
    description: meta.description,
    url: canonical,
    inLanguage: meta.hreflang,
    isPartOf: { "@type": "WebSite", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: TOOLS.length,
      itemListElement: TOOLS.map((tool, index) => {
        const href = hasLocalizedVersion(meta.lang, tool.category, tool.slug)
          ? `/${meta.lang}/tools/${tool.category}/${tool.slug}`
          : getToolHref(tool);
        return {
          "@type": "ListItem",
          position: index + 1,
          name: getLocalizedToolName(tool, meta.localeCode),
          url: absoluteUrl(href),
        };
      }),
    },
  };

  return (
    <div
      lang={meta.hreflang}
      dir={meta.dir}
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14 pb-10 space-y-10"
    >
      <JsonLd data={[breadcrumbJsonLd, collectionJsonLd]} />

      {/* Hero */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-xs font-medium text-[var(--ink-2)]">
          <CountryFlag code={meta.countryCode} className="w-4 h-3" />
          <span>{meta.nativeLabel}</span>
          <span className="text-[var(--ink-3)]">·</span>
          <ShieldCheck className="w-3.5 h-3.5 text-[#607157] dark:text-[#A3B291]" />
          <span>122 Tools</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-[var(--ink)]">
          {meta.h1}
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-2)] leading-relaxed">
          {meta.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--primary)] hover:underline"
          >
            <span>{meta.switchEnglishLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </section>

      {/* Country-Specific Tools Highlight (when applicable) */}
      {meta.countryCta && countryMeta && (
        <section>
          <Link
            href={`/country/${countryMeta.slug}`}
            className="tool-card p-5 sm:p-6 flex items-center justify-between gap-4 group"
          >
            <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
              <CountryFlag code={countryMeta.code} className="w-10 h-7 mt-0.5 sm:mt-0 shrink-0" />
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition leading-snug">
                  {meta.countryCta.label}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--ink-2)] mt-0.5 leading-relaxed">
                  {meta.countryCta.desc}
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[var(--primary)] shrink-0 rtl:rotate-180" />
          </Link>
        </section>
      )}

      {/* Category Quick Jump */}
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-semibold text-[var(--ink)]">
          {meta.categoriesLabel}
        </h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={getCategoryHref(cat.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-medium text-[var(--ink-2)] hover:border-[var(--primary)] transition"
            >
              <span className={`w-1.5 h-1.5 rounded-full ${cat.dotClass}`} />
              <span>{meta.catNames[cat.id]}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* All 47 Core Tools Grouped by Category with Native Names */}
      <section className="space-y-8">
        <h2 className="text-lg sm:text-xl font-bold text-[var(--ink)]">
          {meta.allToolsLabel}
        </h2>
        {CATEGORIES.map((cat) => {
          const catTools = TOOLS.filter((t) => t.category === cat.id);
          return (
            <div key={cat.id} className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-[var(--ink)]">
                  {meta.catNames[cat.id]}
                </h3>
                <Link
                  href={getCategoryHref(cat.id)}
                  className="text-xs font-medium text-[var(--primary)] hover:underline inline-flex items-center gap-1"
                >
                  <span>{catTools.length}</span>
                  <ArrowRight className="w-3 h-3 rtl:rotate-180" />
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                {catTools.map((tool) => {
                  const isLocalized = hasLocalizedVersion(meta.lang, tool.category, tool.slug);
                  const href = isLocalized
                    ? `/${meta.lang}/tools/${tool.category}/${tool.slug}`
                    : getToolHref(tool);
                  return (
                  <Link
                    key={tool.id}
                    href={href}
                    className="tool-card p-3.5 sm:p-4 flex flex-col items-start gap-2.5 group"
                  >
                    <span
                      className={`w-9 h-9 rounded-xl inline-flex items-center justify-center border transition-transform group-hover:scale-105 ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
                    >
                      <ToolIcon name={tool.icon} className="w-[18px] h-[18px]" />
                    </span>
                    <div className="min-w-0 w-full">
                      <div className="text-[13px] sm:text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition leading-snug">
                        {getLocalizedToolName(tool, meta.localeCode)}
                      </div>
                      <div className="hidden sm:block text-xs text-[var(--ink-3)] mt-0.5 truncate">
                        {isLocalized ? meta.nativeLabel : tool.name}
                      </div>
                    </div>
                  </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* Native Language FAQs */}
      <section className="max-w-2xl mx-auto space-y-3">
        <h2 className="text-base sm:text-lg font-semibold text-center text-[var(--ink)]">
          {meta.faqLabel}
        </h2>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] divide-y divide-[var(--line)] overflow-hidden">
          {meta.faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="list-none flex items-center justify-between gap-4 px-5 py-3.5 cursor-pointer hover:bg-[var(--bg-subtle)] transition">
                <span className="text-sm font-medium text-[var(--ink)]">{faq.q}</span>
                <ChevronDown className="w-4 h-4 text-[var(--ink-3)] shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-4 text-sm text-[var(--ink-2)] leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* Cross-links to all language hubs */}
      <section className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-center gap-2">
        <Link
          href="/"
          className="px-3.5 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-xs font-medium text-[var(--ink-2)] hover:border-[var(--primary)] transition"
        >
          English
        </Link>
        {SEO_LANGUAGES.map((item) => (
          <Link
            key={item.lang}
            href={`/${item.lang}`}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-medium transition ${
              item.lang === meta.lang
                ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]"
                : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--primary)]"
            }`}
          >
            <CountryFlag code={item.countryCode} className="w-4 h-2.5" />
            <span>{item.nativeLabel}</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
