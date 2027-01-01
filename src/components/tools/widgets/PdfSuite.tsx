"use client";

import { useState, useRef } from "react";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import { Upload, Download, Trash2, ArrowUp, ArrowDown, FileText, AlertCircle } from "lucide-react";
import { triggerBlobDownload, friendlyFileError } from "@/lib/download";
import { DownloadReadyBanner, type ReadyFile } from "@/components/tools/DownloadReadyBanner";

function parsePageSpec(spec: string, totalPages: number): number[] {
  const out = new Set<number>();
  const parts = spec
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  for (const part of parts) {
    if (part.includes("-")) {
      const [aStr, bStr] = part.split("-").map((s) => s.trim());
      const a = parseInt(aStr, 10);
      const b = parseInt(bStr, 10);
      if (!Number.isNaN(a) && !Number.isNaN(b)) {
        const start = Math.max(1, Math.min(a, b));
        const end = Math.min(totalPages, Math.max(a, b));
        for (let i = start; i <= end; i++) out.add(i - 1);
      }
    } else {
      const n = parseInt(part, 10);
      if (!Number.isNaN(n) && n >= 1 && n <= totalPages) out.add(n - 1);
    }
  }
  return Array.from(out).sort((x, y) => x - y);
}

export function PdfSuite({ toolId }: { toolId: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isMerge = toolId === "merge-pdf";

  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState<number>(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [doneMsg, setDoneMsg] = useState("");
  const [readyFile, setReadyFile] = useState<ReadyFile | null>(null);

  const emitDownload = (bytes: Uint8Array, fileName: string) => {
    const blob = new Blob([bytes as unknown as BlobPart], { type: "application/pdf" });
    const res = triggerBlobDownload(blob, fileName, readyFile?.url);
    setReadyFile({ blob, ...res });
  };

  // Tool-specific options
  const [pageSpec, setPageSpec] = useState("1-2");
  const [angle, setAngle] = useState<number>(90);
  const [pos, setPos] = useState<"left" | "center" | "right">("center");
  const [watermarkText, setWatermarkText] = useState("CONFIDENTIAL");
  const [opacity, setOpacity] = useState(0.22);
  const [metaTitle, setMetaTitle] = useState("");
  const [metaAuthor, setMetaAuthor] = useState("");
  const [metaSubject, setMetaSubject] = useState("");
  const [metaKeywords, setMetaKeywords] = useState("");

  const handleFiles = async (list: FileList | null) => {
    if (!list || list.length === 0) return;
    setError("");
    setDoneMsg("");
    const pdfs = Array.from(list).filter(
      (f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")
    );
    if (pdfs.length === 0) {
      setError("Please select valid PDF files.");
      return;
    }

    if (isMerge) {
      setFiles((prev) => [...prev, ...pdfs]);
    } else {
      const f = pdfs[0];
      setFiles([f]);
      try {
        const buf = await f.arrayBuffer();
        const doc = await PDFDocument.load(buf, { ignoreEncryption: false });
        setPageCount(doc.getPageCount());
        if (toolId === "pdf-metadata") {
          setMetaTitle(doc.getTitle() || "");
          setMetaAuthor(doc.getAuthor() || "");
          setMetaSubject(doc.getSubject() || "");
          setMetaKeywords(doc.getKeywords() || "");
        }
        if (toolId === "split-pdf") {
          setPageSpec(doc.getPageCount() > 1 ? `1-${Math.min(2, doc.getPageCount())}` : "1");
        }
        if (toolId === "delete-pdf-pages") {
          setPageSpec(doc.getPageCount() > 1 ? "2" : "1");
        }
        if (toolId === "rotate-pdf") {
          setPageSpec("");
        }
      } catch (e) {
        setError(friendlyFileError(e, "pdf"));
        setFiles([]);
        setPageCount(0);
      }
    }
  };

  const move = (idx: number, dir: -1 | 1) => {
    setFiles((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const runAction = async () => {
    setError("");
    setDoneMsg("");
    if (files.length === 0) {
      setError("Please choose a PDF file first.");
      return;
    }
    setBusy(true);
    try {
      if (toolId === "merge-pdf") {
        if (files.length < 2) {
          setError("Add at least 2 PDF files to merge.");
          setBusy(false);
          return;
        }
        const merged = await PDFDocument.create();
        for (const f of files) {
          const src = await PDFDocument.load(await f.arrayBuffer());
          const copied = await merged.copyPages(src, src.getPageIndices());
          copied.forEach((p) => merged.addPage(p));
        }
        const out = await merged.save();
        emitDownload(out, "merged.pdf");
        setDoneMsg(`Merged ${files.length} PDFs (${merged.getPageCount()} pages total).`);
      } else if (toolId === "split-pdf") {
        const src = await PDFDocument.load(await files[0].arrayBuffer());
        const indices = parsePageSpec(pageSpec, src.getPageCount());
        if (indices.length === 0) {
          setError(`Enter valid page numbers between 1 and ${src.getPageCount()} (example: 1-3, 5).`);
          setBusy(false);
          return;
        }
        const outDoc = await PDFDocument.create();
        const copied = await outDoc.copyPages(src, indices);
        copied.forEach((p) => outDoc.addPage(p));
        emitDownload(await outDoc.save(), `split-${files[0].name}`);
        setDoneMsg(`Extracted ${indices.length} page(s) into a new PDF.`);
      } else if (toolId === "rotate-pdf") {
        const doc = await PDFDocument.load(await files[0].arrayBuffer());
        const total = doc.getPageCount();
        const targets = pageSpec.trim() ? parsePageSpec(pageSpec, total) : doc.getPageIndices();
        if (targets.length === 0) {
          setError(`Enter valid page numbers between 1 and ${total}, or leave blank for all pages.`);
          setBusy(false);
          return;
        }
        for (const i of targets) {
          const page = doc.getPage(i);
          page.setRotation(degrees((page.getRotation().angle + angle) % 360));
        }
        emitDownload(await doc.save(), `rotated-${files[0].name}`);
        setDoneMsg(`Rotated ${targets.length} page(s) by ${angle}°.`);
      } else if (toolId === "delete-pdf-pages") {
        const doc = await PDFDocument.load(await files[0].arrayBuffer());
        const total = doc.getPageCount();
        const toDelete = parsePageSpec(pageSpec, total).sort((a, b) => b - a);
        if (toDelete.length === 0) {
          setError(`Enter valid page numbers to delete (1 to ${total}).`);
          setBusy(false);
          return;
        }
        if (toDelete.length >= total) {
          setError("You cannot delete every page in the PDF.");
          setBusy(false);
          return;
        }
        for (const idx of toDelete) doc.removePage(idx);
        emitDownload(await doc.save(), `trimmed-${files[0].name}`);
        setDoneMsg(`Deleted ${toDelete.length} page(s). ${doc.getPageCount()} remaining.`);
      } else if (toolId === "pdf-page-numbers") {
        const doc = await PDFDocument.load(await files[0].arrayBuffer());
        const font = await doc.embedFont(StandardFonts.Helvetica);
        const pages = doc.getPages();
        pages.forEach((page, i) => {
          const { width } = page.getSize();
          const label = `${i + 1} / ${pages.length}`;
          const textW = font.widthOfTextAtSize(label, 10);
          const x = pos === "left" ? 32 : pos === "right" ? width - textW - 32 : (width - textW) / 2;
          page.drawText(label, { x, y: 20, size: 10, font, color: rgb(0.25, 0.28, 0.25) });
        });
        emitDownload(await doc.save(), `numbered-${files[0].name}`);
        setDoneMsg(`Added page numbers to ${pages.length} page(s).`);
      } else if (toolId === "pdf-watermark") {
        const text = watermarkText.trim();
        if (!text) {
          setError("Enter watermark text first.");
          setBusy(false);
          return;
        }
        const doc = await PDFDocument.load(await files[0].arrayBuffer());
        const font = await doc.embedFont(StandardFonts.HelveticaBold);
        const pages = doc.getPages();
        for (const page of pages) {
          const { width, height } = page.getSize();
          const size = Math.max(24, Math.min(54, Math.round(width / 11)));
          const tw = font.widthOfTextAtSize(text, size);
          page.drawText(text, {
            x: (width - tw * 0.7) / 2,
            y: height / 2 - size / 2,
            size,
            font,
            color: rgb(0.21, 0.26, 0.19),
            opacity,
            rotate: degrees(38),
          });
        }
        emitDownload(await doc.save(), `watermarked-${files[0].name}`);
        setDoneMsg(`Stamped watermark on ${pages.length} page(s).`);
      } else if (toolId === "pdf-metadata") {
        const doc = await PDFDocument.load(await files[0].arrayBuffer());
        doc.setTitle(metaTitle);
        doc.setAuthor(metaAuthor);
        doc.setSubject(metaSubject);
        doc.setKeywords(
          metaKeywords
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean)
        );
        emitDownload(await doc.save(), `meta-${files[0].name}`);
        setDoneMsg("Updated PDF metadata and prepared your file.");
      }
    } catch (e) {
      setError(friendlyFileError(e, "pdf"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple={isMerge}
        className="hidden"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
      />

      {/* Upload Dropzone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className="rounded-2xl border-2 border-dashed border-[var(--line-strong)] bg-[var(--bg-subtle)] hover:border-[var(--primary)] p-8 text-center cursor-pointer transition"
      >
        <div className="w-12 h-12 mx-auto rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)] inline-flex items-center justify-center mb-3">
          <Upload className="w-5 h-5" />
        </div>
        <div className="text-sm sm:text-base font-semibold text-[var(--ink)]">
          {isMerge ? "Select or drop 2+ PDF files" : "Select or drop a PDF file"}
        </div>
        <p className="text-xs text-[var(--ink-3)] mt-1">
          Processed strictly in your browser · No file upload
        </p>
      </div>

      {/* Selected Files */}
      {files.length > 0 && (
        <div className="rounded-xl border border-[var(--line)] divide-y divide-[var(--line)] overflow-hidden">
          {files.map((f, idx) => (
            <div key={`${f.name}-${idx}`} className="flex items-center justify-between gap-3 px-4 py-3 bg-[var(--surface)]">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-4 h-4 text-[var(--primary)] shrink-0" />
                <span className="text-sm font-medium text-[var(--ink)] truncate">{f.name}</span>
                <span className="font-mono text-[11px] text-[var(--ink-3)] shrink-0">
                  {Math.max(1, Math.round(f.size / 1024))} KB
                  {!isMerge && pageCount > 0 ? ` · ${pageCount} pg` : ""}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {isMerge && (
                  <>
                    <button
                      type="button"
                      onClick={() => move(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg hover:bg-[var(--surface-muted)] disabled:opacity-30 cursor-pointer"
                      aria-label="Move up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(idx, 1)}
                      disabled={idx === files.length - 1}
                      className="p-1.5 rounded-lg hover:bg-[var(--surface-muted)] disabled:opacity-30 cursor-pointer"
                      aria-label="Move down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                  className="p-1.5 rounded-lg text-[var(--ink-3)] hover:text-rose-500 cursor-pointer"
                  aria-label="Remove file"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tool-Specific Options */}
      {(toolId === "split-pdf" || toolId === "delete-pdf-pages" || toolId === "rotate-pdf") && (
        <div className="space-y-3">
          {toolId === "rotate-pdf" && (
            <div>
              <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">Rotation Angle</label>
              <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--line)] gap-1">
                {[90, 180, 270].map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAngle(a)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      angle === a ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm" : "text-[var(--ink-3)]"
                    }`}
                  >
                    {a}°
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">
              {toolId === "split-pdf"
                ? "Pages to extract (e.g. 1-3, 5)"
                : toolId === "delete-pdf-pages"
                ? "Pages to delete (e.g. 2, 4-5)"
                : "Pages to rotate (blank = all pages)"}
            </label>
            <input
              type="text"
              value={pageSpec}
              onChange={(e) => setPageSpec(e.target.value)}
              placeholder={toolId === "rotate-pdf" ? "All pages" : "1-2, 4"}
              className="w-full max-w-xs px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
            />
          </div>
        </div>
      )}

      {toolId === "pdf-page-numbers" && (
        <div>
          <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">Position</label>
          <div className="inline-flex p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--line)] gap-1">
            {(["left", "center", "right"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPos(p)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                  pos === p ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm" : "text-[var(--ink-3)]"
                }`}
              >
                Bottom {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {toolId === "pdf-watermark" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">Watermark Text</label>
            <input
              type="text"
              value={watermarkText}
              onChange={(e) => setWatermarkText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-[var(--ink-3)]">Opacity</span>
              <span className="font-mono text-[var(--ink)]">{Math.round(opacity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.08"
              max="0.6"
              step="0.02"
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-full accent-[#364230] dark:accent-[#E4BD62]"
            />
          </div>
        </div>
      )}

      {toolId === "pdf-metadata" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[
            ["Title", metaTitle, setMetaTitle],
            ["Author", metaAuthor, setMetaAuthor],
            ["Subject", metaSubject, setMetaSubject],
            ["Keywords (comma separated)", metaKeywords, setMetaKeywords],
          ].map(([label, val, setter]) => (
            <div key={String(label)}>
              <label className="block text-xs font-medium text-[var(--ink-3)] mb-1">{String(label)}</label>
              <input
                type="text"
                value={String(val)}
                onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
              />
            </div>
          ))}
        </div>
      )}

      {/* Error / Success */}
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-700 dark:text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
      {doneMsg && (
        <div className="rounded-xl border border-[#607157]/30 bg-[var(--primary-soft)] px-4 py-3 text-xs font-medium text-[var(--ink)]">
          {doneMsg}
        </div>
      )}
      <DownloadReadyBanner file={readyFile} />

      <button
        type="button"
        onClick={runAction}
        disabled={busy || files.length === 0}
        className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-50"
      >
        <Download className="w-4 h-4" />
        {busy ? "Processing in browser..." : "Process & Download PDF"}
      </button>
    </div>
  );
}
