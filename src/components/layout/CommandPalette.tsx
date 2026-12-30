"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, X } from "lucide-react";
import {
  getCategoryById,
  getCategoryHref,
  getLiveToolsByCategory,
  getToolHref,
} from "@/config/tools";
import { getCountryBySlug, getCountryToolHref } from "@/config/countryTools";
import { getUnifiedSearchResults } from "@/config/search";
import { useApp } from "@/components/providers/AppProvider";
import { getLocalizedToolName } from "@/config/toolTranslations";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { CountryFlag } from "@/components/ui/CountryFlag";

export function CommandPalette() {
  const { commandOpen, setCommandOpen, t, localeCode } = useApp();
  const [query, setQuery] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [commandOpen]);

  if (!commandOpen) return null;

  const {
    matchedCategories,
    matchedCountries,
    coreTools: matches,
    countryTools: countryMatches,
    topActionHref,
  } = getUnifiedSearchResults(query, localeCode, t.catNames);

  const navigate = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (topActionHref) {
      navigate(topActionHref);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4 bg-slate-950/50 backdrop-blur-sm no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) setCommandOpen(false);
      }}
    >
      <div className="w-full max-w-xl rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl overflow-hidden animate-fade-up">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--line)]">
          <Search className="w-4 h-4 text-[var(--ink-3)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t.searchPlaceholder}
            className="flex-1 bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--ink-3)]"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            className="p-1 rounded-md text-[var(--ink-3)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {matchedCategories.map((cat) => {
            const count = getLiveToolsByCategory(cat.id).length;
            return (
              <button
                key={`cat-${cat.id}`}
                type="button"
                onClick={() => navigate(getCategoryHref(cat.id))}
                className="w-full flex items-center gap-3 p-2.5 mb-1 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] hover:border-[var(--primary)] text-start transition cursor-pointer group"
              >
                <span
                  className={`w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
                >
                  <ToolIcon name={cat.icon} className="w-4 h-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[var(--ink)] truncate">
                    Open all {t.catNames[cat.id]} ({count})
                  </div>
                  <div className="text-xs text-[var(--ink-3)] truncate">{cat.description}</div>
                </div>
                <span className="hidden sm:inline font-mono text-[11px] text-[var(--primary)]">
                  /tools/{cat.id}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
              </button>
            );
          })}

          {matchedCountries.map((c) => (
            <button
              key={`country-${c.slug}`}
              type="button"
              onClick={() => navigate(`/country/${c.slug}`)}
              className="w-full flex items-center gap-3 p-2.5 mb-1 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] hover:border-[var(--primary)] text-start transition cursor-pointer group"
            >
              <span className="w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 border border-[var(--line)] bg-[var(--surface)]">
                <CountryFlag code={c.code} className="w-5 h-3.5" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[var(--ink)] truncate">
                  Open {c.name} tools
                </div>
                <div className="text-xs text-[var(--ink-3)] truncate">{c.tagline}</div>
              </div>
              <span className="hidden sm:inline font-mono text-[11px] text-[var(--primary)]">
                /country/{c.slug}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
            </button>
          ))}

          {matches.map((tool) => {
            const cat = getCategoryById(tool.category);
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => navigate(getToolHref(tool))}
                className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-muted)] text-start transition cursor-pointer group"
              >
                <span
                  className={`w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
                >
                  <ToolIcon name={tool.icon} className="w-4 h-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[var(--ink)] truncate">
                    {getLocalizedToolName(tool, localeCode)}
                  </div>
                  <div className="text-xs text-[var(--ink-3)] truncate">{tool.shortDesc}</div>
                </div>
                <span className="hidden sm:inline font-mono text-[11px] text-[var(--ink-3)]">{t.catNames[tool.category]}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-3)] opacity-0 group-hover:opacity-100 transition shrink-0" />
              </button>
            );
          })}

          {countryMatches.map((ct) => {
            const c = getCountryBySlug(ct.country);
            return (
              <button
                key={ct.id}
                type="button"
                onClick={() => navigate(getCountryToolHref(ct))}
                className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-muted)] text-start transition cursor-pointer group"
              >
                <span className="w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 border border-[var(--line)] bg-[var(--bg-subtle)]">
                  <CountryFlag code={c?.code || "US"} className="w-5 h-3.5" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[var(--ink)] truncate">{ct.name}</div>
                  <div className="text-xs text-[var(--ink-3)] truncate">{ct.shortDesc}</div>
                </div>
                <span className="hidden sm:inline font-mono text-[11px] text-[var(--ink-3)]">{c?.name}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-3)] opacity-0 group-hover:opacity-100 transition shrink-0" />
              </button>
            );
          })}

          {matches.length === 0 && countryMatches.length === 0 && (
            <div className="py-10 text-center text-sm text-[var(--ink-3)]">{t.noResults}</div>
          )}
        </div>
      </div>
    </div>
  );
}
