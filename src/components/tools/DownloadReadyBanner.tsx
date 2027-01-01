"use client";

import { Download, ExternalLink, Share2 } from "lucide-react";
import { shareOrSaveFile } from "@/lib/download";

export interface ReadyFile {
  blob: Blob;
  url: string;
  fileName: string;
  isIOS: boolean;
  isInApp: boolean;
}

/**
 * Reliable mobile/iPhone save fallback shown after generating PDFs, images, QR codes, or barcodes.
 * On iOS Safari and WhatsApp/Instagram in-app browsers, programmatic `a.click()` after async work
 * is often blocked; tapping these buttons directly satisfies user-gesture requirements.
 */
export function DownloadReadyBanner({ file }: { file: ReadyFile | null }) {
  if (!file) return null;

  return (
    <div className="rounded-xl border border-[#607157]/30 bg-[var(--primary-soft)] p-3.5 sm:p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[var(--ink)] truncate max-w-full">
          File ready: <span className="font-mono">{file.fileName}</span>
        </span>
        {(file.isIOS || file.isInApp) && (
          <span className="text-[11px] text-[var(--ink-2)]">
            {file.isInApp
              ? "In-app browser detected — tap Save/Share below or open in Safari/Chrome."
              : "On iPhone, tap Save or Share → Save to Files if download didn't start."}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a
          href={file.url}
          download={file.fileName}
          rel="noopener"
          className="btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold"
        >
          <Download className="w-3.5 h-3.5" />
          Download Again
        </a>

        <button
          type="button"
          onClick={() => {
            shareOrSaveFile(file.blob, file.fileName);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] text-xs font-semibold text-[var(--ink)] hover:border-[var(--primary)] cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          Share / Save to Files
        </button>

        <a
          href={file.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-xs font-medium text-[var(--ink-2)] hover:border-[var(--primary)]"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Open
        </a>
      </div>
    </div>
  );
}
