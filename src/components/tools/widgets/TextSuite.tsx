"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

function mapUnicode(text: string, upperStart: number, lowerStart: number): string {
  return [...text]
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(upperStart + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(lowerStart + (code - 97));
      return ch;
    })
    .join("");
}

const FONT_STYLES = [
  { name: "Bold Script", transform: (s: string) => mapUnicode(s, 0x1d4d0, 0x1d4ea) },
  { name: "Bold Sans", transform: (s: string) => mapUnicode(s, 0x1d5d4, 0x1d5ee) },
  { name: "Italic Serif", transform: (s: string) => mapUnicode(s, 0x1d434, 0x1d44e) },
  { name: "Double-Struck", transform: (s: string) => mapUnicode(s, 0x1d538, 0x1d552) },
  { name: "Gothic Fraktur", transform: (s: string) => mapUnicode(s, 0x1d56c, 0x1d586) },
  { name: "Monospace", transform: (s: string) => mapUnicode(s, 0x1d670, 0x1d68a) },
  { name: "Spaced", transform: (s: string) => [...s].join(" ") },
];

const LOREM_PARAS = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.",
  "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
  "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue.",
  "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Proin pharetra nonummy pede. Mauris et orci.",
];

export function TextSuite({ toolId }: { toolId: string }) {
  const [text, setText] = useState(
    toolId === "remove-duplicates" || toolId === "sort-lines"
      ? "Banana\nApple\nMango\nApple\nCherry\nBanana"
      : toolId === "fancy-font"
      ? "iLove Free Tool"
      : "Paste or type your text here to get started."
  );
  const [find, setFind] = useState("text");
  const [replaceWith, setReplaceWith] = useState("words");
  const [caseSens, setCaseSens] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string>("");
  const [count, setCount] = useState(3);

  const copy = (val: string, key = "main") => {
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1400);
  };

  if (toolId === "fancy-font") {
    return (
      <div className="space-y-4">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your name or bio..."
          className="w-full px-4 py-3 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-base text-[var(--ink)] outline-none focus:border-[var(--primary)]"
        />
        <div className="rounded-2xl border border-[var(--line)] divide-y divide-[var(--line)] overflow-hidden">
          {FONT_STYLES.map((st) => {
            const out = st.transform(text || "Preview");
            return (
              <div key={st.name} className="flex items-center justify-between gap-4 px-4 py-3 bg-[var(--surface)]">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[var(--ink-3)]">{st.name}</div>
                  <div className="text-lg text-[var(--ink)] truncate">{out}</div>
                </div>
                <button type="button" onClick={() => copy(out, st.name)} className="btn-primary shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
                  {copiedKey === st.name ? "Copied" : "Copy"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (toolId === "lorem-ipsum") {
    const out = Array.from({ length: count }, (_, i) => LOREM_PARAS[i % LOREM_PARAS.length]).join("\n\n");
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-sm">
            <span className="text-[var(--ink-2)]">Paragraphs:</span>
            <input type="range" min={1} max={10} value={count} onChange={(e) => setCount(Number(e.target.value))} className="accent-[#364230] dark:accent-[#E4BD62]" />
            <span className="font-mono font-bold text-[var(--ink)]">{count}</span>
          </div>
          <button type="button" onClick={() => copy(out)} className="btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">
            {copiedKey === "main" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedKey === "main" ? "Copied" : "Copy Text"}
          </button>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-5 text-sm text-[var(--ink-2)] leading-relaxed whitespace-pre-line max-h-96 overflow-y-auto">
          {out}
        </div>
      </div>
    );
  }

  if (toolId === "word-counter") {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const noSpaces = text.replace(/\s/g, "").length;
    const sentences = text.trim() ? text.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
    const paragraphs = text.trim() ? text.split(/\n+/).filter((p) => p.trim()).length : 0;
    const readMin = Math.max(1, Math.ceil(words / 200));
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {[
            ["Words", words],
            ["Chars", chars],
            ["No spaces", noSpaces],
            ["Sentences", sentences],
            ["Paragraphs", paragraphs],
            ["Read time", `${words ? readMin : 0}m`],
          ].map(([k, v]) => (
            <div key={String(k)} className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3 text-center">
              <div className="font-mono text-xl font-bold text-[var(--primary)]">{v}</div>
              <div className="text-[11px] text-[var(--ink-3)]">{k}</div>
            </div>
          ))}
        </div>
        <textarea rows={9} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-4 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
      </div>
    );
  }

  if (toolId === "case-converter") {
    const toTitle = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
    const toSentence = (s: string) => s.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase());
    const toCamel = (s: string) =>
      s.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase());
    const toSnake = (s: string) =>
      s.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    return (
      <div className="space-y-4">
        <textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-4 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
        <div className="flex flex-wrap gap-2">
          {[
            ["UPPERCASE", () => setText(text.toUpperCase())],
            ["lowercase", () => setText(text.toLowerCase())],
            ["Title Case", () => setText(toTitle(text))],
            ["Sentence case", () => setText(toSentence(text))],
            ["camelCase", () => setText(toCamel(text))],
            ["snake_case", () => setText(toSnake(text))],
          ].map(([lbl, fn]) => (
            <button key={String(lbl)} type="button" onClick={fn as () => void} className="px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] hover:border-[var(--primary)] text-xs font-semibold text-[var(--ink)] cursor-pointer">
              {String(lbl)}
            </button>
          ))}
          <button type="button" onClick={() => copy(text)} className="btn-primary ms-auto px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">
            {copiedKey === "main" ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    );
  }

  if (toolId === "remove-duplicates") {
    const lines = text.split("\n");
    const seen = new Set<string>();
    const unique = lines.filter((l) => {
      const key = caseSens ? l : l.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    const removed = lines.length - unique.length;
    return (
      <div className="space-y-4">
        <textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-4 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-xs text-[var(--ink-2)] cursor-pointer">
            <input type="checkbox" checked={caseSens} onChange={(e) => setCaseSens(e.target.checked)} className="accent-[#364230]" />
            Case sensitive
          </label>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--ink-3)]">{removed} duplicate(s) found</span>
            <button type="button" onClick={() => setText(unique.join("\n"))} className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">
              Remove Duplicates
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (toolId === "sort-lines") {
    const apply = (fn: (arr: string[]) => string[]) => setText(fn(text.split("\n")).join("\n"));
    return (
      <div className="space-y-4">
        <textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-4 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => apply((a) => [...a].sort((x, y) => x.localeCompare(y)))} className="px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-semibold cursor-pointer">A → Z</button>
          <button type="button" onClick={() => apply((a) => [...a].sort((x, y) => y.localeCompare(x)))} className="px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-semibold cursor-pointer">Z → A</button>
          <button type="button" onClick={() => apply((a) => [...a].sort((x, y) => parseFloat(x) - parseFloat(y)))} className="px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-semibold cursor-pointer">Numeric</button>
          <button type="button" onClick={() => apply((a) => [...a].sort((x, y) => x.length - y.length))} className="px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-semibold cursor-pointer">Shortest</button>
          <button type="button" onClick={() => apply((a) => [...a].reverse())} className="px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-semibold cursor-pointer">Reverse</button>
          <button type="button" onClick={() => copy(text)} className="btn-primary ms-auto px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">{copiedKey === "main" ? "Copied" : "Copy"}</button>
        </div>
      </div>
    );
  }

  // Find & Replace
  const escaped = find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matches = find ? (text.match(new RegExp(escaped, caseSens ? "g" : "gi")) || []).length : 0;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input type="text" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Find..." className="px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)]" />
        <input type="text" value={replaceWith} onChange={(e) => setReplaceWith(e.target.value)} placeholder="Replace with..." className="px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)]" />
      </div>
      <textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-4 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-xs text-[var(--ink-2)] cursor-pointer">
          <input type="checkbox" checked={caseSens} onChange={(e) => setCaseSens(e.target.checked)} className="accent-[#364230]" />
          Case sensitive ({matches} matches)
        </label>
        <button
          type="button"
          onClick={() => {
            if (find) setText(text.replace(new RegExp(escaped, caseSens ? "g" : "gi"), replaceWith));
          }}
          className="btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
        >
          Replace All
        </button>
      </div>
    </div>
  );
}
