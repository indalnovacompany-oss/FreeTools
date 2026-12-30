"use client";

import Link from "next/link";
import { CATEGORIES, getCategoryHref } from "@/config/tools";
import { SITE_CONFIG } from "@/config/site";
import { useApp } from "@/components/providers/AppProvider";
import { BrandLogo } from "./BrandLogo";
import { LocaleSelector } from "./LocaleSelector";

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)] mt-14 no-print">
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
            <li><Link href="/hi" className="hover:text-[var(--primary)] transition">हिन्दी (Hindi)</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm">
          <div className="font-semibold text-[var(--ink)]">{t.footerLegal}</div>
          <ul className="space-y-1.5 text-[var(--ink-3)]">
            <li><Link href="/privacy-policy" className="hover:text-[var(--primary)] transition">{t.footerPrivacy}</Link></li>
            <li><Link href="/terms" className="hover:text-[var(--primary)] transition">{t.footerTerms}</Link></li>
            <li><Link href="/disclaimer" className="hover:text-[var(--primary)] transition">{t.footerDisclaimer}</Link></li>
            <li>
              <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="hover:text-[var(--primary)] transition">
                {SITE_CONFIG.supportEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--line)] px-4 py-4 text-center text-xs text-[var(--ink-3)]">
        © {SITE_CONFIG.year} {SITE_CONFIG.name}. {t.footerRights}
      </div>
    </footer>
  );
}
