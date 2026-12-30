"use client";

import { useState, useRef, useEffect } from "react";
import {
  Printer,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Minus,
  RemoveFormatting,
  Undo2,
  Redo2,
  Highlighter,
} from "lucide-react";

const TEXT_COLORS = [
  { label: "Ink", value: "#263022" },
  { label: "Pine", value: "#364230" },
  { label: "Blue", value: "#1D4ED8" },
  { label: "Crimson", value: "#B91C1C" },
  { label: "Gold", value: "#A16207" },
];

export function TextToPdfWidget() {
  const [title, setTitle] = useState("My Document");
  const [font, setFont] = useState<"sans" | "serif" | "mono">("sans");
  const [docSize, setDocSize] = useState<"sm" | "base" | "lg">("base");
  const [marginMode, setMarginMode] = useState<"compact" | "normal" | "spacious">("normal");
  const [stats, setStats] = useState({ words: 21, chars: 118 });
  const editorRef = useRef<HTMLDivElement>(null);

  const fontClass =
    font === "serif" ? "font-serif" : font === "mono" ? "font-mono" : "font-sans";
  const bodySizeClass =
    docSize === "sm" ? "text-[13px]" : docSize === "lg" ? "text-[17px]" : "text-[15px]";
  const padClass =
    marginMode === "compact"
      ? "p-4 sm:p-5"
      : marginMode === "spacious"
        ? "p-7 sm:p-10"
        : "p-5 sm:p-7";

  const syncStats = () => {
    const raw = editorRef.current?.innerText || "";
    const trimmed = raw.trim();
    setStats({
      words: trimmed ? trimmed.split(/\s+/).length : 0,
      chars: raw.replace(/\n$/, "").length,
    });
  };

  useEffect(() => {
    if (editorRef.current && !editorRef.current.innerHTML.trim()) {
      editorRef.current.innerHTML =
        "<p>Type or paste your notes here. Select any text to apply <strong>Bold</strong>, <em>Italic</em>, <u>Underline</u>, headings, lists, colors, or alignment.</p><p>Click <strong>Save / Print PDF</strong> below and choose <em>Save as PDF</em> in your browser print dialog.</p>";
      syncStats();
    }
  }, []);

  const exec = (cmd: string, value?: string) => {
    editorRef.current?.focus();
    try {
      document.execCommand(cmd, false, value);
    } catch {
      // ignore unsupported command
    }
    syncStats();
  };

  const applyBlock = (tag: string) => {
    editorRef.current?.focus();
    try {
      document.execCommand("formatBlock", false, tag);
    } catch {
      // ignore
    }
    syncStats();
  };

  const applyFontSize = (val: string) => {
    editorRef.current?.focus();
    try {
      document.execCommand("fontSize", false, val);
    } catch {
      // ignore
    }
    syncStats();
  };

  const toolBtn =
    "w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface)] border border-transparent hover:border-[var(--line)] transition cursor-pointer shrink-0";

  const keepFocus = (e: React.MouseEvent) => e.preventDefault();

  return (
    <div className="space-y-4">
      {/* Top Row: Font family, base size, margins, stats */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 no-print">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--line)] gap-1">
            {(["sans", "serif", "mono"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFont(f)}
                className={`px-3 py-1 rounded-lg text-xs font-medium capitalize cursor-pointer ${
                  font === f
                    ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm"
                    : "text-[var(--ink-3)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--line)] gap-1">
            {([
              ["sm", "Small"],
              ["base", "Medium"],
              ["lg", "Large"],
            ] as const).map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setDocSize(id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                  docSize === id
                    ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm"
                    : "text-[var(--ink-3)]"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <select
            aria-label="Page padding"
            value={marginMode}
            onChange={(e) => setMarginMode(e.target.value as "compact" | "normal" | "spacious")}
            className="px-2.5 py-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--ink-2)] outline-none cursor-pointer"
          >
            <option value="compact">Margins: Compact</option>
            <option value="normal">Margins: Normal</option>
            <option value="spacious">Margins: Spacious</option>
          </select>
        </div>

        <span className="font-mono text-xs text-[var(--ink-3)]">
          {stats.words} words · {stats.chars} chars
        </span>
      </div>

      {/* Rich Formatting Toolbar */}
      <div className="no-print rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-2 flex flex-wrap items-center gap-1">
        {/* Heading / Paragraph Block Style */}
        <select
          aria-label="Text style"
          defaultValue="p"
          onChange={(e) => {
            applyBlock(e.target.value);
          }}
          className="h-8 px-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-xs font-medium text-[var(--ink)] outline-none cursor-pointer me-1"
        >
          <option value="p">Paragraph</option>
          <option value="h1">Heading 1</option>
          <option value="h2">Heading 2</option>
          <option value="h3">Heading 3</option>
          <option value="blockquote">Quote</option>
        </select>

        {/* Selection Font Size */}
        <select
          aria-label="Selection font size"
          defaultValue="3"
          onChange={(e) => applyFontSize(e.target.value)}
          className="h-8 px-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-xs font-medium text-[var(--ink)] outline-none cursor-pointer me-1"
        >
          <option value="1">Tiny</option>
          <option value="2">Small</option>
          <option value="3">Normal</option>
          <option value="4">Large</option>
          <option value="5">XL</option>
          <option value="6">XXL</option>
        </select>

        <span className="w-px h-5 bg-[var(--line)] mx-1 hidden sm:block" />

        {/* Inline Styles: Bold, Italic, Underline, Strikethrough */}
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("bold")} className={toolBtn} title="Bold (Ctrl+B)" aria-label="Bold">
          <Bold className="w-4 h-4" />
        </button>
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("italic")} className={toolBtn} title="Italic (Ctrl+I)" aria-label="Italic">
          <Italic className="w-4 h-4" />
        </button>
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("underline")} className={toolBtn} title="Underline (Ctrl+U)" aria-label="Underline">
          <Underline className="w-4 h-4" />
        </button>
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("strikeThrough")} className={toolBtn} title="Strikethrough" aria-label="Strikethrough">
          <Strikethrough className="w-4 h-4" />
        </button>
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("hiliteColor", "#FBF3DC")} className={toolBtn} title="Highlight yellow" aria-label="Highlight">
          <Highlighter className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-[var(--line)] mx-1 hidden sm:block" />

        {/* Text Alignment */}
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("justifyLeft")} className={toolBtn} title="Align Left" aria-label="Align Left">
          <AlignLeft className="w-4 h-4" />
        </button>
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("justifyCenter")} className={toolBtn} title="Align Center" aria-label="Align Center">
          <AlignCenter className="w-4 h-4" />
        </button>
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("justifyRight")} className={toolBtn} title="Align Right" aria-label="Align Right">
          <AlignRight className="w-4 h-4" />
        </button>
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("justifyFull")} className={toolBtn} title="Justify" aria-label="Justify">
          <AlignJustify className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-[var(--line)] mx-1 hidden sm:block" />

        {/* Lists & Divider */}
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("insertUnorderedList")} className={toolBtn} title="Bullet List" aria-label="Bullet List">
          <List className="w-4 h-4" />
        </button>
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("insertOrderedList")} className={toolBtn} title="Numbered List" aria-label="Numbered List">
          <ListOrdered className="w-4 h-4" />
        </button>
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("insertHorizontalRule")} className={toolBtn} title="Insert divider line" aria-label="Insert divider">
          <Minus className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-[var(--line)] mx-1 hidden sm:block" />

        {/* Color Swatches */}
        <div className="inline-flex items-center gap-1 px-1">
          {TEXT_COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              onMouseDown={keepFocus}
              onClick={() => exec("foreColor", c.value)}
              title={`Color: ${c.label}`}
              aria-label={`Text color ${c.label}`}
              className="w-5 h-5 rounded-full border border-black/15 hover:scale-110 transition cursor-pointer shrink-0"
              style={{ backgroundColor: c.value }}
            />
          ))}
        </div>

        <span className="w-px h-5 bg-[var(--line)] mx-1 hidden sm:block" />

        {/* Clear / Undo / Redo */}
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("removeFormat")} className={toolBtn} title="Clear Formatting" aria-label="Clear Formatting">
          <RemoveFormatting className="w-4 h-4" />
        </button>
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("undo")} className={toolBtn} title="Undo" aria-label="Undo">
          <Undo2 className="w-4 h-4" />
        </button>
        <button type="button" onMouseDown={keepFocus} onClick={() => exec("redo")} className={toolBtn} title="Redo" aria-label="Redo">
          <Redo2 className="w-4 h-4" />
        </button>
      </div>

      {/* Document Canvas (printed cleanly via window.print()) */}
      <div className={`print-area rounded-2xl border border-[var(--line)] bg-[var(--surface)] space-y-4 ${padClass}`}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Document title..."
          className={`w-full text-2xl sm:text-3xl font-bold bg-transparent outline-none text-[var(--ink)] border-b border-[var(--line)] pb-2.5 ${fontClass}`}
        />

        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={syncStats}
          className={`min-h-[300px] outline-none leading-relaxed text-[var(--ink-2)] ${fontClass} ${bodySizeClass} [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-[var(--ink)] [&_h1]:mt-4 [&_h1]:mb-2 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[var(--ink)] [&_h2]:mt-3.5 [&_h2]:mb-2 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[var(--ink)] [&_h3]:mt-3 [&_h3]:mb-1.5 [&_p]:my-2 [&_ul]:list-disc [&_ul]:ps-6 [&_ul]:my-2 [&_ol]:list-decimal [&_ol]:ps-6 [&_ol]:my-2 [&_li]:my-0.5 [&_blockquote]:border-s-4 [&_blockquote]:border-[var(--primary)] [&_blockquote]:ps-4 [&_blockquote]:italic [&_blockquote]:my-3 [&_hr]:my-4 [&_hr]:border-[var(--line)]`}
        />
      </div>

      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Save / Print PDF
        </button>
        <p className="text-xs text-[var(--ink-3)]">
          Tip: Select text first, then click Heading, Size, Bold, Italic, Underline, or Color.
        </p>
      </div>
    </div>
  );
}
