"use client";

import { useState, useEffect } from "react";
import { ArrowLeftRight, RefreshCw } from "lucide-react";

const FALLBACK_RATES_USD: Record<string, number> = {
  USD: 1,
  INR: 85.2,
  EUR: 0.92,
  GBP: 0.79,
  CAD: 1.43,
  AUD: 1.59,
  BRL: 6.08,
  TRY: 35.1,
  JPY: 156.8,
  KRW: 1455,
  AED: 3.6725,
  SGD: 1.35,
};

const NAMES: Record<string, string> = {
  USD: "US Dollar",
  INR: "Indian Rupee",
  EUR: "Euro",
  GBP: "British Pound",
  CAD: "Canadian Dollar",
  AUD: "Australian Dollar",
  BRL: "Brazilian Real",
  TRY: "Turkish Lira",
  JPY: "Japanese Yen",
  KRW: "South Korean Won",
  AED: "UAE Dirham",
  SGD: "Singapore Dollar",
};

export function CurrencyConverterWidget() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES_USD);
  const [source, setSource] = useState<"fallback" | "live">("fallback");
  const [dateLabel, setDateLabel] = useState("reference rates");
  const [loading, setLoading] = useState(false);

  const loadLiveRates = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.frankfurter.app/latest?from=USD");
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      if (data && data.rates) {
        setRates({ ...FALLBACK_RATES_USD, USD: 1, ...data.rates });
        setSource("live");
        setDateLabel(data.date || "latest ECB");
      }
    } catch {
      setSource("fallback");
      setDateLabel("offline reference rates");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLiveRates();
  }, []);

  const rawNum = parseFloat(amount) || 0;
  const num = Math.max(0, Math.min(rawNum, 1_000_000_000_000));
  const fromRate = rates[from] || 1;
  const toRate = rates[to] || 1;
  const converted = (num / fromRate) * toRate;
  const unitRate = toRate / fromRate;
  const currencies = Object.keys(FALLBACK_RATES_USD);
  const convertedText = `${converted.toLocaleString(undefined, { maximumFractionDigits: to === "JPY" || to === "KRW" ? 0 : 2 })} ${to}`;
  const sizeClass =
    convertedText.length > 18
      ? "text-xl sm:text-2xl"
      : convertedText.length > 13
        ? "text-2xl sm:text-3xl"
        : "text-3xl sm:text-4xl";

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-end">
        <div className="sm:col-span-3">
          <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">Amount</label>
          <input
            type="number"
            min="0"
            max={1_000_000_000_000}
            value={amount}
            onChange={(e) => {
              const v = e.target.value;
              if (v === "") {
                setAmount("");
                return;
              }
              const n = Number(v);
              if (Number.isFinite(n)) setAmount(String(Math.max(0, Math.min(n, 1_000_000_000_000))));
            }}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono tabular-nums text-base text-[var(--ink)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div className="sm:col-span-3">
          <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">From</label>
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)]"
          >
            {currencies.map((c) => (
              <option key={c} value={c}>
                {c} — {NAMES[c]}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-1 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
            className="w-10 h-10 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] hover:border-[var(--primary)] inline-flex items-center justify-center text-[var(--ink-2)] cursor-pointer"
            aria-label="Swap currencies"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        <div className="sm:col-span-4">
          <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">To</label>
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)]"
          >
            {currencies.map((c) => (
              <option key={c} value={c}>
                {c} — {NAMES[c]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 space-y-2 min-w-0 overflow-hidden">
        <div className="text-xs text-[var(--ink-3)] break-words">
          {num.toLocaleString()} {from} =
        </div>
        <div className={`${sizeClass} font-extrabold font-mono tabular-nums text-[var(--primary)] leading-tight break-words [overflow-wrap:anywhere]`}>
          {convertedText}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-[var(--ink-3)] font-mono">
          <span>
            1 {from} = {unitRate.toFixed(4)} {to} · Source: {source === "live" ? `ECB (${dateLabel})` : dateLabel}
          </span>
          <button
            type="button"
            onClick={loadLiveRates}
            disabled={loading}
            className="inline-flex items-center gap-1 text-[var(--primary)] hover:underline cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>
    </div>
  );
}
