"use client";

import { useState, useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";
import { Download } from "lucide-react";
import { triggerBlobDownload } from "@/lib/download";
import { DownloadReadyBanner, type ReadyFile } from "@/components/tools/DownloadReadyBanner";

export function BarcodeWidget() {
  const [value, setValue] = useState("ILOVEFREETOOL");
  const [format, setFormat] = useState<"CODE128" | "CODE39" | "EAN13">("CODE128");
  const [err, setErr] = useState("");
  const [readyFile, setReadyFile] = useState<ReadyFile | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setErr("");
    try {
      JsBarcode(canvas, value.trim() || "123456789012", {
        format,
        lineColor: "#263022",
        background: "#FFFFFF",
        width: 2,
        height: 88,
        displayValue: true,
        margin: 14,
      });
    } catch {
      setErr(
        format === "EAN13"
          ? "EAN-13 requires 12 or 13 numeric digits."
          : "Enter valid characters for this barcode format."
      );
    }
  }, [value, format]);

  const downloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const res = triggerBlobDownload(blob, `barcode-${format.toLowerCase()}.png`, readyFile?.url);
      setReadyFile({ blob, ...res });
    }, "image/png");
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">Barcode Text / Number</label>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={format === "EAN13" ? "590123412345" : "Enter text or SKU"}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm font-mono text-[var(--ink)] outline-none focus:border-[var(--primary)]"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">Format</label>
          <select
            value={format}
            onChange={(e) => {
              const f = e.target.value as "CODE128" | "CODE39" | "EAN13";
              setFormat(f);
              if (f === "EAN13") setValue("590123412345");
            }}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none"
          >
            <option value="CODE128">CODE128</option>
            <option value="CODE39">CODE39</option>
            <option value="EAN13">EAN-13</option>
          </select>
        </div>
      </div>

      {err && <p className="text-xs text-rose-600 dark:text-rose-400">{err}</p>}

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 flex flex-col items-center gap-4">
        <div className="bg-white rounded-xl border border-[var(--line)] p-3 max-w-full overflow-x-auto">
          <canvas ref={canvasRef} className="max-w-full h-auto block" />
        </div>
        <button
          type="button"
          onClick={downloadPng}
          disabled={Boolean(err)}
          className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          Download PNG Barcode
        </button>
        <div className="w-full">
          <DownloadReadyBanner file={readyFile} />
        </div>
      </div>
    </div>
  );
}
