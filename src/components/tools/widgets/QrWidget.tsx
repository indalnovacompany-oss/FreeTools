"use client";

import { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";
import { Download, Upload } from "lucide-react";
import { triggerBlobDownload } from "@/lib/download";
import { DownloadReadyBanner, type ReadyFile } from "@/components/tools/DownloadReadyBanner";

export function QrWidget() {
  const [tab, setTab] = useState<"url" | "upi" | "wifi">("url");
  const [text, setText] = useState("https://ilovefreetool.in");
  const [color, setColor] = useState("#364230");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [readyFile, setReadyFile] = useState<ReadyFile | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const payload =
      tab === "upi" && !text.startsWith("upi://")
        ? `upi://pay?pa=${text}&pn=iLoveFreeTool`
        : tab === "wifi" && !text.startsWith("WIFI:")
        ? `WIFI:T:WPA;S:${text};P:password123;;`
        : text || "https://ilovefreetool.in";

    QRCode.toCanvas(
      canvas,
      payload,
      {
        width: 260,
        margin: 2,
        errorCorrectionLevel: "H",
        color: { dark: color, light: "#FFFFFF" },
      },
      () => {
        if (!logoUrl) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const img = new Image();
        img.onload = () => {
          const size = 56;
          const x = (canvas.width - size) / 2;
          const y = (canvas.height - size) / 2;
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(x - 4, y - 4, size + 8, size + 8);
          ctx.drawImage(img, x, y, size, size);
        };
        img.src = logoUrl;
      }
    );
  }, [tab, text, color, logoUrl]);

  const downloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const res = triggerBlobDownload(blob, "ilovefreetool-qr.png", readyFile?.url);
      setReadyFile({ blob, ...res });
    }, "image/png");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
      <div className="space-y-4">
        <div className="inline-flex p-1 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)]">
          {(["url", "upi", "wifi"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setTab(mode);
                setText(
                  mode === "url"
                    ? "https://ilovefreetool.in"
                    : mode === "upi"
                    ? "name@upi"
                    : "MyHomeWiFi"
                );
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold uppercase font-mono transition cursor-pointer ${
                tab === mode ? "bg-[var(--surface)] shadow-sm text-[var(--primary)]" : "text-[var(--ink-3)]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[var(--ink-3)] mb-2">
            {tab === "url" ? "Website URL or Text" : tab === "upi" ? "UPI ID" : "Wi-Fi Network Name"}
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div className="flex items-center gap-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[var(--ink-3)] mb-1.5">
              Color
            </label>
            <div className="flex items-center gap-1.5">
              {["#364230", "#607157", "#263022", "#8C6A1D", "#1D251B"].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-6 h-6 rounded-full cursor-pointer ${
                    color === c ? "ring-2 ring-offset-2 ring-[#607157]" : ""
                  }`}
                  style={{ backgroundColor: c }}
                  aria-label={`Select color ${c}`}
                />
              ))}
            </div>
          </div>

          <div className="flex-1">
            <label className="block text-xs font-mono uppercase tracking-wider text-[var(--ink-3)] mb-1.5">
              Center Logo (optional)
            </label>
            <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-dashed border-[var(--line-strong)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--ink-2)] cursor-pointer hover:border-[var(--primary)]">
              <Upload className="w-3.5 h-3.5" />
              {logoUrl ? "Change logo" : "Upload PNG/JPG"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setLogoUrl(URL.createObjectURL(f));
                }}
              />
            </label>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 flex flex-col items-center gap-4">
        <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <canvas ref={canvasRef} className="w-52 h-52 sm:w-60 sm:h-60 block" />
        </div>
        <button
          type="button"
          onClick={downloadPng}
          className="btn-primary w-full max-w-[260px] py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Download Scannable PNG
        </button>
        <div className="w-full">
          <DownloadReadyBanner file={readyFile} />
        </div>
      </div>
    </div>
  );
}
