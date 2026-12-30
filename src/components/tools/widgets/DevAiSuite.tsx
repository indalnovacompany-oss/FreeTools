"use client";

import { useState, useMemo } from "react";
import { Copy, Check, ArrowLeftRight } from "lucide-react";

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = (txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return { copied, copy };
}

/* ── 1. LLM Token Estimator (heuristic, clearly labeled) ─────────────────── */
function estimateTokens(text: string): number {
  if (!text.trim()) return 0;
  // Rough GPT/Claude-style estimate (~4 chars/token for English prose, denser for symbols/code)
  const words = text.trim().split(/\s+/).length;
  const chars = text.length;
  const symbols = (text.match(/[{}()[\].,;:<>!=+\-/*\\|&^%$#@~`"']/g) || []).length;
  return Math.max(words, Math.ceil((chars + symbols * 1.1) / 4));
}

/* ── 2. cURL parser ──────────────────────────────────────────────────────── */
interface ParsedCurl {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string;
}

function parseCurl(raw: string): ParsedCurl {
  const clean = raw.replace(/\\\r?\n/g, " ").trim();
  const tokens: string[] = [];
  const re = /'([^']*)'|"((?:\\.|[^"\\])*)"|(\S+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(clean)) !== null) {
    tokens.push(m[1] ?? (m[2] !== undefined ? m[2].replace(/\\"/g, '"') : m[3]));
  }
  let method = "GET";
  let url = "";
  const headers: Record<string, string> = {};
  let body = "";
  let explicitMethod = false;

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (tok === "curl") continue;
    if ((tok === "-X" || tok === "--request") && tokens[i + 1]) {
      method = tokens[++i].toUpperCase();
      explicitMethod = true;
    } else if ((tok === "-H" || tok === "--header") && tokens[i + 1]) {
      const h = tokens[++i];
      const idx = h.indexOf(":");
      if (idx > 0) headers[h.slice(0, idx).trim()] = h.slice(idx + 1).trim();
    } else if ((tok === "-d" || tok === "--data" || tok === "--data-raw" || tok === "--data-binary") && tokens[i + 1]) {
      body = tokens[++i];
      if (!explicitMethod) method = "POST";
    } else if ((tok === "-u" || tok === "--user") && tokens[i + 1]) {
      const creds = tokens[++i];
      headers["Authorization"] = `Basic ${typeof btoa === "function" ? btoa(creds) : creds}`;
    } else if (/^https?:\/\//i.test(tok) && !url) {
      url = tok;
    }
  }
  return { method, url: url || "https://api.example.com/v1/items", headers, body };
}

function curlToLang(p: ParsedCurl, lang: "fetch" | "axios" | "python" | "go" | "php"): string {
  const hasHeaders = Object.keys(p.headers).length > 0;
  const isJson = p.body && (() => { try { JSON.parse(p.body); return true; } catch { return false; } })();

  if (lang === "fetch") {
    const opts: string[] = [`  method: "${p.method}"`];
    if (hasHeaders) opts.push(`  headers: ${JSON.stringify(p.headers, null, 4).replace(/\n/g, "\n  ")}`);
    if (p.body) opts.push(`  body: ${isJson ? `JSON.stringify(${p.body})` : JSON.stringify(p.body)}`);
    return `const response = await fetch("${p.url}", {\n${opts.join(",\n")}\n});\nconst data = await response.json();\nconsole.log(data);`;
  }
  if (lang === "axios") {
    const parts: string[] = [`  method: "${p.method.toLowerCase()}"`, `  url: "${p.url}"`];
    if (hasHeaders) parts.push(`  headers: ${JSON.stringify(p.headers, null, 4).replace(/\n/g, "\n  ")}`);
    if (p.body) parts.push(`  data: ${isJson ? p.body : JSON.stringify(p.body)}`);
    return `import axios from "axios";\n\nconst { data } = await axios({\n${parts.join(",\n")}\n});\nconsole.log(data);`;
  }
  if (lang === "python") {
    const lines = ["import requests", ""];
    if (hasHeaders) lines.push(`headers = ${JSON.stringify(p.headers, null, 4)}`);
    if (p.body && isJson) lines.push(`payload = ${p.body}`);
    else if (p.body) lines.push(`data = ${JSON.stringify(p.body)}`);
    const args = [`"${p.url}"`];
    if (hasHeaders) args.push("headers=headers");
    if (p.body && isJson) args.push("json=payload");
    else if (p.body) args.push("data=data");
    lines.push(`response = requests.${p.method.toLowerCase()}(${args.join(", ")})`);
    lines.push("print(response.json())");
    return lines.join("\n");
  }
  if (lang === "go") {
    const hdrLines = Object.entries(p.headers).map(([k, v]) => `\treq.Header.Set("${k}", "${v}")`).join("\n");
    const bodyDecl = p.body ? `\tpayload := strings.NewReader(${JSON.stringify(p.body)})\n\treq, err := http.NewRequest("${p.method}", "${p.url}", payload)` : `\treq, err := http.NewRequest("${p.method}", "${p.url}", nil)`;
    return `package main\n\nimport (\n\t"fmt"\n\t"io"\n\t"net/http"\n${p.body ? '\t"strings"\n' : ""})\n\nfunc main() {\n${bodyDecl}\n\tif err != nil { panic(err) }\n${hdrLines ? hdrLines + "\n" : ""}\tres, err := http.DefaultClient.Do(req)\n\tif err != nil { panic(err) }\n\tdefer res.Body.Close()\n\tbody, _ := io.ReadAll(res.Body)\n\tfmt.Println(string(body))\n}`;
  }
  const hdrArr = Object.entries(p.headers).map(([k, v]) => `    "${k}: ${v}"`).join(",\n");
  return `<?php\n$ch = curl_init("${p.url}");\ncurl_setopt($ch, CURLOPT_RETURNTRANSFER, true);\ncurl_setopt($ch, CURLOPT_CUSTOMREQUEST, "${p.method}");\n${hdrArr ? `curl_setopt($ch, CURLOPT_HTTPHEADER, [\n${hdrArr}\n]);\n` : ""}${p.body ? `curl_setopt($ch, CURLOPT_POSTFIELDS, '${p.body.replace(/'/g, "\\'")}');\n` : ""}$response = curl_exec($ch);\ncurl_close($ch);\necho $response;`;
}

/* ── 3 & 4. JSON Schema Converters ───────────────────────────────────────── */
const cap = (s: string) => s.replace(/[^a-zA-Z0-9]+(.)?/g, (_, c) => (c ? c.toUpperCase() : "")).replace(/^[a-z]/, (c) => c.toUpperCase()) || "Item";
const goField = (s: string) => cap(s).replace(/Id$/, "ID").replace(/Url$/, "URL");

function jsonToTs(val: unknown, name = "Root", out: string[] = []): string {
  if (Array.isArray(val)) {
    const itemType = val.length > 0 ? tsType(val[0], `${name}Item`, out) : "unknown";
    return `${itemType}[]`;
  }
  if (val && typeof val === "object") {
    const lines = Object.entries(val as Record<string, unknown>).map(([k, v]) => {
      const safeKey = /^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k);
      return `  ${safeKey}: ${tsType(v, cap(k), out)};`;
    });
    out.push(`export interface ${name} {\n${lines.join("\n")}\n}`);
    return name;
  }
  return typeof val === "string" || typeof val === "number" || typeof val === "boolean" ? typeof val : "null";
}
function tsType(v: unknown, name: string, out: string[]): string {
  if (v === null) return "null";
  if (Array.isArray(v)) return v.length ? `${tsType(v[0], name, out)}[]` : "unknown[]";
  if (typeof v === "object") return jsonToTs(v, name, out);
  return typeof v;
}

function jsonToZod(v: unknown, indent = 0): string {
  const pad = "  ".repeat(indent);
  if (v === null) return "z.null()";
  if (typeof v === "string") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "z.string().email()" : /^https?:\/\//.test(v) ? "z.string().url()" : "z.string()";
  if (typeof v === "number") return Number.isInteger(v) ? "z.number().int()" : "z.number()";
  if (typeof v === "boolean") return "z.boolean()";
  if (Array.isArray(v)) return v.length ? `z.array(${jsonToZod(v[0], indent)})` : "z.array(z.unknown())";
  if (typeof v === "object") {
    const entries = Object.entries(v as Record<string, unknown>).map(([k, val]) => `${pad}  ${/^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${jsonToZod(val, indent + 1)},`);
    return `z.object({\n${entries.join("\n")}\n${pad}})`;
  }
  return "z.unknown()";
}

function jsonToGo(val: unknown, name = "Root", out: string[] = []): string {
  if (val && typeof val === "object" && !Array.isArray(val)) {
    const lines = Object.entries(val as Record<string, unknown>).map(([k, v]) => `\t${goField(k)} ${goType(v, goField(k), out)} \`json:"${k}"\``);
    out.push(`type ${name} struct {\n${lines.join("\n")}\n}`);
    return name;
  }
  return goType(val, name, out);
}
function goType(v: unknown, name: string, out: string[]): string {
  if (v === null) return "any";
  if (typeof v === "string") return "string";
  if (typeof v === "number") return Number.isInteger(v) ? "int" : "float64";
  if (typeof v === "boolean") return "bool";
  if (Array.isArray(v)) return v.length ? `[]${goType(v[0], name, out)}` : "[]any";
  return jsonToGo(v, name, out);
}

function jsonToPydantic(val: unknown, name = "Root", out: string[] = []): string {
  if (val && typeof val === "object" && !Array.isArray(val)) {
    const lines = Object.entries(val as Record<string, unknown>).map(([k, v]) => `    ${k.replace(/[^a-zA-Z0-9_]/g, "_")}: ${pyType(v, cap(k), out)}`);
    out.push(`class ${name}(BaseModel):\n${lines.length ? lines.join("\n") : "    pass"}`);
    return name;
  }
  return pyType(val, name, out);
}
function pyType(v: unknown, name: string, out: string[]): string {
  if (v === null) return "Optional[Any] = None";
  if (typeof v === "string") return "str";
  if (typeof v === "number") return Number.isInteger(v) ? "int" : "float";
  if (typeof v === "boolean") return "bool";
  if (Array.isArray(v)) return v.length ? `list[${pyType(v[0], name, out)}]` : "list[Any]";
  return jsonToPydantic(v, name, out);
}

/* ── 5. Tailwind ↔ CSS lookup ────────────────────────────────────────────── */
const TW_MAP: Record<string, string> = {
  flex: "display: flex;",
  "inline-flex": "display: inline-flex;",
  grid: "display: grid;",
  block: "display: block;",
  "inline-block": "display: inline-block;",
  hidden: "display: none;",
  "flex-col": "flex-direction: column;",
  "flex-row": "flex-direction: row;",
  "flex-wrap": "flex-wrap: wrap;",
  "items-center": "align-items: center;",
  "items-start": "align-items: flex-start;",
  "items-end": "align-items: flex-end;",
  "justify-center": "justify-content: center;",
  "justify-between": "justify-content: space-between;",
  "justify-start": "justify-content: flex-start;",
  "justify-end": "justify-content: flex-end;",
  relative: "position: relative;",
  absolute: "position: absolute;",
  fixed: "position: fixed;",
  sticky: "position: sticky;",
  "w-full": "width: 100%;",
  "h-full": "height: 100%;",
  "min-h-screen": "min-height: 100vh;",
  "max-w-full": "max-width: 100%;",
  rounded: "border-radius: 0.25rem;",
  "rounded-md": "border-radius: 0.375rem;",
  "rounded-lg": "border-radius: 0.5rem;",
  "rounded-xl": "border-radius: 0.75rem;",
  "rounded-2xl": "border-radius: 1rem;",
  "rounded-full": "border-radius: 9999px;",
  "font-normal": "font-weight: 400;",
  "font-medium": "font-weight: 500;",
  "font-semibold": "font-weight: 600;",
  "font-bold": "font-weight: 700;",
  "font-extrabold": "font-weight: 800;",
  "text-xs": "font-size: 0.75rem; line-height: 1rem;",
  "text-sm": "font-size: 0.875rem; line-height: 1.25rem;",
  "text-base": "font-size: 1rem; line-height: 1.5rem;",
  "text-lg": "font-size: 1.125rem; line-height: 1.75rem;",
  "text-xl": "font-size: 1.25rem; line-height: 1.75rem;",
  "text-2xl": "font-size: 1.5rem; line-height: 2rem;",
  "text-3xl": "font-size: 1.875rem; line-height: 2.25rem;",
  "text-center": "text-align: center;",
  "text-left": "text-align: left;",
  "text-right": "text-align: right;",
  "text-white": "color: #ffffff;",
  "text-black": "color: #000000;",
  "bg-white": "background-color: #ffffff;",
  "bg-black": "background-color: #000000;",
  "bg-transparent": "background-color: transparent;",
  border: "border-width: 1px;",
  "shadow-sm": "box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);",
  shadow: "box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);",
  "shadow-md": "box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);",
  "shadow-lg": "box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);",
  "overflow-hidden": "overflow: hidden;",
  "overflow-auto": "overflow: auto;",
  "cursor-pointer": "cursor: pointer;",
  "transition": "transition-property: all; transition-duration: 150ms;",
  "mx-auto": "margin-left: auto; margin-right: auto;",
  truncate: "overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",
};

function twToCss(input: string): string {
  const classes = input.trim().split(/\s+/).filter(Boolean);
  const rules: string[] = [];
  const unknown: string[] = [];
  for (const cls of classes) {
    if (TW_MAP[cls]) {
      rules.push(`  ${TW_MAP[cls]}`);
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = cls.match(/^(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap)-(\d+(?:\.\d+)?)$/))) {
      const rem = `${Number(m[2]) * 0.25}rem`;
      const prop: Record<string, string[]> = {
        p: ["padding"], px: ["padding-left", "padding-right"], py: ["padding-top", "padding-bottom"],
        pt: ["padding-top"], pb: ["padding-bottom"], pl: ["padding-left"], pr: ["padding-right"],
        m: ["margin"], mx: ["margin-left", "margin-right"], my: ["margin-top", "margin-bottom"],
        mt: ["margin-top"], mb: ["margin-bottom"], ml: ["margin-left"], mr: ["margin-right"],
        gap: ["gap"],
      };
      for (const p of prop[m[1]]) rules.push(`  ${p}: ${rem};`);
    } else if ((m = cls.match(/^grid-cols-(\d+)$/))) {
      rules.push(`  grid-template-columns: repeat(${m[1]}, minmax(0, 1fr));`);
    } else if ((m = cls.match(/^opacity-(\d+)$/))) {
      rules.push(`  opacity: ${Number(m[1]) / 100};`);
    } else if ((m = cls.match(/^z-(\d+)$/))) {
      rules.push(`  z-index: ${m[1]};`);
    } else {
      unknown.push(cls);
    }
  }
  let out = `.element {\n${rules.join("\n")}\n}`;
  if (unknown.length) out += `\n\n/* Unmapped classes (add manually or check Tailwind v3/v4 docs):\n   ${unknown.join(" ")} */`;
  return out;
}

function cssToTw(input: string): string {
  const rev: Record<string, string> = {};
  for (const [tw, css] of Object.entries(TW_MAP)) {
    rev[css.replace(/\s+/g, " ").replace(/;$/, "").trim().toLowerCase()] = tw;
  }
  const decls = input.replace(/[^{]*\{|\}/g, "").split(";").map((d) => d.trim()).filter(Boolean);
  const out: string[] = [];
  for (const decl of decls) {
    const key = decl.replace(/\s+/g, " ").toLowerCase();
    if (rev[key]) { out.push(rev[key]); continue; }
    const m = key.match(/^(padding|margin|gap):\s*(\d+(?:\.\d+)?)(rem|px)$/);
    if (m) {
      const rem = m[3] === "px" ? Number(m[2]) / 16 : Number(m[2]);
      const step = Math.round(rem * 4 * 2) / 2;
      const prefix = m[1] === "padding" ? "p" : m[1] === "margin" ? "m" : "gap";
      out.push(`${prefix}-${step}`);
    } else {
      out.push(`/* ${decl} */`);
    }
  }
  return out.join(" ");
}

export function DevAiSuite({ toolId }: { toolId: string }) {
  const { copied, copy } = useCopy();

  // Token & Cost
  const [tokText, setTokText] = useState("Paste your system prompt, code file, or user message here to estimate token count and API cost across OpenAI, Claude, and Gemini.");
  const [inPrice, setInPrice] = useState(2.5);
  const [outPrice, setOutPrice] = useState(10);
  const [expectedOut, setExpectedOut] = useState(500);

  // cURL
  const [curlIn, setCurlIn] = useState(`curl -X POST "https://api.example.com/v1/users" \\\n  -H "Authorization: Bearer YOUR_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d '{"name":"Aarav","role":"developer"}'`);
  const [curlLang, setCurlLang] = useState<"fetch" | "axios" | "python" | "go" | "php">("fetch");

  // JSON schema
  const [jsonIn, setJsonIn] = useState(`{\n  "id": 101,\n  "name": "iLove Free Tool",\n  "url": "https://ilovefreetool.in",\n  "active": true,\n  "rating": 4.9,\n  "tags": ["pdf", "dev", "free"],\n  "owner": {\n    "email": "hello@example.com",\n    "verified": true\n  }\n}`);
  const [rootName, setRootName] = useState("ApiResponse");
  const [schemaMode, setSchemaMode] = useState<"ts" | "zod" | "go" | "pydantic">(
    toolId === "json-to-go-pydantic" ? "go" : "ts"
  );

  // Tailwind
  const [twDir, setTwDir] = useState<"tw2css" | "css2tw">("tw2css");
  const [twIn, setTwIn] = useState("flex items-center justify-between gap-4 p-6 rounded-2xl bg-white shadow-md");

  // Prompt formatter
  const [pfRole, setPfRole] = useState("Senior software engineer");
  const [pfTask, setPfTask] = useState("Review this code for bugs, edge cases, and performance improvements.");
  const [pfFile, setPfFile] = useState("src/utils/calc.ts");
  const [pfLang, setPfLang] = useState("ts");
  const [pfCode, setPfCode] = useState("export function add(a: number, b: number) {\n  return a + b;\n}");
  const [pfFormat, setPfFormat] = useState<"markdown" | "xml">("markdown");

  const tokenCount = useMemo(() => estimateTokens(tokText), [tokText]);

  if (toolId === "llm-token-cost") {
    const inCost = (tokenCount / 1_000_000) * inPrice;
    const outCost = (expectedOut / 1_000_000) * outPrice;
    const total = inCost + outCost;
    const words = tokText.trim() ? tokText.trim().split(/\s+/).length : 0;
    return (
      <div className="space-y-5">
        <textarea
          rows={6}
          value={tokText}
          onChange={(e) => setTokText(e.target.value)}
          placeholder="Paste prompt, article, or code..."
          className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs sm:text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs text-[var(--ink-3)] mb-1">Input $ / 1M tokens</label>
            <input type="number" step="0.1" min={0} value={inPrice} onChange={(e) => setInPrice(Math.max(0, Number(e.target.value)))} className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
          </div>
          <div>
            <label className="block text-xs text-[var(--ink-3)] mb-1">Output $ / 1M tokens</label>
            <input type="number" step="0.1" min={0} value={outPrice} onChange={(e) => setOutPrice(Math.max(0, Number(e.target.value)))} className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
          </div>
          <div>
            <label className="block text-xs text-[var(--ink-3)] mb-1">Est. Output Tokens</label>
            <input type="number" step="50" min={0} value={expectedOut} onChange={(e) => setExpectedOut(Math.max(0, Number(e.target.value)))} className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            ["Est. Input Tokens", tokenCount.toLocaleString()],
            ["Words / Chars", `${words} / ${tokText.length}`],
            ["Est. Input Cost", `$${inCost.toFixed(6)}`],
            ["Est. Total Cost", `$${total.toFixed(6)}`],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 min-w-0 overflow-hidden">
              <div className="text-xs text-[var(--ink-3)]">{k}</div>
              <div className="font-mono text-lg font-bold text-[var(--primary)] mt-1 break-all">{v}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-[var(--ink-3)]">
          Approximate heuristic estimate only. Tokenizers and API prices change — enter your model&apos;s current pricing per 1M tokens above (OpenAI, Anthropic, or Google pricing page).
        </p>
      </div>
    );
  }

  if (toolId === "curl-to-code") {
    const parsed = parseCurl(curlIn);
    const out = curlToLang(parsed, curlLang);
    return (
      <div className="space-y-4">
        <textarea rows={5} value={curlIn} onChange={(e) => setCurlIn(e.target.value)} className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs sm:text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
        <div className="flex flex-wrap gap-1.5">
          {([["fetch", "JS Fetch"], ["axios", "Axios"], ["python", "Python"], ["go", "Go"], ["php", "PHP"]] as const).map(([id, lbl]) => (
            <button key={id} type="button" onClick={() => setCurlLang(id)} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${curlLang === id ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)] text-[var(--ink-2)]"}`}>
              {lbl}
            </button>
          ))}
          <button type="button" onClick={() => copy(out)} className="ms-auto btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 font-mono text-xs sm:text-sm text-[var(--ink)] overflow-x-auto">{out}</pre>
      </div>
    );
  }

  if (toolId === "json-to-ts-zod" || toolId === "json-to-go-pydantic") {
    let out = "";
    let err = "";
    try {
      const parsed = JSON.parse(jsonIn);
      const safeRoot = cap(rootName || "Root");
      if (schemaMode === "ts") {
        const defs: string[] = [];
        const t = jsonToTs(parsed, safeRoot, defs);
        out = defs.length ? defs.join("\n\n") : `export type ${safeRoot} = ${t};`;
      } else if (schemaMode === "zod") {
        out = `import { z } from "zod";\n\nexport const ${safeRoot}Schema = ${jsonToZod(parsed)};\nexport type ${safeRoot} = z.infer<typeof ${safeRoot}Schema>;`;
      } else if (schemaMode === "go") {
        const defs: string[] = [];
        jsonToGo(parsed, safeRoot, defs);
        out = defs.join("\n\n") || `type ${safeRoot} any`;
      } else {
        const defs: string[] = [];
        jsonToPydantic(parsed, safeRoot, defs);
        out = `from typing import Any, Optional\nfrom pydantic import BaseModel\n\n${defs.join("\n\n")}`;
      }
    } catch (e) {
      err = e instanceof Error ? e.message : "Invalid JSON";
    }
    const modes = toolId === "json-to-go-pydantic"
      ? ([["go", "Go Struct"], ["pydantic", "Python Pydantic"]] as const)
      : ([["ts", "TypeScript"], ["zod", "Zod Schema"]] as const);
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {modes.map(([id, lbl]) => (
            <button key={id} type="button" onClick={() => setSchemaMode(id)} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${schemaMode === id ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)] text-[var(--ink-2)]"}`}>
              {lbl}
            </button>
          ))}
          <input type="text" value={rootName} onChange={(e) => setRootName(e.target.value)} placeholder="Root type name" className="px-3 py-1.5 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs w-36" />
          <button type="button" onClick={() => copy(out)} disabled={!out} className="ms-auto btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40">
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea rows={11} value={jsonIn} onChange={(e) => setJsonIn(e.target.value)} className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3.5 overflow-x-auto">
            {err ? <p className="text-xs text-rose-500 font-mono">{err}</p> : <pre className="font-mono text-xs text-[var(--ink)] whitespace-pre">{out}</pre>}
          </div>
        </div>
      </div>
    );
  }

  if (toolId === "tailwind-css-converter") {
    const out = twDir === "tw2css" ? twToCss(twIn) : cssToTw(twIn);
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => { setTwDir("tw2css"); setTwIn("flex items-center justify-between gap-4 p-6 rounded-2xl bg-white shadow-md"); }} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${twDir === "tw2css" ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>Tailwind → CSS</button>
          <button type="button" onClick={() => { setTwDir("css2tw"); setTwIn("display: flex;\nalign-items: center;\njustify-content: space-between;\npadding: 1.5rem;\nborder-radius: 1rem;"); }} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${twDir === "css2tw" ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>CSS → Tailwind</button>
          <button type="button" onClick={() => copy(out)} className="ms-auto btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
            <ArrowLeftRight className="w-3.5 h-3.5" /> {copied ? "Copied" : "Copy Output"}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea rows={7} value={twIn} onChange={(e) => setTwIn(e.target.value)} className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
          <pre className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3.5 font-mono text-xs text-[var(--ink)] overflow-x-auto whitespace-pre-wrap">{out}</pre>
        </div>
      </div>
    );
  }

  // LLM Prompt & Code Formatter
  const formatted =
    pfFormat === "xml"
      ? `<role>${pfRole}</role>\n<task>${pfTask}</task>\n<file path="${pfFile}">\n${pfCode}\n</file>\n<instructions>Respond clearly with concise code examples and explain any edge cases.</instructions>`
      : `### Role\n${pfRole}\n\n### Task\n${pfTask}\n\n### File: \`${pfFile}\`\n\`\`\`${pfLang}\n${pfCode}\n\`\`\`\n\n### Output Format\nRespond concisely with updated code and bullet-point reasoning.`;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input type="text" value={pfRole} onChange={(e) => setPfRole(e.target.value)} placeholder="Role" className="px-3.5 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm" />
        <div className="flex gap-2">
          <input type="text" value={pfFile} onChange={(e) => setPfFile(e.target.value)} placeholder="File path" className="flex-1 min-w-0 px-3.5 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs" />
          <input type="text" value={pfLang} onChange={(e) => setPfLang(e.target.value)} placeholder="lang" className="w-16 px-2.5 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs" />
        </div>
      </div>
      <input type="text" value={pfTask} onChange={(e) => setPfTask(e.target.value)} placeholder="What should the AI do?" className="w-full px-3.5 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm" />
      <textarea rows={5} value={pfCode} onChange={(e) => setPfCode(e.target.value)} className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs" />
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setPfFormat("markdown")} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${pfFormat === "markdown" ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>Markdown</button>
        <button type="button" onClick={() => setPfFormat("xml")} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${pfFormat === "xml" ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>XML Tags (Claude)</button>
        <span className="text-xs font-mono text-[var(--ink-3)] ms-2">~{estimateTokens(formatted)} tokens</span>
        <button type="button" onClick={() => copy(formatted)} className="ms-auto btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
          {copied ? "Copied" : "Copy Prompt"}
        </button>
      </div>
      <pre className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 font-mono text-xs text-[var(--ink)] overflow-x-auto whitespace-pre-wrap">{formatted}</pre>
    </div>
  );
}
