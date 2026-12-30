"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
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
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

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
              ? "fixed start-3 end-3 top-[60px] sm:top-auto sm:start-auto sm:end-0 sm:absolute sm:mt-2 sm:w-[344px]"
              : `absolute ${align === "end" ? "end-0" : "start-0"} bottom-full mb-2 w-[344px] max-w-[calc(100vw-24px)]`
          } rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-xl z-50 p-2 animate-fade-up`}
        >
          <div className="grid grid-cols-2 gap-1">
            {LOCALES.map((item) => {
              const active = item.code === locale.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setLocale(item.code);
                    setOpen(false);
                  }}
                  title={`${item.country} · ${item.currencyCode}`}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-start transition cursor-pointer min-w-0 ${
                    active
                      ? "bg-[var(--primary-soft)] text-[var(--primary)] font-semibold"
                      : "text-[var(--ink)] hover:bg-[var(--surface-muted)] font-medium"
                  }`}
                >
                  <CountryFlag code={item.countryCode} className="w-6 h-4 shrink-0" />
                  <span className="text-[13px] truncate">{item.nativeName}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
