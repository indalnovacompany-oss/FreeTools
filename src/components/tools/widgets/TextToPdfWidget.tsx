"use client";

import { useState } from "react";
import { Printer } from "lucide-react";

export function TextToPdfWidget() {
  const [title, setTitle] = useState("My Document");
  const [font, setFont] = useState<"sans" | "serif" | "mono">("sans");
  const [body, setBody] = useState(
    "Type or paste your notes here.\n\nClick Save PDF below and choose 'Save as PDF' in your browser's print dialog."
  );

  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  const fontClass = font === "serif" ? "font-serif" : font === "mono" ? "font-mono" : "font-sans";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--line)] gap-1">
          {(["sans", "serif", "mono"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFont(f)}
              className={`px-3.5 py-1 rounded-lg text-xs font-medium capitalize cursor-pointer ${
                font === f ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm" : "text-[var(--ink-3)]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-[var(--ink-3)]">
          {words} words · {body.length} chars
        </span>
      </div>

      <div className="print-area rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`w-full text-xl font-bold bg-transparent outline-none text-[var(--ink)] border-b border-[var(--line)] pb-2 ${fontClass}`}
        />
        <textarea
          rows={10}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className={`w-full bg-transparent outline-none text-sm leading-relaxed text-[var(--ink-2)] resize-y ${fontClass}`}
        />
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        className="btn-primary no-print inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
      >
        <Printer className="w-4 h-4" />
        Save / Print PDF
      </button>
    </div>
  );
}
