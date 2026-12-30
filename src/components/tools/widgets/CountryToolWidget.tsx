"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import type { CountryToolItem } from "@/config/countryTools";

function validateCPF(raw: string): { valid: boolean; formatted: string; reason: string } {
  const digits = raw.replace(/\D/g, "");
  if (digits.length !== 11) {
    return { valid: false, formatted: raw, reason: "CPF must contain exactly 11 digits." };
  }
  if (/^(\d)\1{10}$/.test(digits)) {
    return { valid: false, formatted: digits, reason: "Repeated single-digit sequences are invalid CPFs." };
  }
  const calcDigit = (len: number) => {
    let sum = 0;
    for (let i = 0; i < len; i++) sum += Number(digits[i]) * (len + 1 - i);
    const rem = (sum * 10) % 11;
    return rem === 10 ? 0 : rem;
  };
  const d1 = calcDigit(9);
  const d2 = calcDigit(10);
  const formatted = digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  if (d1 !== Number(digits[9]) || d2 !== Number(digits[10])) {
    return { valid: false, formatted, reason: "Check digits do not match the modulo-11 CPF rule." };
  }
  return { valid: true, formatted, reason: "Valid Brazilian CPF format and check digits." };
}

function computeFormulaResult(
  id: string,
  v: Record<string, number>
): { mainLabel: string; mainValue: string; details: [string, string][] } {
  switch (id) {
    case "us-fafsa-aid": {
      const sai = Math.max(-1500, Math.round((v.income - 28000 - (v.household - 2) * 5500) * 0.22));
      const estPell = sai <= 0 ? 7395 : sai >= 7395 ? 0 : Math.round(7395 - sai);
      const need = Math.max(0, v.coa - Math.max(0, sai));
      return {
        mainLabel: "Rough Estimated Pell Grant",
        mainValue: `$${estPell.toLocaleString()}`,
        details: [
          ["Estimated SAI", sai.toLocaleString()],
          ["Estimated Financial Need", `$${need.toLocaleString()}`],
        ],
      };
    }
    case "us-ap-gpa": {
      const boost = v.apCount * 0.08;
      const weighted = Math.min(5.0, v.unweighted + boost);
      const credits = v.apCount * v.creditsPer;
      return {
        mainLabel: "Estimated Weighted GPA",
        mainValue: weighted.toFixed(2),
        details: [
          ["Est. College Credits", `${credits} credits`],
          ["Unweighted Baseline", v.unweighted.toFixed(2)],
        ],
      };
    }
    case "us-tuition": {
      const in4 = (v.inState + v.living) * 4;
      const out4 = (v.outState + v.living) * 4;
      return {
        mainLabel: "4-Year Savings (In-State)",
        mainValue: `$${Math.max(0, out4 - in4).toLocaleString()}`,
        details: [
          ["4-Year In-State Total", `$${in4.toLocaleString()}`],
          ["4-Year Out-of-State Total", `$${out4.toLocaleString()}`],
        ],
      };
    }
    case "us-diploma-credits": {
      const left = Math.max(0, v.required - v.completed);
      const pct = Math.min(100, (v.completed / Math.max(1, v.required)) * 100);
      return {
        mainLabel: "Credits Remaining",
        mainValue: `${left.toFixed(1)}`,
        details: [
          ["Completion", `${pct.toFixed(0)}%`],
          ["Avg Credits / Semester Left", (left / Math.max(1, v.semestersLeft)).toFixed(1)],
        ],
      };
    }
    case "de-bafoeg": {
      const excess = Math.max(0, v.parentIncome - v.allowance);
      const deduction = excess * 0.45;
      const grant = Math.max(0, Math.round(v.maxRate - deduction));
      return {
        mainLabel: "Est. Monthly BAföG",
        mainValue: `€${grant.toLocaleString()}`,
        details: [
          ["Annual Estimate", `€${(grant * 12).toLocaleString()}`],
          ["50% Grant / 50% Loan", `€${Math.round(grant * 6).toLocaleString()} each/yr`],
        ],
      };
    }
    case "de-nc": {
      const diff = v.ncCutoff - v.yourGrade;
      const status = diff >= 0 ? "Meets / beats cutoff" : `Needs ${Math.abs(diff).toFixed(1)} better`;
      return {
        mainLabel: "Status vs Target NC",
        mainValue: status,
        details: [
          ["Grade Difference", `${diff >= 0 ? "+" : ""}${diff.toFixed(1)}`],
          ["Waiting Semesters Noted", `${v.waitingSem}`],
        ],
      };
    }
    case "de-abitur": {
      const raw = 17 / 3 - v.points / 180;
      const note = Math.max(1.0, Math.min(4.0, Math.floor(raw * 10) / 10));
      return {
        mainLabel: "Estimated Abiturnote",
        mainValue: note.toFixed(1),
        details: [["Points Entered", `${v.points} / 900`]],
      };
    }
    case "de-ects": {
      const rem = Math.max(0, v.required - v.earned);
      const pct = Math.min(100, (v.earned / Math.max(1, v.required)) * 100);
      return {
        mainLabel: "ECTS Remaining",
        mainValue: `${rem} ECTS`,
        details: [
          ["Progress", `${pct.toFixed(1)}%`],
          ["Load per Semester Left", `${(rem / Math.max(1, v.semLeft)).toFixed(1)} ECTS`],
        ],
      };
    }
    case "es-pau": {
      const score = Math.min(14, 0.6 * v.bach + 0.4 * v.genPhase + v.w1 * v.spec1 + v.w2 * v.spec2);
      return {
        mainLabel: "PAU Final Score (/14)",
        mainValue: score.toFixed(3),
        details: [
          ["Access Phase (/10)", (0.6 * v.bach + 0.4 * v.genPhase).toFixed(2)],
          ["Specific Bonus (/4)", (v.w1 * v.spec1 + v.w2 * v.spec2).toFixed(2)],
        ],
      };
    }
    case "es-nota": {
      const diff = v.yourScore - v.cutoff;
      return {
        mainLabel: diff >= 0 ? "Above Cutoff" : "Below Cutoff",
        mainValue: `${diff >= 0 ? "+" : ""}${diff.toFixed(2)}`,
        details: [["Your Score vs Cutoff", `${v.yourScore.toFixed(2)} vs ${v.cutoff.toFixed(2)}`]],
      };
    }
    case "es-preenrol": {
      return {
        mainLabel: "Best Safety Margin",
        mainValue: `${(v.score - v.pref3 >= 0 ? "+" : "")}${(v.score - v.pref3).toFixed(2)}`,
        details: [
          ["1st Choice Gap", `${(v.score - v.pref1 >= 0 ? "+" : "")}${(v.score - v.pref1).toFixed(2)}`],
          ["2nd Choice Gap", `${(v.score - v.pref2 >= 0 ? "+" : "")}${(v.score - v.pref2).toFixed(2)}`],
          ["3rd Choice Gap", `${(v.score - v.pref3 >= 0 ? "+" : "")}${(v.score - v.pref3).toFixed(2)}`],
        ],
      };
    }
    case "es-matricula": {
      const tuition = v.credits * v.perCredit;
      return {
        mainLabel: "Estimated Matrícula",
        mainValue: `€${(tuition + v.adminFee).toFixed(2)}`,
        details: [
          ["Credit Fee Subtotal", `€${tuition.toFixed(2)}`],
          ["Admin / Insurance", `€${v.adminFee.toFixed(2)}`],
        ],
      };
    }
    case "tr-yks-match": {
      const better = v.yourRank <= v.targetRank;
      return {
        mainLabel: better ? "Inside Target Band" : "Reach Program",
        mainValue: `${Math.abs(v.targetRank - v.yourRank).toLocaleString()} rank gap`,
        details: [["Your Rank vs Target", `${v.yourRank.toLocaleString()} vs ${v.targetRank.toLocaleString()}`]],
      };
    }
    case "tr-obp": {
      const obp = v.diploma * 5;
      return {
        mainLabel: "OBP Score",
        mainValue: obp.toFixed(1),
        details: [
          ["Added YKS Points (×0.12)", `+${(obp * 0.12).toFixed(2)}`],
          ["Half Penalty (×0.06)", `+${(obp * 0.06).toFixed(2)}`],
        ],
      };
    }
    case "ca-osap": {
      const need = Math.max(0, v.tuition + v.living - Math.max(0, (v.income - 50000) * 0.25));
      return {
        mainLabel: "Rough Estimated Aid Gap",
        mainValue: `CA$${Math.round(need).toLocaleString()}`,
        details: [["Total Study Cost", `CA$${Math.round(v.tuition + v.living).toLocaleString()}`]],
      };
    }
    case "ca-gpa": {
      const pct = Math.min(100, (v.gpa / Math.max(1, v.scale)) * 100);
      return {
        mainLabel: "Approx. Percentage",
        mainValue: `${pct.toFixed(1)}%`,
        details: [["Scale Used", `${v.scale.toFixed(2)} GPA scale`]],
      };
    }
    case "ca-ouac": {
      const avg = (v.c1 + v.c2 + v.c3 + v.c4 + v.c5 + v.c6) / 6;
      return {
        mainLabel: "Top-6 OUAC Average",
        mainValue: `${avg.toFixed(2)}%`,
        details: [["Sum of 6 Courses", `${(v.c1 + v.c2 + v.c3 + v.c4 + v.c5 + v.c6).toFixed(0)} / 600`]],
      };
    }
    case "ca-resp": {
      let bal = 0;
      let totalGrant = 0;
      let totalContrib = 0;
      const r = v.returnPct / 100;
      for (let y = 0; y < v.years; y++) {
        const grant = totalGrant < 7200 ? Math.min(500, v.annualContrib * 0.2, 7200 - totalGrant) : 0;
        totalGrant += grant;
        totalContrib += v.annualContrib;
        bal = (bal + v.annualContrib + grant) * (1 + r);
      }
      return {
        mainLabel: "Projected RESP Balance",
        mainValue: `CA$${Math.round(bal).toLocaleString()}`,
        details: [
          ["Your Contributions", `CA$${Math.round(totalContrib).toLocaleString()}`],
          ["Est. CESG Grants", `CA$${Math.round(totalGrant).toLocaleString()}`],
        ],
      };
    }
    case "ca-loan": {
      const n = v.years * 12;
      const r = v.rate / 12 / 100;
      const pay = r === 0 ? v.balance / n : (v.balance * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return {
        mainLabel: "Monthly Payment",
        mainValue: `CA$${Math.round(pay).toLocaleString()}`,
        details: [["Total Repaid", `CA$${Math.round(pay * n).toLocaleString()}`]],
      };
    }
    case "au-atar": {
      const est = Math.max(30, Math.min(99.95, 100 - Math.pow((100 - v.avgScaled) / 100, 1.35) * 145));
      return {
        mainLabel: "Rough Estimated ATAR",
        mainValue: est.toFixed(2),
        details: [["Avg Scaled Score", v.avgScaled.toFixed(1)]],
      };
    }
    case "au-hsc": {
      const scaled = Math.min(100, Math.max(0, v.examMark * v.scalingFactor));
      return {
        mainLabel: "Est. Scaled Mark",
        mainValue: scaled.toFixed(1),
        details: [["Adjustment", `${scaled - v.examMark >= 0 ? "+" : ""}${(scaled - v.examMark).toFixed(1)}`]],
      };
    }
    case "au-hecs": {
      let pct = 0;
      if (v.income >= 159664) pct = 10;
      else if (v.income >= 120000) pct = 8;
      else if (v.income >= 95000) pct = 5.5;
      else if (v.income >= 75000) pct = 3.5;
      else if (v.income >= 54435) pct = 1.0;
      const annual = Math.min(v.debt, (v.income * pct) / 100);
      return {
        mainLabel: "Est. Annual Repayment",
        mainValue: `A$${Math.round(annual).toLocaleString()}`,
        details: [
          ["Approx. Repayment Rate", `${pct}%`],
          ["Monthly Set-Aside", `A$${Math.round(annual / 12).toLocaleString()}`],
        ],
      };
    }
    case "au-csp": {
      return {
        mainLabel: "Annual CSP Fee",
        mainValue: `A$${Math.round(v.eftsl * v.bandRate).toLocaleString()}`,
        details: [["Per Semester (0.5 EFTSL)", `A$${Math.round(0.5 * v.bandRate).toLocaleString()}`]],
      };
    }
    case "br-enem": {
      const avg = (v.lc + v.ch + v.cn + v.mt + v.red) / 5;
      return {
        mainLabel: "ENEM Simple Average",
        mainValue: avg.toFixed(1),
        details: [["Sum of 5 Areas", `${Math.round(v.lc + v.ch + v.cn + v.mt + v.red)}`]],
      };
    }
    case "br-sisu": {
      const diff = v.yourScore - v.cutoff;
      return {
        mainLabel: diff >= 0 ? "Competitive Score" : "Below Cutoff",
        mainValue: `${diff >= 0 ? "+" : ""}${diff.toFixed(1)} pts`,
        details: [["Your Score vs Cutoff", `${v.yourScore} vs ${v.cutoff}`]],
      };
    }
    case "br-fies": {
      const n = v.years * 12;
      const r = v.rate / 12 / 100;
      const pmt = r === 0 ? v.total / n : (v.total * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return {
        mainLabel: "Est. Monthly Installment",
        mainValue: `R$${Math.round(pmt).toLocaleString()}`,
        details: [["Total Term", `${n} months`]],
      };
    }
    case "jp-eju": {
      const total = v.jp + v.writing + v.sci + v.math;
      return {
        mainLabel: "Total EJU Score",
        mainValue: `${total} / 850`,
        details: [["Japanese Total", `${v.jp + v.writing} / 450`]],
      };
    }
    case "jp-fee": {
      const total = v.admission + v.tuition + v.facility;
      return {
        mainLabel: "Total Year-1 Cost",
        mainValue: `¥${Math.round(total).toLocaleString()}`,
        details: [["Tuition + Facility (Yr 2+)", `¥${Math.round(v.tuition + v.facility).toLocaleString()}`]],
      };
    }
    case "jp-commuter": {
      const normal = v.singleFare * 2 * v.daysPerMonth;
      const savings = normal - v.passCost;
      return {
        mainLabel: savings >= 0 ? "Monthly Pass Savings" : "Single Tickets Cheaper",
        mainValue: `¥${Math.abs(Math.round(savings)).toLocaleString()}`,
        details: [["Regular Ticket Cost", `¥${Math.round(normal).toLocaleString()}`]],
      };
    }
    case "kr-csat": {
      const avg = (v.kor + v.math + v.inq1 + v.inq2) / 4;
      const grade = avg >= 96 ? 1 : avg >= 89 ? 2 : avg >= 77 ? 3 : avg >= 60 ? 4 : avg >= 40 ? 5 : 6;
      return {
        mainLabel: "Average Percentile",
        mainValue: `${avg.toFixed(1)}%`,
        details: [["Rough Grade Band", `Grade ${grade}`]],
      };
    }
    case "kr-naesin": {
      const avg = (v.g1 + v.g2 + v.g3 + v.g4) / 4;
      return {
        mainLabel: "Naesin Average (1–9)",
        mainValue: avg.toFixed(2),
        details: [["Lower is stronger (1.0 = highest)", ""]],
      };
    }
    case "kr-topik": {
      let lvl = "Not passed yet";
      if (v.examType === 1) lvl = v.score >= 140 ? "Level 2" : v.score >= 80 ? "Level 1" : "Below Level 1";
      else lvl = v.score >= 230 ? "Level 6" : v.score >= 190 ? "Level 5" : v.score >= 150 ? "Level 4" : v.score >= 120 ? "Level 3" : "Below Level 3";
      return {
        mainLabel: "TOPIK Level",
        mainValue: lvl,
        details: [["Score Entered", `${v.score} pts`]],
      };
    }
    case "kr-tuition": {
      const netTuition = Math.max(0, v.perSem * 2 - v.scholarship);
      return {
        mainLabel: "Net Annual Cost",
        mainValue: `₩${Math.round(netTuition + v.living).toLocaleString()}`,
        details: [
          ["Net Tuition (2 sem)", `₩${Math.round(netTuition).toLocaleString()}`],
          ["Living / Dorm", `₩${Math.round(v.living).toLocaleString()}`],
        ],
      };
    }
    default:
      return { mainLabel: "Result", mainValue: "—", details: [] };
  }
}

export function CountryToolWidget({ tool }: { tool: CountryToolItem }) {
  const initial: Record<string, number> = {};
  (tool.inputs || []).forEach((inp) => (initial[inp.key] = inp.defaultValue));
  const [vals, setVals] = useState<Record<string, number>>(initial);
  const [checks, setChecks] = useState<boolean[]>((tool.checklist || []).map(() => false));
  const [cpfInput, setCpfInput] = useState("52998224725");

  // SAT superscore state
  const [sat, setSat] = useState([
    { rw: 650, math: 680 },
    { rw: 710, math: 660 },
    { rw: 690, math: 740 },
  ]);

  // YKS Net state
  const [tyt, setTyt] = useState({ c: 82, w: 14 });
  const [ayt, setAyt] = useState({ c: 56, w: 9 });

  if (tool.mode === "cpf") {
    const res = validateCPF(cpfInput);
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">Enter 11-digit CPF number</label>
          <input
            type="text"
            value={cpfInput}
            onChange={(e) => setCpfInput(e.target.value)}
            placeholder="000.000.000-00"
            className="w-full max-w-sm px-4 py-3 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-lg text-[var(--ink)] outline-none focus:border-[var(--primary)]"
          />
        </div>
        <div className={`rounded-2xl border p-5 flex items-start gap-3 ${res.valid ? "border-[#607157]/40 bg-[var(--primary-soft)]" : "border-rose-500/30 bg-rose-500/10"}`}>
          {res.valid ? <CheckCircle2 className="w-5 h-5 text-[#364230] dark:text-[#E4BD62] shrink-0 mt-0.5" /> : <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />}
          <div>
            <div className="text-sm font-bold text-[var(--ink)]">{res.valid ? "Valid CPF Check Digits" : "Invalid CPF"}</div>
            <div className="font-mono text-xs text-[var(--ink-2)] mt-0.5">{res.formatted}</div>
            <p className="text-xs text-[var(--ink-2)] mt-1">{res.reason}</p>
          </div>
        </div>
      </div>
    );
  }

  if (tool.mode === "sat-superscore") {
    const bestRW = Math.max(...sat.map((a) => a.rw));
    const bestMath = Math.max(...sat.map((a) => a.math));
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          {sat.map((attempt, idx) => (
            <div key={idx} className="grid grid-cols-3 gap-2 items-end">
              <div className="text-xs font-medium text-[var(--ink-3)] pb-2.5">Attempt {idx + 1}</div>
              <div>
                <label className="block text-[11px] text-[var(--ink-3)] mb-1">R&amp;W (200–800)</label>
                <input type="number" min={200} max={800} step={10} value={attempt.rw} onChange={(e) => setSat((prev) => prev.map((it, i) => (i === idx ? { ...it, rw: Number(e.target.value) } : it)))} className="w-full px-3 py-2 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
              </div>
              <div>
                <label className="block text-[11px] text-[var(--ink-3)] mb-1">Math (200–800)</label>
                <input type="number" min={200} max={800} step={10} value={attempt.math} onChange={(e) => setSat((prev) => prev.map((it, i) => (i === idx ? { ...it, math: Number(e.target.value) } : it)))} className="w-full px-3 py-2 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 space-y-2">
          <div className="text-xs text-[var(--ink-3)]">SAT Superscore</div>
          <div className="text-5xl font-extrabold font-mono text-[var(--primary)]">{bestRW + bestMath}</div>
          <div className="text-xs font-mono text-[var(--ink-2)]">Best R&amp;W: {bestRW} · Best Math: {bestMath}</div>
        </div>
      </div>
    );
  }

  if (tool.mode === "yks-net") {
    const tytNet = Math.max(0, tyt.c - tyt.w / 4);
    const aytNet = Math.max(0, ayt.c - ayt.w / 4);
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[var(--ink-3)] mb-1">TYT Correct</label>
              <input type="number" min={0} max={120} value={tyt.c} onChange={(e) => setTyt((p) => ({ ...p, c: Number(e.target.value) }))} className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
            </div>
            <div>
              <label className="block text-xs text-[var(--ink-3)] mb-1">TYT Wrong</label>
              <input type="number" min={0} max={120} value={tyt.w} onChange={(e) => setTyt((p) => ({ ...p, w: Number(e.target.value) }))} className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
            </div>
            <div>
              <label className="block text-xs text-[var(--ink-3)] mb-1">AYT Correct</label>
              <input type="number" min={0} max={80} value={ayt.c} onChange={(e) => setAyt((p) => ({ ...p, c: Number(e.target.value) }))} className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
            </div>
            <div>
              <label className="block text-xs text-[var(--ink-3)] mb-1">AYT Wrong</label>
              <input type="number" min={0} max={80} value={ayt.w} onChange={(e) => setAyt((p) => ({ ...p, w: Number(e.target.value) }))} className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 space-y-3">
          <div className="text-xs text-[var(--ink-3)]">Total Net (TYT + AYT)</div>
          <div className="text-4xl font-extrabold font-mono text-[var(--primary)]">{(tytNet + aytNet).toFixed(2)}</div>
          <div className="text-xs font-mono text-[var(--ink-2)]">TYT Net: {tytNet.toFixed(2)} · AYT Net: {aytNet.toFixed(2)}</div>
        </div>
      </div>
    );
  }

  if (tool.mode === "countdown") {
    const target = new Date(tool.targetDate || "2027-06-19");
    const daysLeft = Math.max(0, Math.ceil((target.getTime() - Date.now()) / 86400000));
    return (
      <div className="text-center py-6 space-y-4">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] py-10 px-6">
          <div className="font-mono text-6xl font-extrabold text-[var(--primary)]">{daysLeft}</div>
          <div className="text-sm font-medium text-[var(--ink-2)] mt-2">days until estimated exam ({tool.targetDate})</div>
        </div>
        <p className="text-xs text-[var(--ink-3)]">
          Approx. {(daysLeft / 7).toFixed(1)} weeks remaining — plan weekly mock tests and revision blocks steadily.
        </p>
      </div>
    );
  }

  if (tool.mode === "checklist") {
    const list = tool.checklist || [];
    const done = checks.filter(Boolean).length;
    const pct = list.length ? Math.round((done / list.length) * 100) : 0;
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          {list.map((item, i) => (
            <label key={item} className="flex items-start gap-3 p-3.5 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] cursor-pointer hover:border-[var(--primary)] transition">
              <input
                type="checkbox"
                checked={Boolean(checks[i])}
                onChange={(e) => setChecks((prev) => prev.map((c, idx) => (idx === i ? e.target.checked : c)))}
                className="mt-0.5 accent-[#364230] dark:accent-[#E4BD62]"
              />
              <span className="text-sm text-[var(--ink)]">{item}</span>
            </label>
          ))}
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--primary-soft)] p-4 flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-[var(--ink)]">Readiness: {done} / {list.length} criteria checked</span>
          <span className="font-mono text-lg font-extrabold text-[var(--primary)]">{pct}%</span>
        </div>
      </div>
    );
  }

  const out = computeFormulaResult(tool.id, vals);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
      <div className="space-y-3.5">
        {(tool.inputs || []).map((inp) => (
          <div key={inp.key}>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1">{inp.label}</label>
            <input
              type="number"
              min={inp.min}
              max={inp.max}
              step={inp.step || 1}
              value={vals[inp.key] ?? inp.defaultValue}
              onChange={(e) => setVals((prev) => ({ ...prev, [inp.key]: Number(e.target.value) }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
            />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 space-y-4">
        <div>
          <div className="text-xs text-[var(--ink-3)]">{out.mainLabel}</div>
          <div className="text-4xl font-extrabold font-mono text-[var(--primary)] mt-1">{out.mainValue}</div>
        </div>
        {out.details.filter(([k]) => Boolean(k)).length > 0 && (
          <div className="divide-y divide-[var(--line)] text-sm">
            {out.details.map(([k, v]) => (
              <div key={k} className="flex justify-between py-2 gap-2">
                <span className="text-[var(--ink-3)]">{k}</span>
                {v && <span className="font-mono font-semibold text-[var(--ink)]">{v}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
