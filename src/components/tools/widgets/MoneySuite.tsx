"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/components/providers/AppProvider";

function Field({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  display,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  display: string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs gap-2">
        <span className="text-[var(--ink-2)] font-medium">{label}</span>
        <span className="font-mono font-bold text-[var(--ink)]">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#364230] dark:accent-[#E4BD62]"
      />
    </div>
  );
}

function SplitBar({ leftPct, leftLabel, rightLabel }: { leftPct: number; leftLabel: string; rightLabel: string }) {
  const clamped = Math.max(0, Math.min(100, leftPct));
  return (
    <div className="space-y-1.5">
      <div className="h-2.5 rounded-full overflow-hidden flex border border-[var(--line)]">
        <div className="bg-[#364230] dark:bg-[#A3B291] h-full transition-all" style={{ width: `${clamped}%` }} />
        <div className="bg-[#E4BD62] h-full transition-all" style={{ width: `${100 - clamped}%` }} />
      </div>
      <div className="flex justify-between text-[11px] font-mono text-[var(--ink-3)]">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
    </div>
  );
}

const MAX_MONEY_INPUT = 1_000_000_000_000; // 1 trillion max prevents layout overflow

function clampMoney(raw: string): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, MAX_MONEY_INPUT);
}

function MoneyAmountInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">{label}</label>
      <input
        type="number"
        min={0}
        max={MAX_MONEY_INPUT}
        value={value === 0 ? "" : String(value)}
        placeholder="0"
        onChange={(e) => {
          const v = e.target.value;
          if (v === "") {
            onChange(0);
            return;
          }
          onChange(clampMoney(v));
        }}
        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-base tabular-nums text-[var(--ink)] outline-none focus:border-[var(--primary)]"
      />
      <p className="text-[11px] text-[var(--ink-3)] mt-1">
        Max: {MAX_MONEY_INPUT.toLocaleString()}
      </p>
    </div>
  );
}

export function MoneySuite({ toolId }: { toolId: string }) {
  const { locale } = useApp();
  const fmt = (n: number) => `${locale.currency}${Math.round(n).toLocaleString(locale.numberLocale)}`;

  const [amount, setAmount] = useState(
    toolId === "emi-calculator" ? locale.defaultLoanAmount : toolId === "sip-calculator" ? 10000 : toolId === "ppf-calculator" ? 150000 : toolId === "rd-calculator" ? 5000 : 100000
  );
  const [rate, setRate] = useState(
    toolId === "emi-calculator" ? 8.5 : toolId === "sip-calculator" ? 12 : toolId === "ppf-calculator" ? 7.1 : toolId === "fd-calculator" ? 7 : toolId === "gst-calculator" ? 18 : toolId === "discount-calculator" ? 20 : toolId === "tip-split" ? 10 : 8
  );
  const [years, setYears] = useState(toolId === "ppf-calculator" ? 15 : toolId === "fd-calculator" || toolId === "rd-calculator" ? 5 : 10);
  const [freq, setFreq] = useState(4); // quarterly default
  const [gstMode, setGstMode] = useState<"add" | "remove">("add");
  const [people, setPeople] = useState(4);

  useEffect(() => {
    if (toolId === "emi-calculator") setAmount(locale.defaultLoanAmount);
  }, [locale.code, locale.defaultLoanAmount, toolId]);

  if (toolId === "emi-calculator") {
    const n = years * 12;
    const r = rate / 12 / 100;
    const emi = r === 0 ? amount / n : (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    const interest = total - amount;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-5">
          <Field label="Loan Amount" value={amount} onChange={setAmount} min={locale.defaultLoanAmount * 0.05} max={locale.defaultLoanAmount * 4} step={locale.defaultLoanAmount * 0.01} display={fmt(amount)} />
          <Field label="Interest Rate (% p.a.)" value={rate} onChange={setRate} min={1} max={22} step={0.1} display={`${rate.toFixed(1)}%`} />
          <Field label="Tenure (Years)" value={years} onChange={setYears} min={1} max={30} display={`${years} yr`} />
        </div>
        <ResultCard primaryLabel="Monthly EMI" primary={fmt(emi)} rows={[["Principal", fmt(amount)], ["Total Interest", fmt(interest)], ["Total Payable", fmt(total)]]} bar={{ pct: (amount / total) * 100, l: "Principal", r: "Interest" }} />
      </div>
    );
  }

  if (toolId === "sip-calculator") {
    const n = years * 12;
    const i = rate / 12 / 100;
    const invested = amount * n;
    const fv = amount * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    const gains = fv - invested;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-5">
          <Field label="Monthly Investment" value={amount} onChange={setAmount} min={500} max={200000} step={500} display={fmt(amount)} />
          <Field label="Expected Return (% p.a.)" value={rate} onChange={setRate} min={1} max={25} step={0.5} display={`${rate.toFixed(1)}%`} />
          <Field label="Time Period (Years)" value={years} onChange={setYears} min={1} max={40} display={`${years} yr`} />
        </div>
        <ResultCard primaryLabel="Estimated Value" primary={fmt(fv)} rows={[["Total Invested", fmt(invested)], ["Estimated Returns", fmt(gains)]]} bar={{ pct: (invested / fv) * 100, l: "Invested", r: "Returns" }} />
      </div>
    );
  }

  if (toolId === "fd-calculator") {
    const fv = amount * Math.pow(1 + rate / 100 / 4, 4 * years);
    const interest = fv - amount;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-5">
          <Field label="Deposit Amount" value={amount} onChange={setAmount} min={1000} max={5000000} step={1000} display={fmt(amount)} />
          <Field label="Interest Rate (% p.a.)" value={rate} onChange={setRate} min={1} max={15} step={0.1} display={`${rate.toFixed(1)}%`} />
          <Field label="Tenure (Years)" value={years} onChange={setYears} min={1} max={20} display={`${years} yr`} />
        </div>
        <ResultCard primaryLabel="Maturity Value" primary={fmt(fv)} rows={[["Principal", fmt(amount)], ["Interest Earned", fmt(interest)]]} bar={{ pct: (amount / fv) * 100, l: "Principal", r: "Interest" }} />
      </div>
    );
  }

  if (toolId === "rd-calculator") {
    const months = years * 12;
    const r = rate / 100 / 4;
    let fv = 0;
    for (let m = 1; m <= months; m++) {
      fv += amount * Math.pow(1 + r, (months - m + 1) / 3);
    }
    const invested = amount * months;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-5">
          <Field label="Monthly Deposit" value={amount} onChange={setAmount} min={500} max={100000} step={500} display={fmt(amount)} />
          <Field label="Interest Rate (% p.a.)" value={rate} onChange={setRate} min={1} max={15} step={0.1} display={`${rate.toFixed(1)}%`} />
          <Field label="Tenure (Years)" value={years} onChange={setYears} min={1} max={15} display={`${years} yr`} />
        </div>
        <ResultCard primaryLabel="Maturity Value" primary={fmt(fv)} rows={[["Total Deposited", fmt(invested)], ["Interest Earned", fmt(fv - invested)]]} bar={{ pct: (invested / fv) * 100, l: "Deposited", r: "Interest" }} />
      </div>
    );
  }

  if (toolId === "ppf-calculator") {
    const r = rate / 100;
    let bal = 0;
    for (let y = 1; y <= years; y++) bal = (bal + amount) * (1 + r);
    const invested = amount * years;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-5">
          <Field label="Yearly Investment" value={amount} onChange={setAmount} min={500} max={150000} step={500} display={fmt(amount)} />
          <Field label="Interest Rate (% p.a.)" value={rate} onChange={setRate} min={5} max={10} step={0.1} display={`${rate.toFixed(1)}%`} />
          <Field label="Duration (Years)" value={years} onChange={setYears} min={15} max={35} display={`${years} yr`} />
        </div>
        <ResultCard primaryLabel="Maturity Value" primary={fmt(bal)} rows={[["Total Invested", fmt(invested)], ["Total Interest", fmt(bal - invested)]]} bar={{ pct: (invested / bal) * 100, l: "Invested", r: "Interest" }} />
      </div>
    );
  }

  if (toolId === "simple-interest") {
    const interest = (amount * rate * years) / 100;
    const total = amount + interest;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-5">
          <Field label="Principal" value={amount} onChange={setAmount} min={500} max={2000000} step={500} display={fmt(amount)} />
          <Field label="Rate (% p.a.)" value={rate} onChange={setRate} min={1} max={30} step={0.5} display={`${rate.toFixed(1)}%`} />
          <Field label="Time (Years)" value={years} onChange={setYears} min={1} max={30} display={`${years} yr`} />
        </div>
        <ResultCard primaryLabel="Total Amount" primary={fmt(total)} rows={[["Principal", fmt(amount)], ["Simple Interest", fmt(interest)]]} bar={{ pct: (amount / total) * 100, l: "Principal", r: "Interest" }} />
      </div>
    );
  }

  if (toolId === "compound-interest") {
    const total = amount * Math.pow(1 + rate / 100 / freq, freq * years);
    const interest = total - amount;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-5">
          <Field label="Principal" value={amount} onChange={setAmount} min={500} max={2000000} step={500} display={fmt(amount)} />
          <Field label="Rate (% p.a.)" value={rate} onChange={setRate} min={1} max={30} step={0.5} display={`${rate.toFixed(1)}%`} />
          <Field label="Time (Years)" value={years} onChange={setYears} min={1} max={30} display={`${years} yr`} />
          <div>
            <span className="block text-xs font-medium text-[var(--ink-2)] mb-1.5">Compounding</span>
            <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--line)]">
              {[[1, "Yearly"], [2, "Half"], [4, "Quarter"], [12, "Month"]].map(([f, lbl]) => (
                <button
                  key={String(lbl)}
                  type="button"
                  onClick={() => setFreq(Number(f))}
                  className={`py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                    freq === Number(f) ? "bg-[var(--surface)] shadow-sm text-[var(--ink)]" : "text-[var(--ink-3)]"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        </div>
        <ResultCard primaryLabel="Final Amount" primary={fmt(total)} rows={[["Principal", fmt(amount)], ["Compound Interest", fmt(interest)]]} bar={{ pct: (amount / total) * 100, l: "Principal", r: "Interest" }} />
      </div>
    );
  }

  if (toolId === "gst-calculator") {
    const net = gstMode === "add" ? amount : amount / (1 + rate / 100);
    const gst = gstMode === "add" ? (amount * rate) / 100 : amount - net;
    const gross = gstMode === "add" ? amount + gst : amount;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--line)] gap-1">
            {(["add", "remove"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setGstMode(m)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  gstMode === m ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm" : "text-[var(--ink-3)]"
                }`}
              >
                {m === "add" ? "Add GST" : "Remove GST"}
              </button>
            ))}
          </div>
          <MoneyAmountInput label="Amount" value={amount} onChange={setAmount} />
          <div>
            <span className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">GST Slab</span>
            <div className="flex flex-wrap gap-1.5">
              {[5, 12, 18, 28].map((slab) => (
                <button
                  key={slab}
                  type="button"
                  onClick={() => setRate(slab)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    rate === slab ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)] text-[var(--ink-2)]"
                  }`}
                >
                  {slab}%
                </button>
              ))}
            </div>
          </div>
        </div>
        <ResultCard primaryLabel={gstMode === "add" ? "Total with GST" : "Base Price (Excl. GST)"} primary={fmt(gstMode === "add" ? gross : net)} rows={[["Net Price", fmt(net)], [`GST (${rate}%)`, fmt(gst)], ["Gross Total", fmt(gross)]]} />
      </div>
    );
  }

  if (toolId === "discount-calculator") {
    const savings = (amount * rate) / 100;
    const finalPrice = amount - savings;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <MoneyAmountInput label="Original Price" value={amount} onChange={setAmount} />
          <Field label="Discount (%)" value={rate} onChange={setRate} min={0} max={95} step={1} display={`${rate}%`} />
        </div>
        <ResultCard primaryLabel="Final Price" primary={fmt(finalPrice)} rows={[["Original Price", fmt(amount)], ["You Save", fmt(savings)]]} />
      </div>
    );
  }

  // Tip & Bill Split
  const tipAmt = (amount * rate) / 100;
  const grandTotal = amount + tipAmt;
  const perPerson = grandTotal / Math.max(1, people);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <MoneyAmountInput label="Bill Amount" value={amount} onChange={setAmount} />
        <Field label="Tip (%)" value={rate} onChange={setRate} min={0} max={30} display={`${rate}%`} />
        <Field label="Number of People" value={people} onChange={setPeople} min={1} max={20} display={`${people}`} />
      </div>
      <ResultCard primaryLabel="Per Person" primary={fmt(perPerson)} rows={[["Bill Subtotal", fmt(amount)], ["Tip Amount", fmt(tipAmt)], ["Total Bill", fmt(grandTotal)]]} />
    </div>
  );
}

function ResultCard({
  primaryLabel,
  primary,
  rows,
  bar,
}: {
  primaryLabel: string;
  primary: string;
  rows: [string, string][];
  bar?: { pct: number; l: string; r: string };
}) {
  const sizeClass =
    primary.length > 18
      ? "text-xl sm:text-2xl"
      : primary.length > 13
        ? "text-2xl sm:text-3xl"
        : "text-3xl sm:text-4xl";

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-5 sm:p-6 space-y-4 min-w-0 overflow-hidden">
      <div className="min-w-0">
        <div className="text-xs text-[var(--ink-3)]">{primaryLabel}</div>
        <div
          className={`${sizeClass} font-extrabold font-mono tabular-nums text-[var(--primary)] mt-1 leading-tight break-words [overflow-wrap:anywhere]`}
        >
          {primary}
        </div>
      </div>
      {bar && <SplitBar leftPct={bar.pct} leftLabel={bar.l} rightLabel={bar.r} />}
      <div className="divide-y divide-[var(--line)] text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-start justify-between gap-3 py-2 min-w-0">
            <span className="text-[var(--ink-3)] shrink-0">{k}</span>
            <span className="font-mono tabular-nums font-semibold text-[var(--ink)] text-right break-all min-w-0">
              {v}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
