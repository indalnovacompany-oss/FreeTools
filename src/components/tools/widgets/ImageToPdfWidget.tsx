"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, Download, Loader2, ArrowUp, ArrowDown, Trash2, ImagePlus } from "lucide-react";
import { triggerBlobDownload, friendlyFileError } from "@/lib/download";
import { DownloadReadyBanner, type ReadyFile } from "@/components/tools/DownloadReadyBanner";

interface ImgItem {
  id: string;
  file: File;
  url: string;
  name: string;
  size: number;
}

type PageSize = "a4" | "letter" | "fit";
type Orientation = "auto" | "portrait" | "landscape";
type MarginMode = "none" | "small" | "normal";

function fmtBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/** Convert any browser-supported image (JPG/PNG/WebP/etc.) to PNG/JPEG bytes for pdf-lib. */
async function readImageForPdf(file: File): Promise<{
  bytes: Uint8Array;
  kind: "jpg" | "png";
  width: number;
  height: number;
}> {
  const arr = await file.arrayBuffer();
  const isJpg = file.type === "image/jpeg" || /\.jpe?g$/i.test(file.name);
  const isPng = file.type === "image/png" || /\.png$/i.test(file.name);

  // Use an ImageBitmap or <img> to get dimensions reliably and convert WebP/other formats to PNG.
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(`Could not read "${file.name}".`));
      el.src = objectUrl;
    });

    const width = img.naturalWidth;
    const height = img.naturalHeight;

    if (isJpg) return { bytes: new Uint8Array(arr), kind: "jpg", width, height };
    if (isPng) return { bytes: new Uint8Array(arr), kind: "png", width, height };

    // Convert WebP / GIF / BMP / etc. via canvas to PNG bytes.
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not available in this browser.");
    ctx.drawImage(img, 0, 0);
    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Image conversion failed."))), "image/png");
    });
    return {
      bytes: new Uint8Array(await pngBlob.arrayBuffer()),
      kind: "png",
      width,
      height,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function ImageToPdfWidget() {
  const [items, setItems] = useState<ImgItem[]>([]);
  const [pageSize, setPageSize] = useState<PageSize>("a4");
  const [orientation, setOrientation] = useState<Orientation>("auto");
  const [marginMode, setMarginMode] = useState<MarginMode>("small");
  const [filename, setFilename] = useState("images-to-pdf");
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [readyFile, setReadyFile] = useState<ReadyFile | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      items.forEach((it) => URL.revokeObjectURL(it.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addFiles = (fileList: FileList | File[]) => {
    setError("");
    const incoming = Array.from(fileList).filter(
      (f) => f.type.startsWith("image/") || /\.(jpe?g|png|webp|gif|bmp)$/i.test(f.name)
    );
    if (incoming.length === 0) {
      setError("Please select valid image files (JPG, PNG, or WebP).");
      return;
    }
    const next: ImgItem[] = incoming.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
    }));
    setItems((prev) => [...prev, ...next]);
  };

  const move = (idx: number, dir: -1 | 1) => {
    setItems((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return copy;
    });
  };

  const remove = (id: string) => {
    setItems((prev) => {
      const found = prev.find((p) => p.id === id);
      if (found) URL.revokeObjectURL(found.url);
      return prev.filter((p) => p.id !== id);
    });
  };

  const clearAll = () => {
    items.forEach((it) => URL.revokeObjectURL(it.url));
    setItems([]);
    setError("");
  };

  const generatePdf = async () => {
    if (items.length === 0 || busy) return;
    setBusy(true);
    setError("");
    try {
      const { PDFDocument } = await import("pdf-lib");
      const doc = await PDFDocument.create();
      const margin = marginMode === "none" ? 0 : marginMode === "normal" ? 40 : 20;

      for (const item of items) {
        const { bytes, kind, width, height } = await readImageForPdf(item.file);
        const embedded = kind === "jpg" ? await doc.embedJpg(bytes) : await doc.embedPng(bytes);

        let pageW: number;
        let pageH: number;

        if (pageSize === "fit") {
          pageW = width + margin * 2;
          pageH = height + margin * 2;
        } else {
          const baseW = pageSize === "letter" ? 612 : 595.28;
          const baseH = pageSize === "letter" ? 792 : 841.89;
          const wantLandscape =
            orientation === "landscape" || (orientation === "auto" && width > height);
          pageW = wantLandscape ? baseH : baseW;
          pageH = wantLandscape ? baseW : baseH;
        }

        const page = doc.addPage([pageW, pageH]);
        const availW = Math.max(10, pageW - margin * 2);
        const availH = Math.max(10, pageH - margin * 2);
        const scale = Math.min(availW / width, availH / height);
        const drawW = width * scale;
        const drawH = height * scale;

        page.drawImage(embedded, {
          x: (pageW - drawW) / 2,
          y: (pageH - drawH) / 2,
          width: drawW,
          height: drawH,
        });
      }

      const outBytes = await doc.save();
      const blob = new Blob([outBytes as BlobPart], { type: "application/pdf" });
      const cleanName =
        filename
          .trim()
          .toLowerCase()
          .replace(/\.pdf$/i, "")
          .replace(/[^a-z0-9-_]+/g, "-")
          .replace(/^-|-$/g, "") || "images-to-pdf";
      const res = triggerBlobDownload(blob, `${cleanName}.pdf`, readyFile?.url);
      setReadyFile({ blob, ...res });
    } catch (e) {
      setError(friendlyFileError(e, "image"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        className={`rounded-2xl border-2 border-dashed p-7 sm:p-10 text-center cursor-pointer transition ${
          dragging
            ? "border-[var(--primary)] bg-[var(--primary-soft)]"
            : "border-[var(--line-strong)] bg-[var(--bg-subtle)] hover:border-[var(--primary)]"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <div className="w-12 h-12 rounded-2xl bg-[var(--surface)] border border-[var(--line)] mx-auto flex items-center justify-center text-[var(--primary)] mb-3">
          {items.length > 0 ? <ImagePlus className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
        </div>
        <div className="text-sm sm:text-base font-semibold text-[var(--ink)]">
          {items.length > 0 ? "Add more images" : "Drop JPG, PNG or WebP images here"}
        </div>
        <p className="text-xs text-[var(--ink-3)] mt-1">
          Or click to browse · Multiple files supported · Converted 100% in your browser
        </p>
      </div>

      {error && <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">{error}</p>}

      {/* Selected Images Queue */}
      {items.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-[var(--ink-3)]">
            <span className="font-semibold text-[var(--ink)]">{items.length} image(s) ready · 1 page per image</span>
            <button type="button" onClick={clearAll} className="text-rose-600 dark:text-rose-400 hover:underline cursor-pointer">
              Clear all
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-2.5 flex items-center gap-3 min-w-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.url}
                  alt={item.name}
                  className="w-12 h-12 rounded-lg object-cover border border-[var(--line)] bg-[var(--surface)] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-[var(--ink)] truncate">{item.name}</div>
                  <div className="text-[11px] font-mono text-[var(--ink-3)]">
                    Page {idx + 1} · {fmtBytes(item.size)}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => move(idx, -1)}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--primary)] disabled:opacity-30 cursor-pointer"
                    aria-label="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(idx, 1)}
                    disabled={idx === items.length - 1}
                    className="p-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--primary)] disabled:opacity-30 cursor-pointer"
                    aria-label="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(item.id)}
                    className="p-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-rose-500 text-rose-600 dark:text-rose-400 cursor-pointer"
                    aria-label="Remove image"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* PDF Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <div>
              <label className="block text-[11px] font-medium text-[var(--ink-3)] mb-1">Page Size</label>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(e.target.value as PageSize)}
                className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--ink)]"
              >
                <option value="a4">A4 (Standard)</option>
                <option value="letter">US Letter</option>
                <option value="fit">Fit to Image Size</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[var(--ink-3)] mb-1">Orientation</label>
              <select
                value={orientation}
                disabled={pageSize === "fit"}
                onChange={(e) => setOrientation(e.target.value as Orientation)}
                className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--ink)] disabled:opacity-45"
              >
                <option value="auto">Auto (Match Image)</option>
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[var(--ink-3)] mb-1">Margins</label>
              <select
                value={marginMode}
                onChange={(e) => setMarginMode(e.target.value as MarginMode)}
                className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--ink)]"
              >
                <option value="none">None (Full Bleed)</option>
                <option value="small">Small</option>
                <option value="normal">Normal</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[var(--ink-3)] mb-1">File Name</label>
              <input
                type="text"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                placeholder="images-to-pdf"
                className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-xs font-mono text-[var(--ink)]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={generatePdf}
            disabled={busy}
            className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-60"
          >
            {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            {busy ? "Creating PDF..." : `Download PDF (${items.length} ${items.length === 1 ? "page" : "pages"})`}
          </button>

          <DownloadReadyBanner file={readyFile} />
        </div>
      )}
    </div>
  );
}
