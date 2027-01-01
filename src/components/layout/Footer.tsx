"use client";

import Link from "next/link";
import { CATEGORIES, getCategoryHref } from "@/config/tools";
import { SITE_CONFIG } from "@/config/site";
import { SEO_LANGUAGES } from "@/config/seoLocales";
import { useApp } from "@/components/providers/AppProvider";
import { BrandLogo } from "./BrandLogo";
import { LocaleSelector } from "./LocaleSelector";

export function Footer() {
  const { t } = useApp();

  return (
    <footer data-nosnippet className="border-t border-[var(--line)] bg-[var(--surface)] mt-14 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4 space-y-3">
          <BrandLogo />
          <p className="text-sm text-[var(--ink-3)] max-w-xs">{t.footerTagline}</p>
          <LocaleSelector align="start" />
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm">
          <div className="font-semibold text-[var(--ink)]">{t.footerCategories}</div>
          <ul className="space-y-1.5 text-[var(--ink-3)]">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <Link href={getCategoryHref(cat.id)} className="hover:text-[var(--primary)] transition">
                  {t.catNames[cat.id]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 space-y-2.5 text-sm">
          <div className="font-semibold text-[var(--ink)]">{t.footerExplore}</div>
          <ul className="space-y-1.5 text-[var(--ink-3)]">
            <li><Link href="/country" className="hover:text-[var(--primary)] transition">Country Tools</Link></li>
            <li><Link href="/blog" className="hover:text-[var(--primary)] transition">{t.footerBlogGuides}</Link></li>
            <li><Link href="/about" className="hover:text-[var(--primary)] transition">{t.footerAboutUs}</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--primary)] transition">{t.footerContactUs}</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm">
          <div className="font-semibold text-[var(--ink)]">{t.footerLegal}</div>
          <ul className="space-y-1.5 text-[var(--ink-3)]">
            <li><Link href="/privacy-policy" className="hover:text-[var(--primary)] transition">{t.footerPrivacy}</Link></li>
            <li><Link href="/terms" className="hover:text-[var(--primary)] transition">{t.footerTerms}</Link></li>
            <li><Link href="/disclaimer" className="hover:text-[var(--primary)] transition">{t.footerDisclaimer}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--line)] px-4 sm:px-6 py-4 space-y-3 text-center">
        <nav aria-label="Languages" className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-xs text-[var(--ink-3)]">
          <Link href="/" className="hover:text-[var(--primary)] transition">English</Link>
          {SEO_LANGUAGES.map((item) => (
            <span key={item.lang} className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="opacity-40">·</span>
              <Link href={`/${item.lang}`} className="hover:text-[var(--primary)] transition">
                {item.nativeLabel}
              </Link>
            </span>
          ))}
        </nav>
        <div className="text-xs text-[var(--ink-3)]">
          © {SITE_CONFIG.year} {SITE_CONFIG.name}. {t.footerRights}
        </div>
      </div>
    </footer>
  );
}
