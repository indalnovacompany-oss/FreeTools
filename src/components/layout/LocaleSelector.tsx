"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Search } from "lucide-react";
import { LOCALES } from "@/config/locales";
import { useApp } from "@/components/providers/AppProvider";
import { CountryFlag } from "@/components/ui/CountryFlag";

export function LocaleSelector({
  align = "end",
  inHeader = false,
}: {
  align?: "start" | "end";
  inHeader?: boolean;
}) {
  const { locale, setLocale, t } = useApp();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const filtered = LOCALES.filter((l) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      l.country.toLowerCase().includes(q) ||
      l.language.toLowerCase().includes(q) ||
      l.nativeName.toLowerCase().includes(q) ||
      l.countryCode.toLowerCase().includes(q)
    );
  });

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 h-8 px-2 sm:h-9 sm:px-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)] transition cursor-pointer"
        aria-label={`${t.regionTitle}: ${locale.country} (${locale.language})`}
        title={`${locale.country} · ${locale.language}`}
        aria-expanded={open}
      >
        <CountryFlag code={locale.countryCode} className="w-[22px] h-[15px]" />
        <ChevronDown className="hidden sm:inline w-3.5 h-3.5 text-[var(--ink-3)]" />
      </button>

      {open && (
        <div
          className={`${
            inHeader
              ? "fixed start-3 end-3 top-[60px] sm:top-auto sm:start-auto sm:end-0 sm:absolute sm:mt-2 sm:w-72"
              : `absolute ${align === "end" ? "end-0" : "start-0"} bottom-full mb-2 w-72 max-w-[calc(100vw-24px)]`
          } rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-xl z-50 overflow-hidden animate-fade-up`}
        >
          <div className="p-2.5 border-b border-[var(--line)]">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-3)] px-1 pb-2">
              {t.regionTitle}
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--line)]">
              <Search className="w-3.5 h-3.5 text-[var(--ink-3)] shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchCountryPlaceholder}
                className="w-full bg-transparent text-xs text-[var(--ink)] outline-none placeholder:text-[var(--ink-3)]"
                autoFocus
              />
            </div>
          </div>

          <div className="max-h-72 overflow-y-auto p-1.5">
            {filtered.map((item) => {
              const active = item.code === locale.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setLocale(item.code);
                    setOpen(false);
                    setQuery("");
                  }}
                  className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-start transition cursor-pointer ${
                    active
                      ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                      : "hover:bg-[var(--surface-muted)] text-[var(--ink)]"
                  }`}
                >
                  <CountryFlag code={item.countryCode} className="w-6 h-4" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold truncate flex items-center gap-1.5">
                      <span>{item.nativeName}</span>
                      {item.dir === "rtl" && (
                        <span className="text-[10px] font-mono px-1 rounded bg-[var(--surface-muted)] text-[var(--ink-3)]">
                          RTL
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[var(--ink-3)] truncate">
                      {item.country} · {item.currencyCode}
                    </div>
                  </div>
                  {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="py-6 text-center text-xs text-[var(--ink-3)]">
                No matching country or language
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
