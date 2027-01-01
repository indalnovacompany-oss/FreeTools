"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Search, Sun, Moon, Menu, X } from "lucide-react";
import { CATEGORIES, getCategoryHref } from "@/config/tools";
import { useApp } from "@/components/providers/AppProvider";
import { BrandLogo } from "./BrandLogo";
import { LocaleSelector } from "./LocaleSelector";
import { ToolIcon } from "@/components/ui/ToolIcon";

export function Header() {
  const { t, theme, toggleTheme, setCommandOpen } = useApp();
  const [catOpen, setCatOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setCatOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--line)] no-print"
      style={{ backgroundColor: "var(--header-bg)", backdropFilter: "blur(12px)" }}
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-6 min-w-0 flex-1">
          <BrandLogo />

          <nav data-nosnippet className="hidden md:flex items-center gap-0.5 lg:gap-1" aria-label="Main navigation">
            <Link
              href="/#all-tools"
              className="px-2.5 lg:px-3 py-1.5 rounded-lg text-sm font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition"
            >
              {t.navTools}
            </Link>

            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setCatOpen((o) => !o)}
                className="inline-flex items-center gap-1 px-2.5 lg:px-3 py-1.5 rounded-lg text-sm font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition cursor-pointer"
                aria-expanded={catOpen}
              >
                {t.navCategories}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${catOpen ? "rotate-180" : ""}`} />
              </button>

              {catOpen && (
                <div className="absolute start-0 mt-2 w-72 rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-xl p-1.5 space-y-0.5 z-50 animate-fade-up">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={getCategoryHref(cat.id)}
                      onClick={() => setCatOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-muted)] transition"
                    >
                      <span
                        className={`w-8 h-8 mt-0.5 rounded-lg inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
                      >
                        <ToolIcon name={cat.icon} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[var(--ink)]">{t.catNames[cat.id]}</div>
                        <div className="text-xs text-[var(--ink-3)] truncate">{cat.description}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/country"
              className="px-2.5 lg:px-3 py-1.5 rounded-lg text-sm font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition"
            >
              Countries
            </Link>
            <Link
              href="/blog"
              className="px-2.5 lg:px-3 py-1.5 rounded-lg text-sm font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition"
            >
              {t.navBlog}
            </Link>
            <Link
              href="/about"
              className="px-2.5 lg:px-3 py-1.5 rounded-lg text-sm font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition"
            >
              {t.navAbout}
            </Link>
            <Link
              href="/contact"
              className="px-2.5 lg:px-3 py-1.5 rounded-lg text-sm font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition"
            >
              {t.navContact}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[var(--line)] bg-[var(--surface)] inline-flex items-center justify-center text-[var(--ink-2)] hover:border-[var(--line-strong)] transition cursor-pointer"
            aria-label="Search tools"
          >
            <Search className="w-4 h-4" />
          </button>

          <LocaleSelector align="end" inHeader />

          <button
            type="button"
            onClick={toggleTheme}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[var(--line)] bg-[var(--surface)] inline-flex items-center justify-center text-[var(--ink-2)] hover:border-[var(--line-strong)] transition cursor-pointer"
            aria-label="Toggle dark mode"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden w-8 h-8 rounded-lg border border-[var(--line)] bg-[var(--surface)] inline-flex items-center justify-center text-[var(--ink-2)] cursor-pointer"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--line)] bg-[var(--surface)] px-4 py-3 space-y-1 animate-fade-up">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={getCategoryHref(cat.id)}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-2.5 py-2.5 rounded-xl hover:bg-[var(--surface-muted)] transition"
            >
              <span
                className={`w-8 h-8 rounded-lg inline-flex items-center justify-center border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
              >
                <ToolIcon name={cat.icon} className="w-4 h-4" />
              </span>
              <span className="text-sm font-medium text-[var(--ink)]">{t.catNames[cat.id]}</span>
            </Link>
          ))}

          <div className="pt-2 mt-2 border-t border-[var(--line)] grid grid-cols-4 gap-1.5 text-center text-xs font-medium">
            <Link href="/country" onClick={() => setMobileOpen(false)} className="py-2 rounded-lg bg-[var(--bg-subtle)] text-[var(--ink)]">
              Countries
            </Link>
            <Link href="/blog" onClick={() => setMobileOpen(false)} className="py-2 rounded-lg bg-[var(--bg-subtle)] text-[var(--ink)]">
              {t.navBlog}
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className="py-2 rounded-lg bg-[var(--bg-subtle)] text-[var(--ink)]">
              {t.navAbout}
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="py-2 rounded-lg bg-[var(--bg-subtle)] text-[var(--ink)]">
              {t.navContact}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
