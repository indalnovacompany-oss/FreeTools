"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  LocaleCode,
  LocaleMeta,
  TRANSLATIONS,
  UIStrings,
  getLocaleMeta,
} from "@/config/locales";

interface AppContextValue {
  localeCode: LocaleCode;
  locale: LocaleMeta;
  t: UIStrings;
  setLocale: (code: LocaleCode) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  recentToolIds: string[];
  recordRecentTool: (id: string) => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const DEFAULT_RECENT = ["merge-pdf", "emi-calculator", "qr-generator"];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [localeCode, setLocaleCode] = useState<LocaleCode>("en-IN");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [recentToolIds, setRecentToolIds] = useState<string[]>(DEFAULT_RECENT);
  const [commandOpen, setCommandOpen] = useState(false);

  // Hydrate persisted preferences on client mount
  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem("ilft_locale") as LocaleCode | null;
      if (savedLocale && TRANSLATIONS[savedLocale]) {
        setLocaleCode(savedLocale);
      }
      const savedTheme = localStorage.getItem("ilft_theme") as "light" | "dark" | null;
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
      } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        setTheme("dark");
      }
      const savedRecent = localStorage.getItem("ilft_recent");
      if (savedRecent) {
        const parsed = JSON.parse(savedRecent);
        if (Array.isArray(parsed) && parsed.length > 0) setRecentToolIds(parsed);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Apply dark class & RTL/LTR direction on <html>
  const locale = getLocaleMeta(localeCode);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.setAttribute("dir", locale.dir);
    root.setAttribute("lang", locale.code);
  }, [theme, locale]);

  // Global Ctrl+K / Cmd+K shortcut for instant search palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const setLocale = useCallback((code: LocaleCode) => {
    setLocaleCode(code);
    try {
      localStorage.setItem("ilft_locale", code);
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      try {
        localStorage.setItem("ilft_theme", next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const recordRecentTool = useCallback((id: string) => {
    setRecentToolIds((prev) => {
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, 4);
      try {
        localStorage.setItem("ilft_recent", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        localeCode,
        locale,
        t: TRANSLATIONS[localeCode] || TRANSLATIONS["en-IN"],
        setLocale,
        theme,
        toggleTheme,
        recentToolIds,
        recordRecentTool,
        commandOpen,
        setCommandOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
