"use client";

import { useState, useRef, useEffect } from "react";
import { triggerBlobDownload, friendlyFileError } from "@/lib/download";
import { DownloadReadyBanner, type ReadyFile } from "@/components/tools/DownloadReadyBanner";
import {
  Printer,
  Download,
  Loader2,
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

type TextRun = {
  text: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strike: boolean;
  color: [number, number, number];
  highlight: boolean;
  sizeScale: number;
};

type BlockAlign = "left" | "center" | "right";
type ParsedBlock =
  | { type: "hr" }
  | {
      type: "h1" | "h2" | "h3" | "p" | "blockquote" | "li";
      prefix?: string;
      align: BlockAlign;
      runs: TextRun[];
    };

function parseCssColor(raw: string): [number, number, number] {
  const m = raw.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (m) return [Number(m[1]) / 255, Number(m[2]) / 255, Number(m[3]) / 255];
  const hex = raw.replace("#", "").trim();
  if (/^[0-9a-f]{6}$/i.test(hex)) {
    return [
      parseInt(hex.slice(0, 2), 16) / 255,
      parseInt(hex.slice(2, 4), 16) / 255,
      parseInt(hex.slice(4, 6), 16) / 255,
    ];
  }
  return [0.15, 0.19, 0.13];
}

function toWinAnsiSafe(text: string): { safe: string; stripped: boolean } {
  let stripped = false;
  const normalized = text
    .replace(/\u00a0/g, " ")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/\u2022/g, "•");
  let out = "";
  for (const ch of normalized) {
    const code = ch.charCodeAt(0);
    if (code === 0x2022 || (code >= 0x20 && code <= 0x7e) || (code >= 0xa0 && code <= 0xff)) {
      out += ch;
    } else {
      stripped = true;
    }
  }
  return { safe: out, stripped };
}

function collectRuns(
  node: Node,
  inherited: Omit<TextRun, "text">,
  out: TextRun[]
) {
  if (node.nodeType === Node.TEXT_NODE) {
    const txt = node.nodeValue || "";
    if (txt) out.push({ text: txt, ...inherited });
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  const el = node as HTMLElement;
  const tag = el.tagName.toLowerCase();
  if (tag === "br") {
    out.push({ text: "\n", ...inherited });
    return;
  }

  const next = { ...inherited };
  if (tag === "b" || tag === "strong") next.bold = true;
  if (tag === "i" || tag === "em") next.italic = true;
  if (tag === "u") next.underline = true;
  if (tag === "s" || tag === "strike" || tag === "del") next.strike = true;
  if (el.style.fontWeight === "bold" || Number(el.style.fontWeight) >= 600) next.bold = true;
  if (el.style.fontStyle === "italic") next.italic = true;
  if (el.style.textDecoration?.includes("underline")) next.underline = true;
  if (el.style.textDecoration?.includes("line-through")) next.strike = true;
  if (el.style.color) next.color = parseCssColor(el.style.color);
  if (el.getAttribute("color")) next.color = parseCssColor(el.getAttribute("color")!);
  if (el.style.backgroundColor && el.style.backgroundColor !== "transparent" && el.style.backgroundColor !== "rgba(0, 0, 0, 0)") {
    next.highlight = true;
  }
  const fontSizeAttr = el.getAttribute("size");
  if (fontSizeAttr) {
    const scaleMap: Record<string, number> = { "1": 0.78, "2": 0.88, "3": 1, "4": 1.2, "5": 1.45, "6": 1.75, "7": 2.1 };
    if (scaleMap[fontSizeAttr]) next.sizeScale = scaleMap[fontSizeAttr];
  }

  el.childNodes.forEach((child) => collectRuns(child, next, out));
}

function getAlign(el: HTMLElement): BlockAlign {
  const a = (el.style.textAlign || el.getAttribute("align") || "").toLowerCase();
  if (a === "center" || a === "right") return a;
  return "left";
}

function parseEditorBlocks(root: HTMLElement): ParsedBlock[] {
  const blocks: ParsedBlock[] = [];
  const baseStyle: Omit<TextRun, "text"> = {
    bold: false,
    italic: false,
    underline: false,
    strike: false,
    color: [0.15, 0.19, 0.13],
    highlight: false,
    sizeScale: 1,
  };

  const visit = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const txt = node.nodeValue || "";
      if (txt.trim()) blocks.push({ type: "p", align: "left", runs: [{ text: txt, ...baseStyle }] });
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as HTMLElement;
    const tag = el.tagName.toLowerCase();

    if (tag === "hr") {
      blocks.push({ type: "hr" });
      return;
    }
    if (tag === "ul" || tag === "ol") {
      let idx = 1;
      el.childNodes.forEach((child) => {
        if (child.nodeType === Node.ELEMENT_NODE && (child as HTMLElement).tagName.toLowerCase() === "li") {
          const liEl = child as HTMLElement;
          const runs: TextRun[] = [];
          collectRuns(liEl, baseStyle, runs);
          blocks.push({
            type: "li",
            prefix: tag === "ol" ? `${idx++}. ` : "• ",
            align: getAlign(liEl),
            runs,
          });
        }
      });
      return;
    }
    if (tag === "h1" || tag === "h2" || tag === "h3" || tag === "blockquote" || tag === "p" || tag === "div") {
      const hasBlockChild = Array.from(el.children).some((c) =>
        ["p", "div", "h1", "h2", "h3", "ul", "ol", "blockquote", "hr"].includes(c.tagName.toLowerCase())
      );
      if (hasBlockChild && tag === "div") {
        el.childNodes.forEach(visit);
        return;
      }
      const runs: TextRun[] = [];
      collectRuns(
        el,
        {
          ...baseStyle,
          bold: tag === "h1" || tag === "h2" || tag === "h3",
          italic: tag === "blockquote",
        },
        runs
      );
      blocks.push({
        type: tag === "div" ? "p" : tag,
        align: getAlign(el),
        runs,
      });
      return;
    }

    const runs: TextRun[] = [];
    collectRuns(el, baseStyle, runs);
    if (runs.length) blocks.push({ type: "p", align: "left", runs });
  };

  root.childNodes.forEach(visit);
  if (blocks.length === 0) blocks.push({ type: "p", align: "left", runs: [{ text: "", ...baseStyle }] });
  return blocks;
}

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
  const [downloading, setDownloading] = useState(false);
  const [dlNote, setDlNote] = useState("");
  const [readyFile, setReadyFile] = useState<ReadyFile | null>(null);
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

  const downloadPdf = async () => {
    if (!editorRef.current || downloading) return;
    setDownloading(true);
    setDlNote("");
    let hadUnsupportedChars = false;

    try {
      const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
      const doc = await PDFDocument.create();

      const fontPack =
        font === "serif"
          ? {
              reg: await doc.embedFont(StandardFonts.TimesRoman),
              bold: await doc.embedFont(StandardFonts.TimesRomanBold),
              italic: await doc.embedFont(StandardFonts.TimesRomanItalic),
              boldItalic: await doc.embedFont(StandardFonts.TimesRomanBoldItalic),
            }
          : font === "mono"
            ? {
                reg: await doc.embedFont(StandardFonts.Courier),
                bold: await doc.embedFont(StandardFonts.CourierBold),
                italic: await doc.embedFont(StandardFonts.CourierOblique),
                boldItalic: await doc.embedFont(StandardFonts.CourierBoldOblique),
              }
            : {
                reg: await doc.embedFont(StandardFonts.Helvetica),
                bold: await doc.embedFont(StandardFonts.HelveticaBold),
                italic: await doc.embedFont(StandardFonts.HelveticaOblique),
                boldItalic: await doc.embedFont(StandardFonts.HelveticaBoldOblique),
              };

      const pickFont = (b: boolean, i: boolean) =>
        b && i ? fontPack.boldItalic : b ? fontPack.bold : i ? fontPack.italic : fontPack.reg;

      const pageW = 595.28; // A4 pt
      const pageH = 841.89;
      const margin = marginMode === "compact" ? 36 : marginMode === "spacious" ? 72 : 52;
      const maxW = pageW - margin * 2;
      const baseSize = docSize === "sm" ? 10 : docSize === "lg" ? 13 : 11.5;

      let page = doc.addPage([pageW, pageH]);
      let y = pageH - margin;

      const ensureSpace = (needed: number) => {
        if (y - needed < margin) {
          page = doc.addPage([pageW, pageH]);
          y = pageH - margin;
        }
      };

      // Title
      const safeTitle = toWinAnsiSafe(title.trim() || "My Document");
      if (safeTitle.stripped) hadUnsupportedChars = true;
      const titleSize = baseSize + 9;
      const titleWords = safeTitle.safe.split(/\s+/).filter(Boolean);
      let titleLine = "";
      for (const w of titleWords) {
        const test = titleLine ? `${titleLine} ${w}` : w;
        if (fontPack.bold.widthOfTextAtSize(test, titleSize) > maxW && titleLine) {
          ensureSpace(titleSize * 1.35);
          page.drawText(titleLine, {
            x: margin,
            y: y - titleSize,
            size: titleSize,
            font: fontPack.bold,
            color: rgb(0.14, 0.18, 0.12),
          });
          y -= titleSize * 1.35;
          titleLine = w;
        } else {
          titleLine = test;
        }
      }
      if (titleLine) {
        ensureSpace(titleSize * 1.35);
        page.drawText(titleLine, {
          x: margin,
          y: y - titleSize,
          size: titleSize,
          font: fontPack.bold,
          color: rgb(0.14, 0.18, 0.12),
        });
        y -= titleSize * 1.35;
      }

      // Title divider
      y -= 4;
      page.drawLine({
        start: { x: margin, y },
        end: { x: pageW - margin, y },
        thickness: 0.75,
        color: rgb(0.84, 0.86, 0.81),
      });
      y -= 16;

      // Body blocks
      const blocks = parseEditorBlocks(editorRef.current);

      for (const blk of blocks) {
        if (blk.type === "hr") {
          ensureSpace(18);
          y -= 6;
          page.drawLine({
            start: { x: margin, y },
            end: { x: pageW - margin, y },
            thickness: 0.75,
            color: rgb(0.84, 0.86, 0.81),
          });
          y -= 12;
          continue;
        }

        const blockBaseSize =
          blk.type === "h1"
            ? baseSize * 1.65
            : blk.type === "h2"
              ? baseSize * 1.38
              : blk.type === "h3"
                ? baseSize * 1.18
                : baseSize;
        const lineHeight = blockBaseSize * 1.48;
        const indent = blk.type === "blockquote" ? 16 : blk.type === "li" ? 18 : 0;
        const availW = maxW - indent;

        if (blk.type === "h1" || blk.type === "h2" || blk.type === "h3") y -= 6;

        // Expand runs into token pieces preserving spaces/newlines
        type Token = {
          text: string;
          width: number;
          size: number;
          fontObj: ReturnType<typeof pickFont>;
          run: TextRun;
          isNewline?: boolean;
        };

        const tokens: Token[] = [];
        for (const run of blk.runs) {
          const { safe, stripped } = toWinAnsiSafe(run.text);
          if (stripped) hadUnsupportedChars = true;
          const sz = blockBaseSize * run.sizeScale;
          const fObj = pickFont(run.bold, run.italic);
          const parts = safe.split(/(\n|\s+)/);
          for (const part of parts) {
            if (!part) continue;
            if (part === "\n") {
              tokens.push({ text: "", width: 0, size: sz, fontObj: fObj, run, isNewline: true });
            } else {
              tokens.push({
                text: part,
                width: fObj.widthOfTextAtSize(part, sz),
                size: sz,
                fontObj: fObj,
                run,
              });
            }
          }
        }

        // Wrap into lines
        const lines: Token[][] = [];
        let cur: Token[] = [];
        let curW = 0;

        for (const tok of tokens) {
          if (tok.isNewline) {
            lines.push(cur);
            cur = [];
            curW = 0;
            continue;
          }
          const isSpace = /^\s+$/.test(tok.text);
          if (cur.length === 0 && isSpace) continue;
          if (curW + tok.width > availW && cur.length > 0 && !isSpace) {
            lines.push(cur);
            cur = [tok];
            curW = tok.width;
          } else {
            cur.push(tok);
            curW += tok.width;
          }
        }
        if (cur.length > 0 || lines.length === 0) lines.push(cur);

        // Draw lines
        const blockStartY = y;
        let firstLine = true;
        for (const line of lines) {
          const maxSz = line.reduce((m, t) => Math.max(m, t.size), blockBaseSize);
          const stepH = Math.max(lineHeight, maxSz * 1.4);
          ensureSpace(stepH);

          // Trim trailing whitespace for alignment
          let trimmedLine = line;
          while (trimmedLine.length && /^\s+$/.test(trimmedLine[trimmedLine.length - 1].text)) {
            trimmedLine = trimmedLine.slice(0, -1);
          }
          const totalLineW = trimmedLine.reduce((s, t) => s + t.width, 0);

          let x = margin + indent;
          if (blk.align === "center") x = margin + indent + (availW - totalLineW) / 2;
          else if (blk.align === "right") x = margin + indent + (availW - totalLineW);

          const baselineY = y - maxSz;

          if (firstLine && blk.prefix) {
            page.drawText(blk.prefix, {
              x: margin + 2,
              y: baselineY,
              size: blockBaseSize,
              font: fontPack.bold,
              color: rgb(0.21, 0.26, 0.19),
            });
          }

          for (const tok of trimmedLine) {
            if (tok.run.highlight) {
              page.drawRectangle({
                x,
                y: baselineY - 2,
                width: tok.width,
                height: tok.size * 1.15,
                color: rgb(0.98, 0.95, 0.8),
              });
            }
            page.drawText(tok.text, {
              x,
              y: baselineY,
              size: tok.size,
              font: tok.fontObj,
              color: rgb(tok.run.color[0], tok.run.color[1], tok.run.color[2]),
            });
            if (tok.run.underline && !/^\s+$/.test(tok.text)) {
              page.drawLine({
                start: { x, y: baselineY - 1.5 },
                end: { x: x + tok.width, y: baselineY - 1.5 },
                thickness: 0.7,
                color: rgb(tok.run.color[0], tok.run.color[1], tok.run.color[2]),
              });
            }
            if (tok.run.strike && !/^\s+$/.test(tok.text)) {
              page.drawLine({
                start: { x, y: baselineY + tok.size * 0.3 },
                end: { x: x + tok.width, y: baselineY + tok.size * 0.3 },
                thickness: 0.7,
                color: rgb(tok.run.color[0], tok.run.color[1], tok.run.color[2]),
              });
            }
            x += tok.width;
          }

          if (blk.type === "blockquote") {
            page.drawLine({
              start: { x: margin + 4, y: baselineY - 2 },
              end: { x: margin + 4, y: Math.min(blockStartY, baselineY + maxSz + 2) },
              thickness: 2.2,
              color: rgb(0.21, 0.26, 0.19),
            });
          }

          y -= stepH;
          firstLine = false;
        }

        y -= blk.type === "li" ? 3 : blk.type === "h1" || blk.type === "h2" || blk.type === "h3" ? 6 : 8;
      }

      const bytes = await doc.save();
      const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
      const fileSlug =
        (title.trim() || "document")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || "document";
      const res = triggerBlobDownload(blob, `${fileSlug}.pdf`, readyFile?.url);
      setReadyFile({ blob, ...res });

      if (hadUnsupportedChars) {
        setDlNote("Some Hindi/emoji characters cannot be embedded directly — use 'Print PDF' for full Unicode/Hindi support.");
      }
    } catch (e) {
      setDlNote(friendlyFileError(e, "pdf"));
    } finally {
      setDownloading(false);
    }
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

      <div className="no-print space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={downloadPdf}
              disabled={downloading}
              className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              {downloading ? "Creating PDF..." : "Download PDF"}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] hover:border-[var(--primary)] text-sm font-semibold text-[var(--ink)] transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print PDF
            </button>
          </div>

          <p className="text-xs text-[var(--ink-3)]">
            Tip: Select text first, then apply Heading, Size, Bold, Italic, Underline, or Color.
          </p>
        </div>

        {dlNote && (
          <p className="text-xs text-[#8C6A1D] dark:text-[#EBD17C]">{dlNote}</p>
        )}
        <DownloadReadyBanner file={readyFile} />
      </div>
    </div>
  );
}
