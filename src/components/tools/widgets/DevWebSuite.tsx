"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = (txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return { copied, copy };
}

/* ── Color math (HEX → RGB → HSL → OKLCH + WCAG 2.1 contrast) ────────────── */
function hexToRgb(hex: string): [number, number, number] {
  const c = hex.replace("#", "").trim();
  const full = c.length === 3 ? c.split("").map((x) => x + x).join("") : c;
  if (!/^[0-9a-f]{6}$/i.test(full)) return [54, 66, 48];
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
}
function rgbToHsl(r: number, g: number, b: number): string {
  const R = r / 255, G = g / 255, B = b / 255;
  const max = Math.max(R, G, B), min = Math.min(R, G, B), d = max - min;
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === R) h = ((G - B) / d + (G < B ? 6 : 0)) * 60;
    else if (max === G) h = ((B - R) / d + 2) * 60;
    else h = ((R - G) / d + 4) * 60;
  }
  return `hsl(${Math.round(h)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}
function linearize(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}
function rgbToOklch(r: number, g: number, b: number): string {
  const R = linearize(r), G = linearize(g), B = linearize(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const Bc = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(A, Bc);
  let H = (Math.atan2(Bc, A) * 180) / Math.PI;
  if (H < 0) H += 360;
  return `oklch(${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${Math.round(H)})`;
}
function relLum(rgb: [number, number, number]): number {
  return 0.2126 * linearize(rgb[0]) + 0.7152 * linearize(rgb[1]) + 0.0722 * linearize(rgb[2]);
}
function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relLum(hexToRgb(hex1)), l2 = relLum(hexToRgb(hex2));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/* ── SVG → JSX optimizer ─────────────────────────────────────────────────── */
function optimizeAndConvertSvg(raw: string, toJsx: boolean): string {
  let s = raw
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\?xml[^>]*\?>/gi, "")
    .replace(/<!DOCTYPE[^>]*>/gi, "")
    .replace(/\s+(xmlns:xlink|data-name|xml:space)="[^"]*"/gi, "")
    .replace(/>\s+</g, "><")
    .trim();
  if (!toJsx) return s;
  const jsx = s
    .replace(/\bclass=/g, "className=")
    .replace(/\b([a-z]+)-([a-z-]+)=/g, (_: string, a: string, b: string) => `${a}${b.replace(/(?:^|-)([a-z])/g, (__: string, c: string) => c.toUpperCase())}=`);
  return `export function CustomIcon(props: React.SVGProps<SVGSVGElement>) {\n  return (\n    ${jsx.replace(/<svg\b/, "<svg {...props}")}\n  );\n}`;
}

/* ── HTML entities ───────────────────────────────────────────────────────── */
const encodeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const decodeHtml = (s: string) => {
  const el = document.createElement("textarea");
  el.innerHTML = s;
  return el.value;
};

export function DevWebSuite({ toolId }: { toolId: string }) {
  const { copied, copy } = useCopy();

  // Flex/Grid
  const [layoutMode, setLayoutMode] = useState<"flex" | "grid">("flex");
  const [justify, setJustify] = useState("center");
  const [align, setAlign] = useState("center");
  const [gap, setGap] = useState(12);
  const [cols, setCols] = useState(3);

  // Shadow & Gradient
  const [sgMode, setSgMode] = useState<"shadow" | "gradient">("shadow");
  const [sx, setSx] = useState(0);
  const [sy, setSy] = useState(12);
  const [sBlur, setSBlur] = useState(28);
  const [sAlpha, setSAlpha] = useState(18);
  const [gAngle, setGAngle] = useState(135);
  const [gC1, setGC1] = useState("#364230");
  const [gC2, setGC2] = useState("#E4BD62");

  // SVG
  const [svgIn, setSvgIn] = useState(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">\n  <!-- demo icon -->\n  <circle cx="12" cy="12" r="9"/>\n</svg>`);
  const [svgMode, setSvgMode] = useState<"jsx" | "opt">("jsx");

  // Color
  const [fgHex, setFgHex] = useState("#263022");
  const [bgHex, setBgHex] = useState("#F8F7F2");

  // Meta OG
  const [mTitle, setMTitle] = useState("iLove Free Tool — 118 Free Browser Tools");
  const [mDesc, setMDesc] = useState("Free PDF, money, student, text & modern developer tools running locally in your browser.");
  const [mUrl, setMUrl] = useState("https://ilovefreetool.in");
  const [mImg, setMImg] = useState("https://ilovefreetool.in/og-image.png");

  // HTML entities
  const [hIn, setHIn] = useState(`<div class="card">5 > 3 & "Free"</div>`);
  const [hOut, setHOut] = useState("");

  if (toolId === "css-flex-grid-gen") {
    const css = layoutMode === "flex"
      ? `.container {\n  display: flex;\n  justify-content: ${justify};\n  align-items: ${align};\n  gap: ${gap}px;\n}`
      : `.container {\n  display: grid;\n  grid-template-columns: repeat(${cols}, minmax(0, 1fr));\n  gap: ${gap}px;\n}`;
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2 items-center">
          {(["flex", "grid"] as const).map((m) => (
            <button key={m} type="button" onClick={() => setLayoutMode(m)} className={`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize border cursor-pointer ${layoutMode === m ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>{m}</button>
          ))}
          {layoutMode === "flex" ? (
            <>
              <select value={justify} onChange={(e) => setJustify(e.target.value)} className="px-2.5 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-xs">
                {["flex-start", "center", "flex-end", "space-between", "space-around"].map((v) => <option key={v} value={v}>justify: {v}</option>)}
              </select>
              <select value={align} onChange={(e) => setAlign(e.target.value)} className="px-2.5 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-xs">
                {["flex-start", "center", "flex-end", "stretch"].map((v) => <option key={v} value={v}>align: {v}</option>)}
              </select>
            </>
          ) : (
            <label className="text-xs text-[var(--ink-2)] flex items-center gap-2">Cols: {cols}<input type="range" min={1} max={6} value={cols} onChange={(e) => setCols(Number(e.target.value))} className="accent-[#364230]" /></label>
          )}
          <label className="text-xs text-[var(--ink-2)] flex items-center gap-2">Gap: {gap}px<input type="range" min={0} max={36} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="accent-[#364230]" /></label>
        </div>
        <div
          className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-5 min-h-[160px]"
          style={layoutMode === "flex" ? { display: "flex", justifyContent: justify, alignItems: align, gap } : { display: "grid", gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap }}
        >
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="px-5 py-3 rounded-xl bg-[var(--primary)] text-white font-mono text-sm font-bold text-center">{n}</div>
          ))}
        </div>
        <div className="relative rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4">
          <pre className="font-mono text-xs text-[var(--ink)]">{css}</pre>
          <button type="button" onClick={() => copy(css)} className="absolute top-3 end-3 btn-primary px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer">{copied ? "Copied" : "Copy CSS"}</button>
        </div>
      </div>
    );
  }

  if (toolId === "css-shadow-gradient-gen") {
    const css = sgMode === "shadow"
      ? `box-shadow: ${sx}px ${sy}px ${sBlur}px rgba(38, 48, 34, ${(sAlpha / 100).toFixed(2)});`
      : `background: linear-gradient(${gAngle}deg, ${gC1} 0%, ${gC2} 100%);`;
    return (
      <div className="space-y-5">
        <div className="flex gap-2">
          <button type="button" onClick={() => setSgMode("shadow")} className={`px-4 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${sgMode === "shadow" ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>Box Shadow</button>
          <button type="button" onClick={() => setSgMode("gradient")} className={`px-4 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${sgMode === "gradient" ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>Linear Gradient</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3 text-xs">
            {sgMode === "shadow" ? (
              <>
                <label className="block">Horizontal Offset: {sx}px<input type="range" min={-40} max={40} value={sx} onChange={(e) => setSx(Number(e.target.value))} className="w-full accent-[#364230]" /></label>
                <label className="block">Vertical Offset: {sy}px<input type="range" min={-40} max={40} value={sy} onChange={(e) => setSy(Number(e.target.value))} className="w-full accent-[#364230]" /></label>
                <label className="block">Blur Radius: {sBlur}px<input type="range" min={0} max={80} value={sBlur} onChange={(e) => setSBlur(Number(e.target.value))} className="w-full accent-[#364230]" /></label>
                <label className="block">Opacity: {sAlpha}%<input type="range" min={0} max={60} value={sAlpha} onChange={(e) => setSAlpha(Number(e.target.value))} className="w-full accent-[#364230]" /></label>
              </>
            ) : (
              <>
                <label className="block">Angle: {gAngle}°<input type="range" min={0} max={360} value={gAngle} onChange={(e) => setGAngle(Number(e.target.value))} className="w-full accent-[#364230]" /></label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">Start <input type="color" value={gC1} onChange={(e) => setGC1(e.target.value)} className="w-10 h-8 rounded cursor-pointer" /></label>
                  <label className="flex items-center gap-2">End <input type="color" value={gC2} onChange={(e) => setGC2(e.target.value)} className="w-10 h-8 rounded cursor-pointer" /></label>
                </div>
              </>
            )}
          </div>
          <div className="h-44 rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] flex items-center justify-center p-6">
            {sgMode === "shadow" ? (
              <div className="w-36 h-24 rounded-2xl bg-[var(--surface)] border border-[var(--line)]" style={{ boxShadow: `${sx}px ${sy}px ${sBlur}px rgba(38,48,34,${sAlpha / 100})` }} />
            ) : (
              <div className="w-full h-full rounded-2xl" style={{ background: `linear-gradient(${gAngle}deg, ${gC1} 0%, ${gC2} 100%)` }} />
            )}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] px-4 py-3">
          <code className="font-mono text-xs text-[var(--ink)] break-all">{css}</code>
          <button type="button" onClick={() => copy(css)} className="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-semibold shrink-0 cursor-pointer">{copied ? "Copied" : "Copy"}</button>
        </div>
      </div>
    );
  }

  if (toolId === "svg-to-jsx") {
    const out = optimizeAndConvertSvg(svgIn, svgMode === "jsx");
    const saved = Math.max(0, svgIn.length - optimizeAndConvertSvg(svgIn, false).length);
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setSvgMode("jsx")} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${svgMode === "jsx" ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>SVG → React JSX</button>
          <button type="button" onClick={() => setSvgMode("opt")} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${svgMode === "opt" ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--line)] bg-[var(--bg-subtle)]"}`}>Optimize SVG</button>
          <span className="text-xs font-mono text-[var(--ink-3)]">Saved {saved} bytes</span>
          <button type="button" onClick={() => copy(out)} className="ms-auto btn-primary px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">{copied ? "Copied" : "Copy"}</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea rows={9} value={svgIn} onChange={(e) => setSvgIn(e.target.value)} className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs" />
          <pre className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3.5 font-mono text-xs text-[var(--ink)] overflow-x-auto whitespace-pre-wrap">{out}</pre>
        </div>
      </div>
    );
  }

  if (toolId === "color-contrast-checker") {
    const rgb = hexToRgb(fgHex);
    const ratio = contrastRatio(fgHex, bgHex);
    const badge = (ok: boolean, lbl: string) => (
      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${ok ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-rose-500/15 text-rose-700 dark:text-rose-300"}`}>
        {lbl}: {ok ? "PASS" : "FAIL"}
      </span>
    );
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block text-xs text-[var(--ink-3)]">Foreground / Primary Color<div className="flex gap-2 mt-1"><input type="color" value={fgHex} onChange={(e) => setFgHex(e.target.value)} className="w-12 h-10 rounded cursor-pointer" /><input type="text" value={fgHex} onChange={(e) => setFgHex(e.target.value)} className="flex-1 px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" /></div></label>
          <label className="block text-xs text-[var(--ink-3)]">Background Color<div className="flex gap-2 mt-1"><input type="color" value={bgHex} onChange={(e) => setBgHex(e.target.value)} className="w-12 h-10 rounded cursor-pointer" /><input type="text" value={bgHex} onChange={(e) => setBgHex(e.target.value)} className="flex-1 px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" /></div></label>
        </div>
        <div className="rounded-2xl border border-[var(--line)] p-6 text-center space-y-2" style={{ backgroundColor: bgHex, color: fgHex }}>
          <div className="text-2xl font-bold">Sample Heading Text</div>
          <div className="text-sm">WCAG 2.1 readability preview at normal paragraph size.</div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xl font-extrabold text-[var(--primary)] me-2">{ratio.toFixed(2)}:1</span>
          {badge(ratio >= 4.5, "AA Normal")}
          {badge(ratio >= 3, "AA Large")}
          {badge(ratio >= 7, "AAA Normal")}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
          {[["RGB", `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`], ["HSL", rgbToHsl(rgb[0], rgb[1], rgb[2])], ["OKLCH", rgbToOklch(rgb[0], rgb[1], rgb[2])]].map(([k, v]) => (
            <button key={k} type="button" onClick={() => copy(v)} className="text-start rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-3 hover:border-[var(--primary)] cursor-pointer">
              <div className="text-[var(--ink-3)]">{k}</div>
              <div className="font-bold text-[var(--ink)] mt-0.5 break-all">{v}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (toolId === "meta-og-generator") {
    const html = `<title>${mTitle}</title>\n<meta name="description" content="${mDesc}" />\n<meta property="og:title" content="${mTitle}" />\n<meta property="og:description" content="${mDesc}" />\n<meta property="og:url" content="${mUrl}" />\n<meta property="og:image" content="${mImg}" />\n<meta property="og:type" content="website" />\n<meta name="twitter:card" content="summary_large_image" />\n<meta name="twitter:title" content="${mTitle}" />\n<meta name="twitter:description" content="${mDesc}" />\n<meta name="twitter:image" content="${mImg}" />`;
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <input value={mTitle} onChange={(e) => setMTitle(e.target.value)} placeholder="Page Title" className="px-3.5 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)]" />
          <input value={mUrl} onChange={(e) => setMUrl(e.target.value)} placeholder="Canonical URL" className="px-3.5 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono" />
          <input value={mDesc} onChange={(e) => setMDesc(e.target.value)} placeholder="Meta Description" className="px-3.5 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] sm:col-span-2" />
          <input value={mImg} onChange={(e) => setMImg(e.target.value)} placeholder="OG Image URL (1200×630)" className="px-3.5 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono sm:col-span-2" />
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 space-y-1 max-w-lg">
          <div className="text-[11px] text-[#607157] dark:text-[#A3B291] font-mono truncate">{mUrl}</div>
          <div className="text-base font-semibold text-[#1D4ED8] dark:text-[#93C5FD] leading-snug">{mTitle || "Page Title"}</div>
          <div className="text-xs text-[var(--ink-2)] leading-relaxed">{mDesc || "Meta description preview..."}</div>
        </div>
        <div className="relative rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 overflow-x-auto">
          <pre className="font-mono text-xs text-[var(--ink)]">{html}</pre>
          <button type="button" onClick={() => copy(html)} className="absolute top-3 end-3 btn-primary px-3 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} {copied ? "Copied" : "Copy HTML"}
          </button>
        </div>
      </div>
    );
  }

  // HTML Entity Encoder / Decoder
  return (
    <div className="space-y-4">
      <textarea rows={4} value={hIn} onChange={(e) => setHIn(e.target.value)} className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setHOut(encodeHtml(hIn))} className="btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer">Encode Entities</button>
        <button type="button" onClick={() => setHOut(decodeHtml(hIn))} className="px-5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-semibold cursor-pointer">Decode Entities</button>
      </div>
      {hOut && (
        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 space-y-2">
          <div className="flex justify-between text-xs text-[var(--ink-3)]"><span>Output</span><button type="button" onClick={() => copy(hOut)} className="text-[var(--primary)] font-semibold cursor-pointer">{copied ? "Copied" : "Copy"}</button></div>
          <pre className="font-mono text-xs sm:text-sm text-[var(--ink)] whitespace-pre-wrap break-all">{hOut}</pre>
        </div>
      )}
    </div>
  );
}
