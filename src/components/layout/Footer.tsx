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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row sm:items-start justify-between gap-8">
        <div className="space-y-3 max-w-xs">
          <BrandLogo />
          <p className="text-sm text-[var(--ink-3)]">{t.footerTagline}</p>
          <LocaleSelector align="start" />
        </div>

        <div className="flex flex-wrap gap-10 sm:gap-14 text-sm">
          <div className="space-y-2.5">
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

          <div className="space-y-2.5">
            <div className="font-semibold text-[var(--ink)]">{t.footerPlatform}</div>
            <ul className="space-y-1.5 text-[var(--ink-3)]">
              <li>
                <Link href="/#popular" className="hover:text-[var(--primary)] transition">
                  {t.popularTitle}
                </Link>
              </li>
              <li>
                <Link href="/hi" className="hover:text-[var(--primary)] transition">
                  हिन्दी (Hindi)
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[var(--primary)] transition">
                  {t.navFaq}
                </Link>
              </li>
              <li>Privacy</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--line)] px-4 py-4 text-center text-xs text-[var(--ink-3)]">
        © {SITE_CONFIG.year} {SITE_CONFIG.name}
      </div>
    </footer>
  );
}
