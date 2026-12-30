"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = (txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return { copied, copy };
}

/* ── JSON structural diff ────────────────────────────────────────────────── */
interface DiffEntry { path: string; kind: "added" | "removed" | "changed"; before?: string; after?: string; }

function diffJson(a: unknown, b: unknown, path = "$", out: DiffEntry[] = []): DiffEntry[] {
  if (Object.is(a, b)) return out;
  if (typeof a !== typeof b || a === null || b === null || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) {
    out.push({ path, kind: "changed", before: JSON.stringify(a), after: JSON.stringify(b) });
    return out;
  }
  const objA = a as Record<string, unknown>;
  const objB = b as Record<string, unknown>;
  const keys = Array.from(new Set([...Object.keys(objA), ...Object.keys(objB)]));
  for (const k of keys) {
    const p = Array.isArray(a) ? `${path}[${k}]` : `${path}.${k}`;
    if (!(k in objA)) out.push({ path: p, kind: "added", after: JSON.stringify(objB[k]) });
    else if (!(k in objB)) out.push({ path: p, kind: "removed", before: JSON.stringify(objA[k]) });
    else diffJson(objA[k], objB[k], p, out);
  }
  return out;
}

/* ── JWT base64url decode ────────────────────────────────────────────────── */
function decodeB64Url(part: string): string {
  const padded = part.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(part.length / 4) * 4, "=");
  const bin = atob(padded);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

/* ── XML → JSON using browser DOMParser ──────────────────────────────────── */
function xmlNodeToObj(node: Element): unknown {
  const obj: Record<string, unknown> = {};
  if (node.attributes.length > 0) {
    const attrs: Record<string, string> = {};
    Array.from(node.attributes).forEach((at) => (attrs[at.name] = at.value));
    obj["@attributes"] = attrs;
  }
  const children = Array.from(node.children);
  if (children.length === 0) {
    const txt = (node.textContent || "").trim();
    return Object.keys(obj).length ? { ...obj, "#text": txt } : txt;
  }
  for (const ch of children) {
    const val = xmlNodeToObj(ch);
    if (ch.tagName in obj) {
      obj[ch.tagName] = Array.isArray(obj[ch.tagName]) ? [...(obj[ch.tagName] as unknown[]), val] : [obj[ch.tagName], val];
    } else {
      obj[ch.tagName] = val;
    }
  }
  return obj;
}

/* ── Minimal safe YAML subset parser (flat/nested maps & lists) ──────────── */
function parseScalar(raw: string): unknown {
  const s = raw.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) return s.slice(1, -1);
  if (s === "true") return true;
  if (s === "false") return false;
  if (s === "null" || s === "~") return null;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  return s;
}

function simpleYamlToObj(text: string): unknown {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith("#"));
  const root: Record<string, unknown> = {};
  const stack: { indent: number; target: Record<string, unknown> | unknown[]; lastKey?: string }[] = [{ indent: -1, target: root }];

  for (const line of lines) {
    const indent = line.search(/\S/);
    const trimmed = line.trim();
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) stack.pop();
    const top = stack[stack.length - 1];

    if (trimmed.startsWith("- ")) {
      const val = parseScalar(trimmed.slice(2));
      if (!Array.isArray(top.target) && top.lastKey) {
        const arr: unknown[] = [];
        (top.target as Record<string, unknown>)[top.lastKey] = arr;
        stack.push({ indent, target: arr });
        arr.push(val);
      } else if (Array.isArray(top.target)) {
        top.target.push(val);
      }
      continue;
    }

    const idx = trimmed.indexOf(":");
    if (idx > 0 && !Array.isArray(top.target)) {
      const k = trimmed.slice(0, idx).trim();
      const rest = trimmed.slice(idx + 1).trim();
      if (rest === "") {
        const child: Record<string, unknown> = {};
        top.target[k] = child;
        top.lastKey = k;
        stack.push({ indent, target: child });
      } else {
        top.target[k] = parseScalar(rest);
        top.lastKey = k;
      }
    }
  }
  return root;
}

function objToYaml(val: unknown, indent = 0): string {
  const pad = "  ".repeat(indent);
  if (val === null) return "null";
  if (typeof val !== "object") return typeof val === "string" && /[:#\n]/.test(val) ? JSON.stringify(val) : String(val);
  if (Array.isArray(val)) return val.map((v) => `${pad}- ${typeof v === "object" && v !== null ? "\n" + objToYaml(v, indent + 1) : objToYaml(v, 0)}`).join("\n");
  return Object.entries(val as Record<string, unknown>).map(([k, v]) =>
    typeof v === "object" && v !== null ? `${pad}${k}:\n${objToYaml(v, indent + 1)}` : `${pad}${k}: ${objToYaml(v, 0)}`
  ).join("\n");
}

/* ── RFC-friendly CSV parser ─────────────────────────────────────────────── */
function parseCsv(raw: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQ = false;
  for (let i = 0; i < raw.length; i++) {
    const c = raw[i];
    if (c === '"') {
      if (inQ && raw[i + 1] === '"') { cell += '"'; i++; }
      else inQ = !inQ;
    } else if (c === "," && !inQ) { row.push(cell); cell = ""; }
    else if ((c === "\n" || c === "\r") && !inQ) {
      if (c === "\r" && raw[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some((x) => x !== "")) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x !== "")) rows.push(row);
  return rows;
}

export function DevDataSuite({ toolId }: { toolId: string }) {
  const { copied, copy } = useCopy();

  // JSON diff
  const [jsonA, setJsonA] = useState('{\n  "name": "iLove Free Tool",\n  "version": "1.0",\n  "free": true\n}');
  const [jsonB, setJsonB] = useState('{\n  "name": "iLove Free Tool",\n  "version": "2.0",\n  "free": true,\n  "tools": 118\n}');

  // JWT
  const [jwt, setJwt] = useState("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlNhbXBsZSBVc2VyIiwicm9sZSI6ImRldiIsImlhdCI6MTczNTUyMDAwMCwiZXhwIjoxODkzNDU2MDAwfQ.signature_placeholder");

  // XML / YAML
  const [xyMode, setXyMode] = useState<"xml2json" | "yaml2json" | "json2yaml">("xml2json");
  const [xyIn, setXyIn] = useState(`<user id="1">\n  <name>Aarav</name>\n  <role>Engineer</role>\n</user>`);

  // CSV
  const [csvIn, setCsvIn] = useState("id,name,city,score\n1,Aarav,Mumbai,92\n2,Meera,Delhi,88\n3,Rohan,Bengaluru,95");
  const [csvMode, setCsvMode] = useState<"json" | "sql">("json");
  const [tableName, setTableName] = useState("users");

  if (toolId === "json-diff") {
    let diffs: DiffEntry[] = [];
    let err = "";
    try {
      diffs = diffJson(JSON.parse(jsonA), JSON.parse(jsonB));
    } catch (e) {
      err = e instanceof Error ? e.message : "Invalid JSON";
    }
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1">JSON A (Original)</label>
            <textarea rows={8} value={jsonA} onChange={(e) => setJsonA(e.target.value)} className="w-full p-3 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1">JSON B (Modified)</label>
            <textarea rows={8} value={jsonB} onChange={(e) => setJsonB(e.target.value)} className="w-full p-3 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs" />
          </div>
        </div>
        {err ? (
          <p className="text-xs text-rose-500 font-mono">{err}</p>
        ) : diffs.length === 0 ? (
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 text-sm text-[#586A4D] dark:text-[#C2CFAB] font-medium">
            No differences — both JSON objects are structurally identical.
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--line)] divide-y divide-[var(--line)] overflow-hidden text-xs font-mono">
            {diffs.map((d, i) => (
              <div key={i} className="p-3 bg-[var(--surface)] flex flex-col sm:flex-row sm:items-center gap-2">
                <span className={`px-2 py-0.5 rounded font-bold uppercase w-fit ${d.kind === "added" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : d.kind === "removed" ? "bg-rose-500/15 text-rose-700 dark:text-rose-300" : "bg-amber-500/15 text-amber-800 dark:text-amber-300"}`}>
                  {d.kind}
                </span>
                <span className="font-semibold text-[var(--ink)]">{d.path}</span>
                <span className="text-[var(--ink-3)] sm:ms-auto break-all">
                  {d.kind === "changed" ? `${d.before} → ${d.after}` : d.kind === "added" ? d.after : d.before}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (toolId === "jwt-decoder") {
    const parts = jwt.trim().split(".");
    let header = "";
    let payload = "";
    let expNote = "";
    let err = "";
    if (parts.length !== 3) {
      err = "A JWT must have 3 dot-separated parts (header.payload.signature).";
    } else {
      try {
        header = JSON.stringify(JSON.parse(decodeB64Url(parts[0])), null, 2);
        const pObj = JSON.parse(decodeB64Url(parts[1]));
        payload = JSON.stringify(pObj, null, 2);
        if (typeof pObj.exp === "number") {
          const expMs = pObj.exp * 1000;
          expNote = expMs > Date.now()
            ? `Expires ${new Date(expMs).toLocaleString()} (valid date)`
            : `Expired ${new Date(expMs).toLocaleString()}`;
        }
      } catch {
        err = "Could not base64url decode JWT header or payload.";
      }
    }
    return (
      <div className="space-y-4">
        <textarea rows={3} value={jwt} onChange={(e) => setJwt(e.target.value)} placeholder="Paste JWT token..." className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs break-all outline-none focus:border-[var(--primary)]" />
        {err ? <p className="text-xs text-rose-500">{err}</p> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 space-y-2">
              <div className="flex justify-between text-xs font-semibold text-[var(--ink-3)]"><span>Header</span><button type="button" onClick={() => copy(header)} className="text-[var(--primary)] cursor-pointer">{copied ? "Copied" : "Copy"}</button></div>
              <pre className="font-mono text-xs text-[var(--ink)] overflow-x-auto">{header}</pre>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 space-y-2">
              <div className="flex justify-between text-xs font-semibold text-[var(--ink-3)]"><span>Payload</span><button type="button" onClick={() => copy(payload)} className="text-[var(--primary)] cursor-pointer">Copy</button></div>
              <pre className="font-mono text-xs text-[var(--ink)] overflow-x-auto">{payload}</pre>
              {expNote && <p className="text-[11px] font-mono text-[var(--ink-2)] pt-1 border-t border-[var(--line)]">{expNote}</p>}
            </div>
          </div>
        )}
        <p className="text-xs text-[var(--ink-3)]">
          Decodes locally in your browser. Note: decoding inspects claims only — it does not verify the cryptographic signature. Never paste live production secrets unnecessarily.
        </p>
      </div>
    );
  }

  if (toolId === "xml-yaml-to-json") {
    let out = "";
    let err = "";
    try {
      if (xyMode === "xml2json") {
        const doc = new DOMParser().parseFromString(xyIn, "application/xml");
        const pe = doc.querySelector("parsererror");
        if (pe) throw new Error("Invalid XML syntax.");
        const root = doc.documentElement;
        out = JSON.stringify({ [root.tagName]: xmlNodeToObj(root) }, null, 2);
      } else if (xyMode === "yaml2json") {
        out = JSON.stringify(simpleYamlToObj(xyIn), null, 2);
      } else {
        out = objToYaml(JSON.parse(xyIn));
      }
    } catch (e) {
      err = e instanceof Error ? e.message : "Conversion failed";
    }
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {([
            ["xml2json", "XML → JSON", `<user id="1">\n  <name>Aarav</name>\n  <role>Engineer</role>\n</user>`],
            ["yaml2json", "YAML → JSON", `name: iLove Free Tool\nversion: 2\ntags:\n  - dev\n  - pdf\nserver:\n  region: bom1`],
            ["json2yaml", "JSON → YAML", `{\n  "name": "iLove Free Tool",\n  "free": true,\n  "tags": ["dev", "pdf"]\n}`],
          ] as const).map(([id, lbl, sample]) => (
            <button key={id} type="button" onClick={() => { setXyMode(id); setXyIn(sample); }} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${xyMode === id ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>
              {lbl}
            </button>
          ))}
          <button type="button" onClick={() => copy(out)} disabled={!out} className="ms-auto btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40">
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea rows={9} value={xyIn} onChange={(e) => setXyIn(e.target.value)} className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs" />
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3.5 overflow-x-auto">
            {err ? <p className="text-xs text-rose-500 font-mono">{err}</p> : <pre className="font-mono text-xs text-[var(--ink)]">{out}</pre>}
          </div>
        </div>
      </div>
    );
  }

  // CSV to JSON / SQL Insert
  const rows = parseCsv(csvIn);
  const headers = rows[0] || [];
  const dataRows = rows.slice(1);
  let out = "";
  if (csvMode === "json") {
    const objs = dataRows.map((r) => Object.fromEntries(headers.map((h, i) => [h.trim(), r[i] ?? ""])));
    out = JSON.stringify(objs, null, 2);
  } else {
    const tbl = tableName.replace(/[^a-zA-Z0-9_]/g, "") || "my_table";
    const cols = headers.map((h) => h.trim().replace(/[^a-zA-Z0-9_]/g, "_")).join(", ");
    out = dataRows.map((r) => {
      const vals = headers.map((_, i) => {
        const v = (r[i] ?? "").trim();
        return /^-?\d+(\.\d+)?$/.test(v) ? v : `'${v.replace(/'/g, "''")}'`;
      }).join(", ");
      return `INSERT INTO ${tbl} (${cols}) VALUES (${vals});`;
    }).join("\n");
  }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setCsvMode("json")} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${csvMode === "json" ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>JSON Array</button>
        <button type="button" onClick={() => setCsvMode("sql")} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${csvMode === "sql" ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>SQL INSERT</button>
        {csvMode === "sql" && <input type="text" value={tableName} onChange={(e) => setTableName(e.target.value)} placeholder="Table name" className="px-3 py-1.5 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs w-32" />}
        <button type="button" onClick={() => copy(out)} className="ms-auto btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">{copied ? "Copied" : "Copy"}</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea rows={9} value={csvIn} onChange={(e) => setCsvIn(e.target.value)} className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs" />
        <pre className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3.5 font-mono text-xs text-[var(--ink)] overflow-x-auto">{out}</pre>
      </div>
    </div>
  );
}
