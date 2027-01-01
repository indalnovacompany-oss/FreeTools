"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, Download, Loader2, RefreshCw } from "lucide-react";
import { triggerBlobDownload, friendlyFileError } from "@/lib/download";
import { DownloadReadyBanner, type ReadyFile } from "@/components/tools/DownloadReadyBanner";

type OutFormat = "image/jpeg" | "image/png" | "image/webp";

const FORMAT_LABELS: Record<OutFormat, { label: string; ext: string }> = {
  "image/jpeg": { label: "JPG", ext: "jpg" },
  "image/png": { label: "PNG", ext: "png" },
  "image/webp": { label: "WebP", ext: "webp" },
};

function fmtBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Extract embedded JPEG previews from a DNG (TIFF) file by walking JPEG marker
 * lengths cleanly (handles nested EXIF thumbnails without cutting previews short).
 */
function findEmbeddedJpegs(bytes: Uint8Array): Uint8Array[] {
  const candidates: Uint8Array[] = [];
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const len = bytes.length;

  // 1. Check TIFF IFD JPEGInterchangeFormat (0x0201) + Length (0x0202) if valid TIFF header
  try {
    if (len >= 8) {
      const b0 = bytes[0];
      const b1 = bytes[1];
      const little = b0 === 0x49 && b1 === 0x49;
      const big = b0 === 0x4d && b1 === 0x4d;
      if (little || big) {
        const magic = view.getUint16(2, little);
        if (magic === 42) {
          const visited = new Set<number>();
          const queue: number[] = [view.getUint32(4, little)];
          while (queue.length > 0) {
            const ifdOff = queue.shift()!;
            if (!ifdOff || visited.has(ifdOff) || ifdOff + 2 > len) continue;
            visited.add(ifdOff);
            const count = view.getUint16(ifdOff, little);
            let jpegOff = 0;
            let jpegLen = 0;
            for (let i = 0; i < count; i++) {
              const entry = ifdOff + 2 + i * 12;
              if (entry + 12 > len) break;
              const tag = view.getUint16(entry, little);
              const valType = view.getUint16(entry + 2, little);
              const valCount = view.getUint32(entry + 4, little);
              const valOff = view.getUint32(entry + 8, little);

              if (tag === 0x0201) jpegOff = valOff;
              else if (tag === 0x0202) jpegLen = valOff;
              else if (tag === 0x014a) {
                // SubIFDs
                if (valCount === 1) {
                  queue.push(valOff);
                } else if (valType === 4 && valOff + valCount * 4 <= len) {
                  for (let j = 0; j < Math.min(valCount, 8); j++) {
                    queue.push(view.getUint32(valOff + j * 4, little));
                  }
                }
              }
            }
            if (jpegOff > 0 && jpegLen > 2000 && jpegOff + jpegLen <= len) {
              if (bytes[jpegOff] === 0xff && bytes[jpegOff + 1] === 0xd8) {
                candidates.push(bytes.subarray(jpegOff, jpegOff + jpegLen));
              }
            }
            const nextIfdPos = ifdOff + 2 + count * 12;
            if (nextIfdPos + 4 <= len) {
              const nextIfd = view.getUint32(nextIfdPos, little);
              if (nextIfd) queue.push(nextIfd);
            }
          }
        }
      }
    }
  } catch {
    // Fall through to full JPEG marker scan
  }

  // 2. Fallback marker-walking scan across the entire DNG binary
  if (candidates.length === 0) {
    let i = 0;
    while (i + 4 < len) {
      if (bytes[i] === 0xff && bytes[i + 1] === 0xd8 && bytes[i + 2] === 0xff) {
        const start = i;
        let pos = i + 2;
        let foundSos = false;
        let valid = true;
        while (pos + 4 < len) {
          if (bytes[pos] !== 0xff) {
            valid = false;
            break;
          }
          while (pos < len && bytes[pos] === 0xff) pos++;
          if (pos >= len) break;
          const marker = bytes[pos++];
          if (marker === 0xd9) break;
          if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
          if (pos + 2 > len) {
            valid = false;
            break;
          }
          const segLen = (bytes[pos] << 8) | bytes[pos + 1];
          if (segLen < 2 || pos + segLen > len) {
            valid = false;
            break;
          }
          pos += segLen;
          if (marker === 0xda) {
            foundSos = true;
            break;
          }
        }
        if (valid && foundSos) {
          // Scan entropy-coded bytes until real EOI (0xFF 0xD9)
          while (pos + 1 < len) {
            if (bytes[pos] === 0xff) {
              const nxt = bytes[pos + 1];
              if (nxt === 0xd9) {
                const end = pos + 2;
                if (end - start > 4000) {
                  candidates.push(bytes.subarray(start, end));
                }
                i = end;
                break;
              }
              if (nxt === 0x00 || (nxt >= 0xd0 && nxt <= 0xd7)) {
                pos += 2;
                continue;
              }
            }
            pos++;
          }
        }
      }
      i++;
    }
  }

  return candidates.sort((a, b) => b.byteLength - a.byteLength);
}

async function decodeFileToImage(file: File): Promise<{
  img: HTMLImageElement;
  sourceUrl: string;
  note?: string;
}> {
  const lower = file.name.toLowerCase();
  const isDng = lower.endsWith(".dng") || file.type === "image/x-adobe-dng" || file.type === "image/dng";
  const isHeic =
    lower.endsWith(".heic") ||
    lower.endsWith(".heif") ||
    file.type === "image/heic" ||
    file.type === "image/heif";

  let blob: Blob = file;
  let note: string | undefined;

  if (isDng) {
    const raw = new Uint8Array(await file.arrayBuffer());
    const jpegs = findEmbeddedJpegs(raw);
    if (jpegs.length === 0) {
      throw new Error(
        "No embedded JPEG preview found in this DNG file. Some compressed raw-only DNG files require desktop RAW software (like Lightroom, Darktable, or RawTherapee) to demosaic."
      );
    }
    blob = new Blob([jpegs[0] as BlobPart], { type: "image/jpeg" });
    note = "Extracted embedded preview JPEG from DNG locally in your browser.";
  } else if (isHeic) {
    const mod = await import("heic2any");
    const heic2any = mod.default;
    const converted = await heic2any({
      blob: file,
      toType: "image/png",
      quality: 0.95,
    });
    blob = Array.isArray(converted) ? converted[0] : converted;
    note = "Decoded HEIC/HEIF locally inside your browser.";
  }

  const sourceUrl = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () =>
        reject(new Error(`Could not decode "${file.name}". Please try a JPG, PNG, WebP, GIF, HEIC, or DNG file.`));
      el.src = sourceUrl;
    });
    return { img, sourceUrl, note };
  } catch (err) {
    URL.revokeObjectURL(sourceUrl);
    throw err;
  }
}

export function ImageConverterWidget({
  defaultFormat = "image/jpeg",
  mode = "all",
}: {
  defaultFormat?: OutFormat;
  mode?: "all" | "dng" | "heic";
}) {
  const [file, setFile] = useState<File | null>(null);
  const [sourceImg, setSourceImg] = useState<HTMLImageElement | null>(null);
  const [sourceUrl, setSourceUrl] = useState("");
  const [sourceNote, setSourceNote] = useState("");
  const [outFormat, setOutFormat] = useState<OutFormat>(defaultFormat);
  const [quality, setQuality] = useState(88);
  const [maxWidth, setMaxWidth] = useState<number>(0); // 0 = original
  const [bgColor, setBgColor] = useState("#ffffff");
  const [outBlob, setOutBlob] = useState<Blob | null>(null);
  const [outUrl, setOutUrl] = useState("");
  const [outDims, setOutDims] = useState<{ w: number; h: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [readyFile, setReadyFile] = useState<ReadyFile | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      if (outUrl) URL.revokeObjectURL(outUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderOutput = async (
    img: HTMLImageElement,
    fmt: OutFormat,
    q: number,
    mw: number,
    bg: string
  ) => {
    const origW = img.naturalWidth;
    const origH = img.naturalHeight;
    const scale = mw > 0 && origW > mw ? mw / origW : 1;
    const w = Math.max(1, Math.round(origW * scale));
    const h = Math.max(1, Math.round(origH * scale));

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not supported in this browser.");

    if (fmt === "image/jpeg") {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(img, 0, 0, w, h);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("Could not encode output image."))),
        fmt,
        fmt === "image/png" ? undefined : q / 100
      );
    });

    setOutUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(blob);
    });
    setOutBlob(blob);
    setOutDims({ w, h });
  };

  useEffect(() => {
    if (!sourceImg) return;
    renderOutput(sourceImg, outFormat, quality, maxWidth, bgColor).catch((e) =>
      setError(e instanceof Error ? e.message : "Conversion failed.")
    );
  }, [sourceImg, outFormat, quality, maxWidth, bgColor]);

  const handleFile = async (f: File) => {
    setBusy(true);
    setError("");
    setSourceNote("");
    try {
      const { img, sourceUrl: newSrcUrl, note } = await decodeFileToImage(f);
      setSourceUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return newSrcUrl;
      });
      setFile(f);
      setSourceImg(img);
      if (note) setSourceNote(note);
    } catch (e) {
      setFile(null);
      setSourceImg(null);
      setOutBlob(null);
      setOutDims(null);
      setReadyFile(null);
      setError(friendlyFileError(e, "image"));
    } finally {
      setBusy(false);
    }
  };

  const downloadOutput = () => {
    if (!outBlob || !file) return;
    const base = file.name.replace(/\.[^.]+$/, "") || "converted-image";
    const ext = FORMAT_LABELS[outFormat].ext;
    const res = triggerBlobDownload(outBlob, `${base}.${ext}`, readyFile?.url);
    setReadyFile({ blob: outBlob, ...res });
  };

  const reset = () => {
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    if (outUrl) URL.revokeObjectURL(outUrl);
    setFile(null);
    setSourceImg(null);
    setSourceUrl("");
    setOutUrl("");
    setOutBlob(null);
    setOutDims(null);
    setSourceNote("");
    setReadyFile(null);
    setError("");
  };

  const accept =
    mode === "dng"
      ? ".dng,image/x-adobe-dng,image/dng,image/*"
      : mode === "heic"
        ? ".heic,.heif,image/heic,image/heif,image/*"
        : "image/*,.dng,.heic,.heif";

  const dropHeading =
    mode === "dng"
      ? "Drop a DNG file here to convert to JPG"
      : mode === "heic"
        ? "Drop an iPhone HEIC / HEIF photo here"
        : "Drop JPG, PNG, WebP, GIF, HEIC or DNG image";

  const savingsPct =
    file && outBlob ? Math.round(((file.size - outBlob.size) / file.size) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* Dropzone */}
      {!sourceImg && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
          }}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
          }}
          className={`rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center cursor-pointer transition ${
            dragging
              ? "border-[var(--primary)] bg-[var(--primary-soft)]"
              : "border-[var(--line-strong)] bg-[var(--bg-subtle)] hover:border-[var(--primary)]"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) handleFile(e.target.files[0]);
              e.target.value = "";
            }}
          />
          <div className="w-12 h-12 rounded-2xl bg-[var(--surface)] border border-[var(--line)] mx-auto flex items-center justify-center text-[var(--primary)] mb-3">
            {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
          </div>
          <div className="text-sm sm:text-base font-semibold text-[var(--ink)]">
            {busy ? "Reading & decoding image locally..." : dropHeading}
          </div>
          <p className="text-xs text-[var(--ink-3)] mt-1">
            Control format, resolution, quality &amp; file size · 100% private in your browser
          </p>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-700 dark:text-rose-300 leading-relaxed">
          {error}
        </div>
      )}

      {/* Controls & Live Output */}
      {sourceImg && file && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Controls */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <span className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">
                  Output Format
                </span>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--line)]">
                  {(Object.keys(FORMAT_LABELS) as OutFormat[]).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setOutFormat(fmt)}
                      className={`py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                        outFormat === fmt
                          ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm"
                          : "text-[var(--ink-3)]"
                      }`}
                    >
                      {FORMAT_LABELS[fmt].label}
                    </button>
                  ))}
                </div>
              </div>

              {outFormat !== "image/png" && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--ink-2)] font-medium">Quality (File Size)</span>
                    <span className="font-mono font-bold text-[var(--ink)]">{quality}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    step={1}
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="w-full accent-[#364230] dark:accent-[#E4BD62]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">
                  Resolution (Max Width)
                </label>
                <select
                  value={maxWidth}
                  onChange={(e) => setMaxWidth(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--ink)]"
                >
                  <option value={0}>
                    Original ({sourceImg.naturalWidth} × {sourceImg.naturalHeight} px)
                  </option>
                  <option value={2560}>Max 2560 px (QHD)</option>
                  <option value={1920}>Max 1920 px (Full HD)</option>
                  <option value={1280}>Max 1280 px (HD / Web)</option>
                  <option value={800}>Max 800 px (Compact)</option>
                </select>
              </div>

              {outFormat === "image/jpeg" && (
                <label className="flex items-center justify-between text-xs text-[var(--ink-2)]">
                  <span>Background (for transparency)</span>
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-9 h-7 rounded cursor-pointer border border-[var(--line)]"
                  />
                </label>
              )}

              {/* File size comparison */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3.5 text-xs space-y-1.5 font-mono">
                <div className="flex justify-between">
                  <span className="text-[var(--ink-3)]">Original</span>
                  <span className="text-[var(--ink)] font-semibold">{fmtBytes(file.size)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--ink-3)]">Converted</span>
                  <span className="text-[var(--primary)] font-bold">
                    {outBlob ? fmtBytes(outBlob.size) : "—"}
                  </span>
                </div>
                {outDims && (
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-3)]">Output Size</span>
                    <span className="text-[var(--ink)]">
                      {outDims.w} × {outDims.h} px
                    </span>
                  </div>
                )}
                {outBlob && savingsPct !== 0 && (
                  <div className="pt-1 border-t border-[var(--line)] text-[11px] text-[#586A4D] dark:text-[#C2CFAB]">
                    {savingsPct > 0
                      ? `${savingsPct}% smaller than original`
                      : `${Math.abs(savingsPct)}% larger than original`}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={downloadOutput}
                  disabled={!outBlob}
                  className="btn-primary flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  Download {FORMAT_LABELS[outFormat].label}
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold text-[var(--ink-2)] hover:border-[var(--primary)] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  New
                </button>
              </div>
              <DownloadReadyBanner file={readyFile} />
            </div>

            {/* Live Preview */}
            <div className="lg:col-span-7 space-y-2">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3 flex items-center justify-center min-h-[260px] overflow-hidden">
                {outUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={outUrl}
                    alt="Converted preview"
                    className="max-h-[420px] w-auto rounded-xl object-contain"
                  />
                ) : (
                  <Loader2 className="w-5 h-5 animate-spin text-[var(--ink-3)]" />
                )}
              </div>
              <div className="text-xs text-[var(--ink-3)] truncate">
                {file.name} {sourceNote ? `· ${sourceNote}` : ""}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
