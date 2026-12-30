"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ChevronDown, ArrowRight } from "lucide-react";
import {
  CATEGORIES,
  TOOLS,
  CategoryId,
  getCategoryById,
  getCategoryHref,
  getLiveToolsByCategory,
  getToolById,
  getToolHref,
} from "@/config/tools";
import { useApp } from "@/components/providers/AppProvider";
import { COUNTRIES, getCountryBySlug, getCountryToolHref } from "@/config/countryTools";
import { getUnifiedSearchResults } from "@/config/search";
import { getLocalizedToolName } from "@/config/toolTranslations";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { ToolIcon } from "@/components/ui/ToolIcon";

export function HomeClient() {
  const { t, localeCode, recentToolIds } = useApp();
  const router = useRouter();
  const [activeCat, setActiveCat] = useState<"all" | CategoryId>("all");
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const q = query.trim();
  const searchResults = getUnifiedSearchResults(q, localeCode, t.catNames);
  const {
    matchedCategories,
    matchedCountries,
    coreTools,
    countryTools,
    quickTools,
    topActionHref,
  } = searchResults;

  // When searching, always search across all 92 tools regardless of active tab.
  const visibleCoreTools = q
    ? coreTools
    : TOOLS.filter((tool) => activeCat === "all" || tool.category === activeCat);
  const visibleCountryTools = q ? countryTools : [];
  const totalVisible = visibleCoreTools.length + visibleCountryTools.length;
  const hasShortcuts =
    matchedCategories.length > 0 || matchedCountries.length > 0 || quickTools.length > 0;

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter" || !q) return;
    e.preventDefault();
    if (topActionHref) {
      router.push(topActionHref);
      return;
    }
    document.getElementById("all-tools")?.scrollIntoView({ behavior: "smooth" });
  };

  const popularTools = TOOLS.filter((tool) => tool.popular).slice(0, 4);
  const recentTools = recentToolIds
    .map((id) => getToolById(id))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool))
    .slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14 pb-4 space-y-10 sm:space-y-14">
      {/* ── HERO: Clean, Airy & Short ────────────────────────────────────── */}
      <section className="text-center max-w-2xl mx-auto space-y-4 sm:space-y-5">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.12] text-[var(--ink)]">
          {t.heroTitle}
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-2)]">
          {t.heroSubtitle}
        </p>

        {/* Big Friendly Search */}
        <div className="pt-1 max-w-xl mx-auto space-y-2.5">
          <div className="flex items-center gap-2.5 p-1.5 ps-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition focus-within:border-[var(--primary)] focus-within:ring-4 focus-within:ring-[#A3B291]/25">
            <Search className="w-4 h-4 text-[var(--ink-3)] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder={t.searchPlaceholder}
              className="flex-1 min-w-0 bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--ink-3)] py-2"
              aria-label={t.searchPlaceholder}
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-xs font-medium text-[var(--ink-3)] hover:text-[var(--ink)] px-2.5 cursor-pointer"
              >
                {t.clearBtn}
              </button>
            ) : (
              <a
                href="#all-tools"
                className="btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-medium shrink-0"
              >
                {t.exploreBtn}
              </a>
            )}
          </div>

          {/* Smart Shortcuts for All Categories, Countries & Tools */}
          {hasShortcuts && (
            <div className="flex flex-wrap items-center justify-center gap-2 animate-fade-up">
              {matchedCategories.map((cat) => {
                const count = getLiveToolsByCategory(cat.id).length;
                return (
                  <Link
                    key={`cat-${cat.id}`}
                    href={getCategoryHref(cat.id)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--primary)] hover:bg-[var(--bg-subtle)] text-xs sm:text-sm font-medium text-[var(--ink)] shadow-sm transition group"
                  >
                    <span
                      className={`w-6 h-6 rounded-lg inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
                    >
                      <ToolIcon name={cat.icon} className="w-3.5 h-3.5" />
                    </span>
                    <span>
                      Open all <strong className="font-semibold">{t.catNames[cat.id]}</strong>{" "}
                      <span className="text-[var(--ink-3)] font-normal">({count})</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--primary)] transition-transform group-hover:translate-x-0.5" />
                  </Link>
                );
              })}

              {matchedCountries.map((c) => (
                <Link
                  key={`country-${c.slug}`}
                  href={`/country/${c.slug}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--primary)] hover:bg-[var(--bg-subtle)] text-xs sm:text-sm font-medium text-[var(--ink)] shadow-sm transition group"
                >
                  <CountryFlag code={c.code} className="w-5 h-3.5" />
                  <span>
                    Open <strong className="font-semibold">{c.name}</strong> tools
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--primary)] transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}

              {quickTools.map((qt) => {
                const cat = qt.category ? getCategoryById(qt.category) : null;
                return (
                  <Link
                    key={qt.id}
                    href={qt.href}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--primary)] hover:bg-[var(--bg-subtle)] text-xs sm:text-sm font-medium text-[var(--ink)] shadow-sm transition group"
                  >
                    {qt.kind === "core" && cat && qt.icon ? (
                      <span
                        className={`w-6 h-6 rounded-lg inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
                      >
                        <ToolIcon name={qt.icon} className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <CountryFlag code={qt.countryCode || "US"} className="w-5 h-3.5" />
                    )}
                    <span className="truncate max-w-[200px] sm:max-w-none">{qt.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--primary)] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── CATEGORY TABS + COMPACT, FRIENDLY TOOL GRID ──────────────────── */}
      <section id="all-tools" className="scroll-mt-20 space-y-4 sm:space-y-5">
        <div className="flex items-center justify-start gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          <button
            type="button"
            onClick={() => {
              setActiveCat("all");
              if (q) setQuery("");
            }}
            className={`px-3.5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
              q || activeCat === "all"
                ? "bg-[var(--ink)] text-[var(--surface)]"
                : "bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-2)] hover:border-[var(--line-strong)]"
            }`}
          >
            {q ? `${t.allTools} (${totalVisible})` : t.allTools}
          </button>

          {CATEGORIES.map((cat) => {
            const active = !q && activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCat(cat.id);
                  if (q) setQuery("");
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                  active
                    ? "bg-[var(--ink)] text-[var(--surface)]"
                    : "bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-2)] hover:border-[var(--line-strong)]"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${active ? "bg-current opacity-80" : cat.dotClass}`} />
                {t.catNames[cat.id]}
              </button>
            );
          })}
        </div>

        {/* Mobile: clean 2-column compact tiles. Desktop: airy 4-column cards */}
        {totalVisible > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
            {visibleCoreTools.map((tool) => {
              const cat = getCategoryById(tool.category);
              return (
                <Link
                  key={tool.id}
                  href={getToolHref(tool)}
                  className="tool-card p-3.5 sm:p-5 flex flex-col items-start gap-2.5 sm:gap-3.5 group"
                >
                  <span
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl inline-flex items-center justify-center border transition-transform duration-200 group-hover:scale-105 ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
                  >
                    <ToolIcon name={tool.icon} className="w-[18px] h-[18px]" />
                  </span>
                  <div className="min-w-0 w-full">
                    <h3 className="text-[13px] sm:text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition leading-snug">
                      {getLocalizedToolName(tool, localeCode)}
                    </h3>
                    <p className="hidden sm:block text-xs text-[var(--ink-3)] mt-1 truncate">
                      {tool.shortDesc}
                    </p>
                  </div>
                </Link>
              );
            })}

            {visibleCountryTools.map((ct) => {
              const c = getCountryBySlug(ct.country);
              return (
                <Link
                  key={ct.id}
                  href={getCountryToolHref(ct)}
                  className="tool-card p-3.5 sm:p-5 flex flex-col items-start gap-2.5 sm:gap-3.5 group"
                >
                  <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl inline-flex items-center justify-center border border-[var(--line)] bg-[var(--bg-subtle)] transition-transform duration-200 group-hover:scale-105">
                    <CountryFlag code={c?.code || "US"} className="w-5 h-3.5" />
                  </span>
                  <div className="min-w-0 w-full">
                    <h3 className="text-[13px] sm:text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition leading-snug">
                      {ct.name}
                    </h3>
                    <p className="hidden sm:block text-xs text-[var(--ink-3)] mt-1 truncate">
                      {c?.name} · {ct.shortDesc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] py-12 text-center space-y-2">
            <p className="text-sm text-[var(--ink-2)]">{t.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCat("all");
              }}
              className="text-xs font-semibold text-[var(--primary)] hover:underline cursor-pointer"
            >
              {t.showAllBtn}
            </button>
          </div>
        )}
      </section>

      {/* ── POPULAR + RECENT (Light Compact Rows) ────────────────────────── */}
      {!q && activeCat === "all" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          <section id="popular" className="lg:col-span-7 space-y-3 scroll-mt-20">
            <h2 className="text-base sm:text-lg font-semibold text-[var(--ink)]">{t.popularTitle}</h2>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {popularTools.map((tool) => {
                const cat = getCategoryById(tool.category);
                return (
                  <Link
                    key={tool.id}
                    href={getToolHref(tool)}
                    className="tool-card p-3 sm:p-4 flex flex-col items-start sm:flex-row sm:items-center gap-2 sm:gap-3"
                  >
                    <span
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
                    >
                      <ToolIcon name={tool.icon} className="w-4 h-4" />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[var(--ink)] leading-snug">
                      {getLocalizedToolName(tool, localeCode)}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="lg:col-span-5 space-y-3">
            <h2 className="text-base sm:text-lg font-semibold text-[var(--ink)]">{t.recentTitle}</h2>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] divide-y divide-[var(--line)] overflow-hidden">
              {recentTools.map((tool) => {
                const cat = getCategoryById(tool.category);
                return (
                  <Link
                    key={tool.id}
                    href={getToolHref(tool)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg-subtle)] transition"
                  >
                    <span
                      className={`w-7 h-7 rounded-lg inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
                    >
                      <ToolIcon name={tool.icon} className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm font-medium text-[var(--ink)] truncate">{getLocalizedToolName(tool, localeCode)}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ── COUNTRY-SPECIFIC TOOLS (9 COUNTRIES) ─────────────────────────── */}
      {!q && activeCat === "all" && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-semibold text-[var(--ink)]">Country tools</h2>
            <Link href="/country" className="text-xs font-medium text-[var(--primary)] hover:underline">
              {t.viewAll}
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {COUNTRIES.map((c) => (
              <Link
                key={c.slug}
                href={`/country/${c.slug}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--primary)] text-xs sm:text-sm font-medium text-[var(--ink)] transition"
              >
                <CountryFlag code={c.code} className="w-5 h-3.5" />
                <span>{c.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── SIMPLE FAQ ───────────────────────────────────────────────────── */}
      <section id="faq" className="max-w-2xl mx-auto space-y-3 sm:space-y-4 scroll-mt-20">
        <h2 className="text-base sm:text-lg font-semibold text-center text-[var(--ink)]">{t.faqTitle}</h2>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] divide-y divide-[var(--line)] overflow-hidden">
          {t.faqs.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 text-start hover:bg-[var(--bg-subtle)] transition cursor-pointer"
                  aria-expanded={open}
                >
                  <span className="text-sm font-medium text-[var(--ink)]">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--ink-3)] shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </button>
                {open && (
                  <div className="px-4 sm:px-5 pb-3.5 text-sm text-[var(--ink-2)] animate-fade-up">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
