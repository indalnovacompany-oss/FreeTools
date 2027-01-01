import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, ChevronDown, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  LOCALIZED_TOOLS,
  PHASE2_LANG_META,
  PHASE2_LANGS,
  Phase2Lang,
  getAllLocalizedToolParams,
  getLocalizedTool,
  getLocalizedToolHref,
  getToolHreflangAlternates,
} from "@/config/localizedTools";
import { getCategoryById, getToolByParams, getToolHref } from "@/config/tools";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { JsonLd } from "@/components/seo/JsonLd";
import { LocalizedToolRunner } from "@/components/tools/LocalizedToolRunner";

interface Props {
  params: Promise<{ lang: string; category: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLocalizedToolParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, category, slug } = await params;
  const localized = getLocalizedTool(lang, category, slug);
  const langMeta = PHASE2_LANG_META[lang as Phase2Lang];
  if (!localized || !langMeta) return { title: "Not Found", robots: { index: false } };

  const canonical = absoluteUrl(getLocalizedToolHref(lang as Phase2Lang, localized));
  const alternates = getToolHreflangAlternates(category, slug);

  return {
    title: localized.seoTitle,
    description: localized.metaDescription,
    alternates: {
      canonical,
      ...(alternates ? { languages: alternates } : {}),
    },
    openGraph: {
      title: `${localized.seoTitle} | ${SITE_CONFIG.name}`,
      description: localized.metaDescription,
      url: canonical,
      type: "website",
      locale: langMeta.ogLocale,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: localized.seoTitle,
      description: localized.metaDescription,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export default async function LocalizedToolPage({ params }: Props) {
  const { lang, category, slug } = await params;
  const localized = getLocalizedTool(lang, category, slug);
  const langMeta = PHASE2_LANG_META[lang as Phase2Lang];
  const baseTool = getToolByParams(category, slug);
  if (!localized || !langMeta || !baseTool) notFound();

  const cat = getCategoryById(localized.category);
  const canonical = absoluteUrl(getLocalizedToolHref(lang as Phase2Lang, localized));
  const related = LOCALIZED_TOOLS[lang as Phase2Lang].filter((t) => t.toolId !== localized.toolId);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: langMeta.homeLabel, item: absoluteUrl(`/${lang}`) },
      { "@type": "ListItem", position: 2, name: localized.name, item: canonical },
    ],
  };

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: localized.name,
    url: canonical,
    description: localized.metaDescription,
    applicationCategory: baseTool.applicationCategory,
    operatingSystem: "Any",
    inLanguage: langMeta.hreflang,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
  };

  return (
    <div lang={langMeta.hreflang} className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8 pb-10 space-y-6 sm:space-y-8">
      <JsonLd data={[breadcrumbJsonLd, webAppJsonLd]} />

      {/* Breadcrumb stays strictly inside same language prefix (Rule #5) */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--ink-3)] min-w-0 no-print">
        <Link href={`/${lang}`} className="inline-flex items-center gap-1 hover:text-[var(--primary)] transition whitespace-nowrap shrink-0">
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          {langMeta.homeLabel}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
        <span className="text-[var(--ink)] font-medium truncate">{localized.name}</span>
      </nav>

      {/* Aligned Tool Header */}
      <header className="flex items-start gap-3.5 sm:gap-4 no-print">
        <span
          className={`w-11 h-11 sm:w-12 sm:h-12 mt-0.5 rounded-2xl inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
        >
          <ToolIcon name={baseTool.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight leading-tight text-[var(--ink)]">
            {localized.h1}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--ink-2)] mt-1 leading-relaxed">
            {localized.shortDesc}
          </p>
        </div>
      </header>

      {/* Interactive Browser Tool */}
      <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6 space-y-4">
        <LocalizedToolRunner toolId={baseTool.id} />
        <div className="pt-3 border-t border-[var(--line)] flex items-center gap-2 text-xs text-[var(--ink-3)] no-print">
          <ShieldCheck className="w-4 h-4 text-[#607157] dark:text-[#A3B291] shrink-0" />
          <span>{langMeta.privacyLine}</span>
        </div>
      </section>

      {/* Server-rendered Translated Guide + Solved Example + Limits + FAQs */}
      <article className="space-y-6 no-print">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-2.5">
            <h2 className="text-base font-semibold text-[var(--ink)]">{langMeta.aboutHeading}</h2>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed">{localized.about}</p>
          </section>

          <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-3">
            <h2 className="text-base font-semibold text-[var(--ink)]">{langMeta.howHeading}</h2>
            <ol className="space-y-2 text-sm text-[var(--ink-2)] list-decimal list-inside leading-relaxed">
              {localized.howToUse.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-5 sm:p-6 space-y-2">
            <h2 className="text-base font-semibold text-[var(--ink)]">{langMeta.exampleHeading}</h2>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed">{localized.example}</p>
          </section>

          <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-2.5">
            <h2 className="text-base font-semibold text-[var(--ink)] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#607157] dark:text-[#A3B291]" />
              {langMeta.limitsHeading}
            </h2>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed">{localized.privacyNote}</p>
            <ul className="space-y-1.5 text-xs text-[var(--ink-3)] leading-relaxed">
              {localized.limits.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#607157] dark:text-[#A3B291] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* FAQs */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[var(--ink)]">{langMeta.faqHeading}</h2>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] divide-y divide-[var(--line)] overflow-hidden">
            {localized.faqs.map((faq) => (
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

        {/* Related tools strictly in the same language (Rule #5) */}
        <section className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[var(--ink)]">{langMeta.relatedHeading}</h2>
            <Link href={`/${lang}`} className="text-xs font-medium text-[var(--primary)] hover:underline inline-flex items-center gap-1">
              {langMeta.backToHub}
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {related.map((item) => {
              const rCat = getCategoryById(item.category);
              const rBase = getToolByParams(item.category, item.slug);
              return (
                <Link
                  key={item.toolId}
                  href={getLocalizedToolHref(lang as Phase2Lang, item)}
                  className="tool-card p-3.5 flex items-start gap-2.5 min-w-0"
                >
                  <span
                    className={`w-8 h-8 mt-0.5 rounded-lg inline-flex items-center justify-center shrink-0 border ${rCat.accentBgClass} ${rCat.accentTextClass} ${rCat.accentBorderClass}`}
                  >
                    <ToolIcon name={rBase?.icon || "Wrench"} className="w-4 h-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[var(--ink)] leading-snug min-w-0 break-words">
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Reciprocal language switcher links to real translated versions only */}
        <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-2 text-xs">
          <Link
            href={getToolHref(baseTool)}
            className="px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--primary)] transition"
          >
            English (IN)
          </Link>
          {PHASE2_LANGS.map((l) => {
            const m = PHASE2_LANG_META[l];
            return (
              <Link
                key={l}
                href={getLocalizedToolHref(l, localized)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition ${
                  l === lang
                    ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)] font-semibold"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--primary)]"
                }`}
              >
                <CountryFlag code={m.countryCode} className="w-4 h-2.5" />
                <span>{m.nativeName}</span>
              </Link>
            );
          })}
        </div>
      </article>
    </div>
  );
}
