export interface DownloadResult {
  url: string;
  fileName: string;
  isIOS: boolean;
  isInApp: boolean;
}

export function detectMobileBrowser(): { isIOS: boolean; isInApp: boolean } {
  if (typeof navigator === "undefined") return { isIOS: false, isInApp: false };
  const ua = navigator.userAgent || "";
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isInApp = /FBAN|FBAV|Instagram|Line\/|WhatsApp|Snapchat|Twitter|MicroMessenger/i.test(ua);
  return { isIOS, isInApp };
}

/**
 * Reliable cross-browser Blob downloader engineered for iPhone Safari & in-app browsers.
 * - Appends <a> to document.body before clicking (required by iOS Safari & Firefox).
 * - Keeps Blob URL alive for 60s so iOS download confirmation prompts never hit a revoked URL.
 * - Returns `{ url, fileName, isIOS, isInApp }` so widgets can show a direct tappable fallback link.
 */
export function triggerBlobDownload(
  blob: Blob,
  fileName: string,
  previousUrl?: string
): DownloadResult {
  if (previousUrl) {
    try {
      URL.revokeObjectURL(previousUrl);
    } catch {
      // ignore
    }
  }

  const { isIOS, isInApp } = detectMobileBrowser();
  const url = URL.createObjectURL(blob);

  try {
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    // On iOS in-app browsers, programmatic download is often ignored; let the visible fallback link handle it cleanly.
    if (!isInApp) {
      a.click();
    }
    setTimeout(() => {
      a.remove();
    }, 1000);
  } catch {
    // Fallback link returned below will still let the user save manually.
  }

  // Keep blob alive long enough for slow mobile download sheets & manual taps.
  setTimeout(() => {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // ignore
    }
  }, 90_000);

  return { url, fileName, isIOS, isInApp };
}

/** Convert PDF/image runtime exceptions into clear, human-friendly messages. */
export function friendlyFileError(err: unknown, context: "pdf" | "image" | "canvas" = "pdf"): string {
  const msg = err instanceof Error ? err.message : String(err || "");
  const lower = msg.toLowerCase();

  if (lower.includes("encrypt") || lower.includes("password")) {
    return "This PDF is password-protected. Unlock or remove the password first, then try again.";
  }
  if (lower.includes("no embedded jpeg preview")) {
    return msg;
  }
  if (lower.includes("memory") || lower.includes("quota") || lower.includes("out of memory") || lower.includes("allocation")) {
    return "This file is too large for your browser's available memory. Close other tabs or try a smaller file / lower resolution.";
  }
  if (lower.includes("winansi") || lower.includes("cannot encode")) {
    return "Some special symbols, emojis, or Hindi characters aren't supported in direct PDF export. Please tap 'Print PDF' → Save as PDF instead.";
  }
  if (lower.includes("heic") || lower.includes("libheif") || lower.includes("format not supported")) {
    return "Could not decode this HEIC photo. Some multi-frame or Live Photo HEIC files aren't supported — try saving a copy as JPG on your phone first.";
  }
  if (lower.includes("invalid") || lower.includes("corrupt") || lower.includes("failed to parse") || lower.includes("could not decode")) {
    return context === "pdf"
      ? "We couldn't read this PDF file. It may be corrupted, damaged, or saved in an unsupported format."
      : "We couldn't read this image file. Please try a standard JPG, PNG, WebP, GIF, or HEIC photo.";
  }
  if (msg && msg.length < 180 && !/undefined|null|stack|typeerror/i.test(msg)) {
    return msg;
  }
  return context === "pdf"
    ? "Something went wrong while creating the PDF. Please check your file and try again (or open this page in Safari/Chrome if using an in-app browser)."
    : "Something went wrong while saving the file. Please try again or open this page directly in Safari/Chrome.";
}

/** Optional Web Share API save helper for iPhone (must be called directly from a user tap). */
export async function shareOrSaveFile(blob: Blob, fileName: string): Promise<boolean> {
  try {
    const file = new File([blob], fileName, { type: blob.type || "application/octet-stream" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: fileName });
      return true;
    }
  } catch {
    // User cancelled or unsupported
  }
  return false;
}
