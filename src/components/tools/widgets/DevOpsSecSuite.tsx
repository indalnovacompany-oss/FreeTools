"use client";

import { useState, useEffect } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = (txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return { copied, copy };
}

/* ── Pure-JS MD5 (RFC 1321) ──────────────────────────────────────────────── */
function md5(str: string): string {
  const rot = (x: number, n: number) => (x << n) | (x >>> (32 - n));
  const add = (x: number, y: number) => (x + y) >>> 0;
  const utf8 = new TextEncoder().encode(str);
  const len = utf8.length;
  const paddedLen = (((len + 8) >> 6) + 1) << 6;
  const buf = new Uint8Array(paddedLen);
  buf.set(utf8);
  buf[len] = 0x80;
  const dv = new DataView(buf.buffer);
  dv.setUint32(paddedLen - 8, (len * 8) >>> 0, true);
  dv.setUint32(paddedLen - 4, Math.floor((len * 8) / 0x100000000), true);
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  const s = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0);
  for (let off = 0; off < paddedLen; off += 64) {
    const M = Array.from({ length: 16 }, (_, j) => dv.getUint32(off + j * 4, true));
    let A = a0, B = b0, C = c0, D = d0;
    for (let i = 0; i < 64; i++) {
      let F = 0, g = 0;
      if (i < 16) { F = (B & C) | (~B & D); g = i; }
      else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
      else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * i) % 16; }
      F = add(add(F, A), add(K[i], M[g]));
      A = D; D = C; C = B; B = add(B, rot(F, s[i]));
    }
    a0 = add(a0, A); b0 = add(b0, B); c0 = add(c0, C); d0 = add(d0, D);
  }
  return [a0, b0, c0, d0].map((v) => Array.from({ length: 4 }, (_, i) => ((v >>> (i * 8)) & 0xff).toString(16).padStart(2, "0")).join("")).join("");
}

/* ── ULID / NanoID / API Key generators ──────────────────────────────────── */
const CROCK = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function genUlid(): string {
  let t = Date.now(), timePart = "";
  for (let i = 0; i < 10; i++) { timePart = CROCK[t % 32] + timePart; t = Math.floor(t / 32); }
  const rand = new Uint8Array(16);
  crypto.getRandomValues(rand);
  let rPart = "";
  for (let i = 0; i < 16; i++) rPart += CROCK[rand[i] % 32];
  return timePart + rPart;
}
function genNanoId(len = 21): string {
  const alpha = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-";
  const arr = new Uint8Array(len);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => alpha[b % alpha.length]).join("");
}
function genApiKey(prefix: string): string {
  const arr = new Uint8Array(24);
  crypto.getRandomValues(arr);
  return `${prefix}${Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("")}`;
}

/* ── Cron explainer ──────────────────────────────────────────────────────── */
function explainCron(expr: string): string {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) return "Enter a valid 5-field cron expression (minute hour day-of-month month day-of-week).";
  const [min, hr, dom, mon, dow] = parts;
  if (expr.trim() === "* * * * *") return "Runs every minute.";
  if (min.startsWith("*/") && hr === "*" && dom === "*" && mon === "*" && dow === "*") return `Runs every ${min.slice(2)} minutes.`;
  if (min !== "*" && hr.startsWith("*/") && dom === "*" && mon === "*" && dow === "*") return `Runs at minute ${min} past every ${hr.slice(2)} hours.`;
  if (/^\d+$/.test(min) && /^\d+$/.test(hr) && dom === "*" && mon === "*" && dow === "*") return `Runs every day at ${hr.padStart(2, "0")}:${min.padStart(2, "0")}.`;
  return `Minute: ${min} · Hour: ${hr} · Day of month: ${dom} · Month: ${mon} · Day of week: ${dow}`;
}

/* ── SQL Formatter ───────────────────────────────────────────────────────── */
function formatSql(raw: string): string {
  const keywords = /\b(SELECT|FROM|WHERE|INNER JOIN|LEFT JOIN|RIGHT JOIN|FULL JOIN|JOIN|ON|GROUP BY|ORDER BY|HAVING|LIMIT|OFFSET|INSERT INTO|VALUES|UPDATE|SET|DELETE FROM|CREATE TABLE|AND|OR)\b/gi;
  return raw
    .replace(/\s+/g, " ")
    .trim()
    .replace(keywords, (m) => `\n${m.toUpperCase()}`)
    .replace(/^\n/, "")
    .replace(/\n(AND|OR)\b/g, "\n  $1");
}

/* ── Docker & .gitignore templates ───────────────────────────────────────── */
const STACKS: Record<string, { docker: string; gitignore: string }> = {
  nextjs: {
    docker: `FROM node:20-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:20-alpine\nWORKDIR /app\nENV NODE_ENV=production\nCOPY --from=builder /app ./\nEXPOSE 3000\nCMD ["npm", "start"]`,
    gitignore: `node_modules/\n.next/\nout/\n.env\n.env*.local\n*.log\n.DS_Store`,
  },
  python: {
    docker: `FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nEXPOSE 8000\nCMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
    gitignore: `__pycache__/\n*.py[cod]\n.venv/\nvenv/\n.env\n.pytest_cache/\n.DS_Store`,
  },
  go: {
    docker: `FROM golang:1.22-alpine AS builder\nWORKDIR /app\nCOPY go.* ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 go build -o server .\n\nFROM alpine:3.20\nWORKDIR /app\nCOPY --from=builder /app/server .\nEXPOSE 8080\nCMD ["./server"]`,
    gitignore: `bin/\n*.exe\n*.test\n.env\ncoverage.out\n.DS_Store`,
  },
  rust: {
    docker: `FROM rust:1.80-slim AS builder\nWORKDIR /app\nCOPY . .\nRUN cargo build --release\n\nFROM debian:bookworm-slim\nCOPY --from=builder /app/target/release/app /usr/local/bin/app\nCMD ["app"]`,
    gitignore: `/target\n.env\nCargo.lock\n.DS_Store`,
  },
  vite: {
    docker: `FROM node:20-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM nginx:alpine\nCOPY --from=builder /app/dist /usr/share/nginx/html\nEXPOSE 80`,
    gitignore: `node_modules/\ndist/\n.env\n.env.local\n*.log\n.DS_Store`,
  },
};

/* ── Pure-TS PEM X.509 basic inspector ───────────────────────────────────── */
function decodePemCert(pem: string): { fields: [string, string][]; error?: string } {
  try {
    const clean = pem.replace(/-----BEGIN [^-]+-----/, "").replace(/-----END [^-]+-----/, "").replace(/\s+/g, "");
    if (!clean) return { fields: [], error: "Paste a PEM certificate starting with -----BEGIN CERTIFICATE-----." };
    const bin = atob(clean);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const text = new TextDecoder("latin1").decode(bytes);
    // Extract readable ASCII UTCTime/GeneralizedTime dates & DN strings cleanly
    const dates = Array.from(text.matchAll(/\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(?:[01]\d|2[0-3])[0-5]\d[0-5]\dZ/g)).map((m) => {
      const s = m[0];
      const yr = Number(s.slice(0, 2));
      const fullYear = yr >= 50 ? 1900 + yr : 2000 + yr;
      return `${fullYear}-${s.slice(2, 4)}-${s.slice(4, 6)} ${s.slice(6, 8)}:${s.slice(8, 10)}:${s.slice(10, 12)} UTC`;
    });
    const cnMatches = Array.from(text.matchAll(/\x55\x04\x03.([\x20-\x7e]{2,64})/g)).map((m) => {
      const lenByte = text.charCodeAt(m.index! + 4);
      return text.slice(m.index! + 5, m.index! + 5 + lenByte).replace(/[^\x20-\x7e]/g, "");
    });
    const orgMatches = Array.from(text.matchAll(/\x55\x04\x0a.([\x20-\x7e]{2,64})/g)).map((m) => {
      const lenByte = text.charCodeAt(m.index! + 4);
      return text.slice(m.index! + 5, m.index! + 5 + lenByte).replace(/[^\x20-\x7e]/g, "");
    });
    const domains = Array.from(new Set(text.match(/(?:\*\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi) || []))
      .filter((d) => !/\.(crl|ocsp)$/i.test(d) && d.length <= 60)
      .slice(0, 12);

    const fields: [string, string][] = [
      ["Certificate Size", `${bytes.length} bytes (DER)`],
      ["Common Name(s)", cnMatches.length ? Array.from(new Set(cnMatches)).join(" · ") : "Not detected"],
      ["Organization(s)", orgMatches.length ? Array.from(new Set(orgMatches)).join(" · ") : "Not detected"],
      ["Valid From (approx)", dates[0] || "Not detected"],
      ["Valid Until (approx)", dates[1] || "Not detected"],
      ["Detected Hostnames", domains.length ? domains.join(", ") : "None detected"],
    ];
    return { fields };
  } catch {
    return { fields: [], error: "Invalid PEM Base64 data. Make sure you paste the full public certificate." };
  }
}

export function DevOpsSecSuite({ toolId }: { toolId: string }) {
  const { copied, copy } = useCopy();

  // Cron
  const [cron, setCron] = useState("0 9 * * 1-5");

  // SQL
  const [sqlIn, setSqlIn] = useState("select id, name, email from users left join orders on users.id = orders.user_id where users.active = 1 and orders.total > 100 order by users.created_at desc limit 20;");

  // Regex
  const [rgPattern, setRgPattern] = useState("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}");
  const [rgFlags, setRgFlags] = useState("gi");
  const [rgText, setRgText] = useState("Contact team@example.com or support@demo.org for testing regex.");

  // Chmod (r=4, w=2, x=1)
  const [perm, setPerm] = useState([7, 5, 5]);

  // Docker / gitignore
  const [stack, setStack] = useState("nextjs");

  // Unix timestamp
  const [nowSec, setNowSec] = useState(0);
  const [tsIn, setTsIn] = useState("1735520000");
  useEffect(() => {
    if (toolId !== "unix-timestamp") return;
    setNowSec(Math.floor(Date.now() / 1000));
    const id = setInterval(() => setNowSec(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(id);
  }, [toolId]);

  // Hash
  const [hashIn, setHashIn] = useState("iLove Free Tool");
  const [hashes, setHashes] = useState<Record<string, string>>({});
  useEffect(() => {
    if (toolId !== "hash-generator") return;
    let active = true;
    const run = async () => {
      const enc = new TextEncoder().encode(hashIn);
      const toHex = (buf: ArrayBuffer) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
      const [s1, s256, s384, s512] = await Promise.all([
        crypto.subtle.digest("SHA-1", enc),
        crypto.subtle.digest("SHA-256", enc),
        crypto.subtle.digest("SHA-384", enc),
        crypto.subtle.digest("SHA-512", enc),
      ]);
      if (active) setHashes({ MD5: md5(hashIn), "SHA-1": toHex(s1), "SHA-256": toHex(s256), "SHA-384": toHex(s384), "SHA-512": toHex(s512) });
    };
    run();
    return () => { active = false; };
  }, [toolId, hashIn]);

  // Bcrypt (lazy loaded)
  const [bcPass, setBcPass] = useState("MySecret123!");
  const [bcRounds, setBcRounds] = useState(10);
  const [bcHash, setBcHash] = useState("");
  const [bcCheckHash, setBcCheckHash] = useState("");
  const [bcResult, setBcResult] = useState<string>("");
  const [bcBusy, setBcBusy] = useState(false);

  // ULID / NanoID / API Key
  const [idKind, setIdKind] = useState<"ulid" | "nanoid" | "apikey">("ulid");
  const [idCount, setIdCount] = useState(5);
  const [idPrefix, setIdPrefix] = useState("sk_live_");
  const [ids, setIds] = useState<string[]>([]);
  const runGenIds = () => {
    const out = Array.from({ length: idCount }, () =>
      idKind === "ulid" ? genUlid() : idKind === "nanoid" ? genNanoId(21) : genApiKey(idPrefix)
    );
    setIds(out);
  };
  useEffect(() => {
    if (toolId === "ulid-nanoid-api-key") runGenIds();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toolId, idKind]);

  // SSL PEM
  const [pemIn, setPemIn] = useState("");

  if (toolId === "cron-explainer") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {[["* * * * *", "Every min"], ["*/15 * * * *", "Every 15m"], ["0 9 * * *", "Daily 9 AM"], ["0 9 * * 1-5", "Weekdays 9 AM"], ["0 0 1 * *", "Monthly"]].map(([val, lbl]) => (
            <button key={val} type="button" onClick={() => setCron(val)} className="px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--line)] bg-[var(--bg-subtle)] hover:border-[var(--primary)] cursor-pointer">{lbl}</button>
          ))}
        </div>
        <input value={cron} onChange={(e) => setCron(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-2xl font-bold text-center tracking-widest text-[var(--primary)]" />
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-5 text-sm font-medium text-[var(--ink)]">{explainCron(cron)}</div>
      </div>
    );
  }

  if (toolId === "sql-formatter") {
    const formatted = formatSql(sqlIn);
    return (
      <div className="space-y-4">
        <textarea rows={5} value={sqlIn} onChange={(e) => setSqlIn(e.target.value)} className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs sm:text-sm" />
        <div className="flex gap-2">
          <button type="button" onClick={() => setSqlIn(formatted)} className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">Format SQL</button>
          <button type="button" onClick={() => setSqlIn(sqlIn.replace(/\s+/g, " ").trim())} className="px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-semibold cursor-pointer">Minify</button>
          <button type="button" onClick={() => copy(sqlIn)} className="ms-auto px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold cursor-pointer">{copied ? "Copied" : "Copy"}</button>
        </div>
      </div>
    );
  }

  if (toolId === "regex-tester") {
    let matches: string[] = [];
    let err = "";
    try {
      const safeFlags = rgFlags.includes("g") ? rgFlags : `${rgFlags}g`;
      const re = new RegExp(rgPattern, safeFlags);
      matches = Array.from(rgText.matchAll(re)).map((m) => m[0]);
    } catch (e) {
      err = e instanceof Error ? e.message : "Invalid regex";
    }
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          <input value={rgPattern} onChange={(e) => setRgPattern(e.target.value)} placeholder="Pattern" className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
          <input value={rgFlags} onChange={(e) => setRgFlags(e.target.value.replace(/[^gimsuy]/g, ""))} placeholder="gi" className="w-16 px-3 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm text-center" />
        </div>
        <textarea rows={4} value={rgText} onChange={(e) => setRgText(e.target.value)} className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs sm:text-sm" />
        {err ? <p className="text-xs text-rose-500 font-mono">{err}</p> : (
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 space-y-2">
            <div className="text-xs font-semibold text-[var(--ink-3)]">{matches.length} match(es) found</div>
            <div className="flex flex-wrap gap-2">{matches.map((m, i) => <span key={i} className="px-2.5 py-1 rounded-lg bg-[var(--primary-soft)] text-[var(--primary)] font-mono text-xs font-bold">{m}</span>)}</div>
          </div>
        )}
      </div>
    );
  }

  if (toolId === "chmod-calculator") {
    const toggle = (idx: number, bit: number) => setPerm((p) => p.map((v, i) => (i === idx ? v ^ bit : v)));
    const octal = perm.join("");
    const sym = perm.map((v) => `${v & 4 ? "r" : "-"}${v & 2 ? "w" : "-"}${v & 1 ? "x" : "-"}`).join("");
    const cmd = `chmod ${octal} file.txt`;
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-3 gap-3">
          {["Owner", "Group", "Others"].map((role, idx) => (
            <div key={role} className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 space-y-2.5">
              <div className="text-xs font-bold text-[var(--ink)]">{role} ({perm[idx]})</div>
              {([[4, "Read (4)"], [2, "Write (2)"], [1, "Exec (1)"]] as const).map(([bit, lbl]) => (
                <label key={lbl} className="flex items-center gap-2 text-xs text-[var(--ink-2)] cursor-pointer">
                  <input type="checkbox" checked={Boolean(perm[idx] & bit)} onChange={() => toggle(idx, bit)} className="accent-[#364230]" />
                  {lbl}
                </label>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-5">
          <div>
            <div className="font-mono text-3xl font-extrabold text-[var(--primary)]">{octal} <span className="text-lg text-[var(--ink-2)] font-semibold ms-2">{sym}</span></div>
            <div className="font-mono text-xs text-[var(--ink-3)] mt-1">{cmd}</div>
          </div>
          <button type="button" onClick={() => copy(cmd)} className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">{copied ? "Copied" : "Copy Command"}</button>
        </div>
      </div>
    );
  }

  if (toolId === "docker-gitignore-gen") {
    const t = STACKS[stack];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {Object.keys(STACKS).map((k) => (
            <button key={k} type="button" onClick={() => setStack(k)} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase border cursor-pointer ${stack === k ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>{k}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 space-y-2">
            <div className="flex justify-between text-xs font-bold"><span>Dockerfile</span><button type="button" onClick={() => copy(t.docker)} className="text-[var(--primary)] cursor-pointer">Copy</button></div>
            <pre className="font-mono text-xs text-[var(--ink)] overflow-x-auto">{t.docker}</pre>
          </div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 space-y-2">
            <div className="flex justify-between text-xs font-bold"><span>.gitignore</span><button type="button" onClick={() => copy(t.gitignore)} className="text-[var(--primary)] cursor-pointer">{copied ? "Copied" : "Copy"}</button></div>
            <pre className="font-mono text-xs text-[var(--ink)] overflow-x-auto">{t.gitignore}</pre>
          </div>
        </div>
      </div>
    );
  }

  if (toolId === "unix-timestamp") {
    const n = Number(tsIn);
    const ms = Math.abs(n) > 1e11 ? n : n * 1000;
    const d = Number.isFinite(ms) ? new Date(ms) : null;
    const valid = d && !Number.isNaN(d.getTime());
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs text-[var(--ink-3)]">Current Unix Timestamp (seconds)</div>
            <div className="font-mono text-2xl font-extrabold text-[var(--primary)]">{nowSec || "—"}</div>
          </div>
          <button type="button" onClick={() => setTsIn(String(nowSec))} className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">Use Now</button>
        </div>
        <input type="number" value={tsIn} onChange={(e) => setTsIn(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-base" />
        {valid && d && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4"><div className="text-[var(--ink-3)]">ISO 8601 (UTC)</div><div className="font-bold text-[var(--ink)] mt-1">{d.toISOString()}</div></div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4"><div className="text-[var(--ink-3)]">Local Time</div><div className="font-bold text-[var(--ink)] mt-1">{d.toLocaleString()}</div></div>
          </div>
        )}
      </div>
    );
  }

  if (toolId === "hash-generator") {
    return (
      <div className="space-y-4">
        <textarea rows={3} value={hashIn} onChange={(e) => setHashIn(e.target.value)} placeholder="Type or paste text to hash..." className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
        <div className="space-y-2.5">
          {Object.entries(hashes).map(([algo, val]) => (
            <div key={algo} className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3.5 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[var(--ink-3)]">{algo}</div>
                <div className="font-mono text-xs text-[var(--ink)] break-all mt-0.5">{val}</div>
              </div>
              <button type="button" onClick={() => copy(val)} className="text-xs font-semibold text-[var(--primary)] shrink-0 cursor-pointer">Copy</button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (toolId === "bcrypt-tool") {
    const runHash = async () => {
      setBcBusy(true); setBcResult("");
      try {
        const bcrypt = (await import("bcryptjs")).default;
        const h = await bcrypt.hash(bcPass, bcRounds);
        setBcHash(h);
        setBcCheckHash(h);
      } finally { setBcBusy(false); }
    };
    const runVerify = async () => {
      setBcBusy(true);
      try {
        const bcrypt = (await import("bcryptjs")).default;
        const ok = await bcrypt.compare(bcPass, bcCheckHash.trim());
        setBcResult(ok ? "MATCH — password matches hash" : "NO MATCH — password does not match");
      } catch {
        setBcResult("Invalid bcrypt hash format.");
      } finally { setBcBusy(false); }
    };
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input value={bcPass} onChange={(e) => setBcPass(e.target.value)} placeholder="Password" className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
          <select value={bcRounds} onChange={(e) => setBcRounds(Number(e.target.value))} className="px-3 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-xs font-mono">
            {[6, 8, 10, 12].map((r) => <option key={r} value={r}>Cost rounds: {r}</option>)}
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={runHash} disabled={bcBusy} className="btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50">{bcBusy ? "Working..." : "Generate Bcrypt Hash"}</button>
          {bcHash && <button type="button" onClick={() => copy(bcHash)} className="px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-semibold cursor-pointer">{copied ? "Copied" : "Copy Hash"}</button>}
        </div>
        {bcHash && <pre className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3.5 font-mono text-xs break-all">{bcHash}</pre>}
        <div className="pt-3 border-t border-[var(--line)] space-y-2">
          <label className="block text-xs font-medium text-[var(--ink-3)]">Verify against hash</label>
          <div className="flex gap-2">
            <input value={bcCheckHash} onChange={(e) => setBcCheckHash(e.target.value)} placeholder="$2a$10$..." className="flex-1 min-w-0 px-3.5 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs" />
            <button type="button" onClick={runVerify} disabled={bcBusy || !bcCheckHash} className="px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold cursor-pointer">Verify</button>
          </div>
          {bcResult && <p className="text-xs font-semibold text-[var(--primary)]">{bcResult}</p>}
        </div>
      </div>
    );
  }

  if (toolId === "ulid-nanoid-api-key") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {([["ulid", "ULID"], ["nanoid", "NanoID"], ["apikey", "API Key"]] as const).map(([id, lbl]) => (
            <button key={id} type="button" onClick={() => setIdKind(id)} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${idKind === id ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>{lbl}</button>
          ))}
          {idKind === "apikey" && <input value={idPrefix} onChange={(e) => setIdPrefix(e.target.value)} placeholder="sk_live_" className="w-28 px-2.5 py-1.5 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs" />}
          <label className="text-xs text-[var(--ink-3)] flex items-center gap-2 ms-1">Count: {idCount}<input type="range" min={1} max={30} value={idCount} onChange={(e) => setIdCount(Number(e.target.value))} className="accent-[#364230] w-20" /></label>
          <button type="button" onClick={runGenIds} className="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"><RefreshCw className="w-3.5 h-3.5" /> Generate</button>
          <button type="button" onClick={() => copy(ids.join("\n"))} className="ms-auto px-3.5 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">{copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} Copy All</button>
        </div>
        <pre className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 font-mono text-xs sm:text-sm text-[var(--ink)] max-h-80 overflow-y-auto">{ids.join("\n")}</pre>
      </div>
    );
  }

  // SSL / PEM Certificate Decoder
  const decoded = pemIn.trim() ? decodePemCert(pemIn) : null;
  return (
    <div className="space-y-4">
      <textarea rows={7} value={pemIn} onChange={(e) => setPemIn(e.target.value)} placeholder="-----BEGIN CERTIFICATE-----&#10;Paste your public X.509 PEM certificate here...&#10;-----END CERTIFICATE-----" className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs" />
      {decoded?.error && <p className="text-xs text-rose-500">{decoded.error}</p>}
      {decoded && !decoded.error && (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] divide-y divide-[var(--line)] text-xs sm:text-sm">
          {decoded.fields.map(([k, v]) => (
            <div key={k} className="flex flex-col sm:flex-row sm:justify-between gap-1 px-4 py-3">
              <span className="text-[var(--ink-3)] font-medium shrink-0">{k}</span>
              <span className="font-mono font-semibold text-[var(--ink)] break-all sm:text-right">{v}</span>
            </div>
          ))}
        </div>
      )}
      <p className="text-xs text-[var(--ink-3)]">
        Inspects public PEM certificate metadata strictly in your browser. Never paste private keys (BEGIN PRIVATE KEY).
      </p>
    </div>
  );
}
