"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

const CGPA_PRESETS = [
  { label: "CBSE (×9.5)", scale: 10, mult: 9.5, offset: 0 },
  { label: "VTU ((−0.75)×10)", scale: 10, mult: 10, offset: -0.75 },
  { label: "Anna (×10)", scale: 10, mult: 10, offset: 0 },
  { label: "4.0 Scale", scale: 4, mult: 25, offset: 0 },
  { label: "5.0 Scale", scale: 5, mult: 20, offset: 0 },
];

const UNIT_GROUPS: Record<string, { label: string; units: Record<string, number> }> = {
  length: { label: "Length", units: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, mi: 1609.344 } },
  weight: { label: "Weight", units: { mg: 0.000001, g: 0.001, kg: 1, oz: 0.0283495, lb: 0.453592 } },
  area: { label: "Area", units: { "sq m": 1, "sq ft": 0.092903, "sq km": 1000000, acre: 4046.856, hectare: 10000 } },
  data: { label: "Data", units: { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4 } },
  temp: { label: "Temp", units: { C: 1, F: 2, K: 3 } },
};

export function CalcSuite({ toolId }: { toolId: string }) {
  const [copied, setCopied] = useState(false);

  // CGPA
  const [cgpa, setCgpa] = useState("8.4");
  const [presetIdx, setPresetIdx] = useState(0);

  // SGPA
  const [sgpas, setSgpas] = useState("8.1, 8.4, 7.9, 8.6");

  // Marks / Attendance / Percentage
  const [a, setA] = useState(toolId === "attendance-calculator" ? 32 : toolId === "bmi-calculator" ? 172 : 412);
  const [b, setB] = useState(toolId === "attendance-calculator" ? 45 : toolId === "bmi-calculator" ? 68 : 500);
  const [target, setTarget] = useState(75);

  // Dates
  const [date1, setDate1] = useState("2002-05-15");
  const [date2, setDate2] = useState("2026-12-29");

  // Average
  const [numsInput, setNumsInput] = useState("12, 18, 25, 30, 40");

  // Unit converter
  const [uGroup, setUGroup] = useState("length");
  const [uVal, setUVal] = useState("10");
  const [uFrom, setUFrom] = useState("km");
  const [uTo, setUTo] = useState("mi");

  const copyText = (txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  if (toolId === "cgpa-calculator") {
    const p = CGPA_PRESETS[presetIdx];
    const v = parseFloat(cgpa);
    const ok = !Number.isNaN(v) && v >= 0 && v <= p.scale;
    const pct = ok ? Math.max(0, Math.min(100, (v + p.offset) * p.mult)) : 0;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {CGPA_PRESETS.map((it, i) => (
              <button
                key={it.label}
                type="button"
                onClick={() => setPresetIdx(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                  i === presetIdx ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)] text-[var(--ink-2)]"
                }`}
              >
                {it.label}
              </button>
            ))}
          </div>
          <input
            type="number"
            step="0.01"
            value={cgpa}
            onChange={(e) => setCgpa(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-2xl font-mono font-bold text-[var(--ink)] outline-none focus:border-[var(--primary)]"
          />
          {!ok && <p className="text-xs text-rose-500">Enter a value between 0 and {p.scale}.</p>}
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 space-y-4">
          <div className="text-xs text-[var(--ink-3)]">Estimated Percentage</div>
          <div className="text-5xl font-extrabold font-mono text-[var(--primary)]">{ok ? `${pct.toFixed(2)}%` : "—"}</div>
          <button type="button" onClick={() => copyText(`${pct.toFixed(2)}%`)} className="btn-primary w-full py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer">
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    );
  }

  if (toolId === "sgpa-to-cgpa") {
    const vals = sgpas
      .split(/[\s,;]+/)
      .map(Number)
      .filter((n) => !Number.isNaN(n) && n >= 0 && n <= 10);
    const avg = vals.length ? vals.reduce((s, n) => s + n, 0) / vals.length : 0;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-medium text-[var(--ink-3)]">Enter semester SGPAs (comma separated)</label>
          <textarea
            rows={4}
            value={sgpas}
            onChange={(e) => setSgpas(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
          />
          <p className="text-xs text-[var(--ink-3)]">{vals.length} valid semester(s) detected.</p>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 space-y-2">
          <div className="text-xs text-[var(--ink-3)]">Overall CGPA</div>
          <div className="text-5xl font-extrabold font-mono text-[var(--primary)]">{vals.length ? avg.toFixed(2) : "—"}</div>
          <div className="text-sm text-[var(--ink-2)] font-mono">Est. % (×9.5): {(avg * 9.5).toFixed(2)}%</div>
        </div>
      </div>
    );
  }

  if (toolId === "marks-percentage") {
    const pct = b > 0 ? (a / b) * 100 : 0;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <NumInput label="Marks Obtained" value={a} onChange={setA} />
          <NumInput label="Total Marks" value={b} onChange={setB} />
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 space-y-3">
          <div className="text-xs text-[var(--ink-3)]">Percentage</div>
          <div className="text-5xl font-extrabold font-mono text-[var(--primary)]">{pct.toFixed(2)}%</div>
          <div className="h-2.5 rounded-full bg-[var(--surface)] overflow-hidden">
            <div className="h-full bg-[#607157] dark:bg-[#A3B291]" style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
          </div>
        </div>
      </div>
    );
  }

  if (toolId === "attendance-calculator") {
    const pct = b > 0 ? (a / b) * 100 : 0;
    const t = target / 100;
    let msg = "";
    if (b === 0) msg = "Enter total classes conducted.";
    else if (pct >= target) {
      const canMiss = Math.floor(a / t - b);
      msg = canMiss > 0 ? `You can safely miss ${canMiss} class(es) and stay ≥ ${target}%.` : `Right at the edge — don't miss the next class.`;
    } else {
      const need = Math.ceil((t * b - a) / (1 - t));
      msg = `Attend the next ${need} consecutive class(es) to reach ${target}%.`;
    }
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <NumInput label="Classes Attended" value={a} onChange={setA} />
          <NumInput label="Total Classes Held" value={b} onChange={setB} />
          <NumInput label="Target Attendance (%)" value={target} onChange={setTarget} />
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 space-y-3">
          <div className="text-xs text-[var(--ink-3)]">Current Attendance</div>
          <div className="text-5xl font-extrabold font-mono text-[var(--primary)]">{pct.toFixed(1)}%</div>
          <p className="text-sm text-[var(--ink-2)]">{msg}</p>
        </div>
      </div>
    );
  }

  if (toolId === "age-calculator") {
    const dob = new Date(date1);
    const now = new Date();
    let yrs = now.getFullYear() - dob.getFullYear();
    let mos = now.getMonth() - dob.getMonth();
    let days = now.getDate() - dob.getDate();
    if (days < 0) {
      mos--;
      days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (mos < 0) {
      yrs--;
      mos += 12;
    }
    const totalDays = Math.floor((now.getTime() - dob.getTime()) / 86400000);
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">Date of Birth</label>
          <input
            type="date"
            value={date1}
            onChange={(e) => setDate1(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)]"
          />
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 space-y-2">
          <div className="text-xs text-[var(--ink-3)]">Exact Age</div>
          <div className="text-3xl font-extrabold font-mono text-[var(--primary)]">
            {yrs}y {mos}m {days}d
          </div>
          <div className="text-xs text-[var(--ink-2)] font-mono">Total days lived: {totalDays.toLocaleString()}</div>
        </div>
      </div>
    );
  }

  if (toolId === "date-difference") {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffDays = Math.abs(Math.round((d2.getTime() - d1.getTime()) / 86400000));
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">Start Date</label>
            <input type="date" value={date1} onChange={(e) => setDate1(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)]" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">End Date</label>
            <input type="date" value={date2} onChange={(e) => setDate2(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)]" />
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 space-y-2">
          <div className="text-xs text-[var(--ink-3)]">Difference</div>
          <div className="text-4xl font-extrabold font-mono text-[var(--primary)]">{diffDays.toLocaleString()} days</div>
          <div className="text-xs font-mono text-[var(--ink-2)]">≈ {(diffDays / 7).toFixed(1)} weeks · ≈ {(diffDays / 30.4375).toFixed(1)} months</div>
        </div>
      </div>
    );
  }

  if (toolId === "bmi-calculator") {
    const m = a / 100;
    const bmi = m > 0 ? b / (m * m) : 0;
    const label = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy range" : bmi < 30 ? "Overweight" : "Obese";
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <NumInput label="Height (cm)" value={a} onChange={setA} />
          <NumInput label="Weight (kg)" value={b} onChange={setB} />
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 space-y-2">
          <div className="text-xs text-[var(--ink-3)]">Body Mass Index</div>
          <div className="text-5xl font-extrabold font-mono text-[var(--primary)]">{bmi.toFixed(1)}</div>
          <div className="text-sm font-semibold text-[var(--ink)]">{label}</div>
        </div>
      </div>
    );
  }

  if (toolId === "percentage-calculator") {
    const pctOf = (a / 100) * b;
    const whatPct = b > 0 ? (a / b) * 100 : 0;
    const change = a > 0 ? ((b - a) / a) * 100 : 0;
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <NumInput label="Value A" value={a} onChange={setA} />
          <NumInput label="Value B" value={b} onChange={setB} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            [`${a}% of ${b}`, pctOf.toFixed(2)],
            [`${a} is what % of ${b}`, `${whatPct.toFixed(2)}%`],
            [`% change (${a} → ${b})`, `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`],
          ].map(([lbl, val]) => (
            <div key={lbl} className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 min-w-0 overflow-hidden">
              <div className="text-xs text-[var(--ink-3)] truncate">{lbl}</div>
              <div className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[var(--primary)] mt-1 break-all">{val}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (toolId === "average-calculator") {
    const nums = numsInput
      .split(/[\s,;]+/)
      .filter(Boolean)
      .map(Number)
      .filter((n) => !Number.isNaN(n));
    const sum = nums.reduce((s, n) => s + n, 0);
    const mean = nums.length ? sum / nums.length : 0;
    const sorted = [...nums].sort((x, y) => x - y);
    const mid = Math.floor(sorted.length / 2);
    const median = !sorted.length ? 0 : sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    return (
      <div className="space-y-4">
        <textarea
          rows={3}
          value={numsInput}
          onChange={(e) => setNumsInput(e.target.value)}
          placeholder="Enter numbers separated by commas or spaces"
          className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
        />
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            ["Mean", mean.toFixed(2)],
            ["Median", median.toFixed(2)],
            ["Sum", sum.toFixed(2)],
            ["Min", nums.length ? sorted[0] : "—"],
            ["Max", nums.length ? sorted[sorted.length - 1] : "—"],
          ].map(([lbl, val]) => (
            <div key={String(lbl)} className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3.5 min-w-0 overflow-hidden">
              <div className="text-xs text-[var(--ink-3)]">{lbl}</div>
              <div className="font-mono tabular-nums text-base sm:text-lg font-bold text-[var(--ink)] mt-0.5 break-all">{String(val)}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Unit Converter (Length, Weight, Temp, Area, Data)
  const group = UNIT_GROUPS[uGroup];
  const keys = Object.keys(group.units);
  const vNum = parseFloat(uVal) || 0;
  let result = 0;
  if (uGroup === "temp") {
    const c = uFrom === "C" ? vNum : uFrom === "F" ? ((vNum - 32) * 5) / 9 : vNum - 273.15;
    result = uTo === "C" ? c : uTo === "F" ? (c * 9) / 5 + 32 : c + 273.15;
  } else {
    result = (vNum * (group.units[uFrom] || 1)) / (group.units[uTo] || 1);
  }
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5">
        {Object.entries(UNIT_GROUPS).map(([id, g]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setUGroup(id);
              const ks = Object.keys(UNIT_GROUPS[id].units);
              setUFrom(ks[0]);
              setUTo(ks[1]);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${
              uGroup === id ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)] text-[var(--ink-2)]"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
        <div>
          <label className="block text-xs text-[var(--ink-3)] mb-1">Value</label>
          <input type="number" value={uVal} onChange={(e) => setUVal(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm text-[var(--ink)]" />
        </div>
        <div>
          <label className="block text-xs text-[var(--ink-3)] mb-1">From</label>
          <select value={uFrom} onChange={(e) => setUFrom(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)]">
            {keys.map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs text-[var(--ink-3)] mb-1">To</label>
          <select value={uTo} onChange={(e) => setUTo(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)]">
            {keys.map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>
      </div>
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 min-w-0 overflow-hidden">
        <div className="text-xs text-[var(--ink-3)]">Result</div>
        <div className="text-2xl sm:text-4xl font-extrabold font-mono tabular-nums text-[var(--primary)] mt-1 break-words [overflow-wrap:anywhere]">
          {Number(result.toFixed(6))} {uTo}
        </div>
      </div>
    </div>
  );
}

function NumInput({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-base text-[var(--ink)] outline-none focus:border-[var(--primary)]"
      />
    </div>
  );
}
