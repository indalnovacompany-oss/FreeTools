"use client";

import { useState, useEffect, useRef } from "react";
import { Copy, Check, RefreshCw, Play, Pause, RotateCcw, Flag, Maximize2, Minimize2 } from "lucide-react";

const TIMER_BGS = [
  {
    id: "classic",
    label: "Classic",
    swatch: "linear-gradient(135deg, #F8F7F2 0%, #E5E8DC 100%)",
    style: { background: "var(--bg-subtle)", color: "var(--ink)" },
    subColor: "var(--ink-3)",
    barBg: "rgba(54,66,48,0.14)",
    barFill: "var(--primary)",
    border: "1px solid var(--line)",
  },
  {
    id: "forest",
    label: "Forest",
    swatch: "linear-gradient(135deg, #222C1F 0%, #44553B 100%)",
    style: { background: "linear-gradient(135deg, #222C1F 0%, #3F4F37 100%)", color: "#F8F7F2" },
    subColor: "#C5D1B8",
    barBg: "rgba(248,247,242,0.18)",
    barFill: "#E4BD62",
    border: "1px solid rgba(163,178,145,0.35)",
  },
  {
    id: "golden",
    label: "Golden",
    swatch: "linear-gradient(135deg, #F0DA8B 0%, #E0B24F 100%)",
    style: { background: "linear-gradient(135deg, #F0DA8B 0%, #E0B24F 100%)", color: "#1C2418" },
    subColor: "#3D4936",
    barBg: "rgba(28,36,24,0.14)",
    barFill: "#263022",
    border: "1px solid rgba(140,106,29,0.28)",
  },
  {
    id: "ocean",
    label: "Ocean",
    swatch: "linear-gradient(135deg, #0E2940 0%, #1F6080 100%)",
    style: { background: "linear-gradient(135deg, #0E2940 0%, #1F6080 100%)", color: "#F8FAFC" },
    subColor: "#BAE6FD",
    barBg: "rgba(255,255,255,0.2)",
    barFill: "#7DD3FC",
    border: "1px solid rgba(125,211,252,0.3)",
  },
  {
    id: "sunset",
    label: "Sunset",
    swatch: "linear-gradient(135deg, #4A2237 0%, #9E473E 58%, #DA8A4F 100%)",
    style: { background: "linear-gradient(135deg, #4A2237 0%, #9E473E 58%, #DA8A4F 100%)", color: "#FFF8F0" },
    subColor: "#FDE6D2",
    barBg: "rgba(255,248,240,0.2)",
    barFill: "#FDE68A",
    border: "1px solid rgba(253,230,138,0.28)",
  },
  {
    id: "midnight",
    label: "Midnight",
    swatch: "linear-gradient(135deg, #090D16 0%, #1E293B 100%)",
    style: { background: "linear-gradient(135deg, #090D16 0%, #1E293B 100%)", color: "#F8FAFC" },
    subColor: "#94A3B8",
    barBg: "rgba(248,250,252,0.16)",
    barFill: "#E4BD62",
    border: "1px solid rgba(148,163,184,0.25)",
  },
] as const;

const TIMER_PRESETS = [
  { label: "10m", mins: 10 },
  { label: "25m", mins: 25 },
  { label: "50m", mins: 50 },
  { label: "90m", mins: 90 },
  { label: "2h", mins: 120 },
  { label: "3h", mins: 180 },
  { label: "4h", mins: 240 },
  { label: "6h", mins: 360 },
];

function playDoneChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.16);
      osc.stop(ctx.currentTime + idx * 0.16 + 0.6);
    });
  } catch {
    // Ignore autoplay errors silently
  }
}

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}
function base64ToUtf8(b64: string): string {
  const bin = atob(b64.trim());
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function UtilSuite({ toolId }: { toolId: string }) {
  const [copied, setCopied] = useState(false);
  const copy = (txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  // Password
  const [pwLen, setPwLen] = useState(16);
  const [pwOpts, setPwOpts] = useState({ upper: true, lower: true, num: true, sym: true });
  const [pw, setPw] = useState("");
  const genPw = () => {
    let chars = "";
    if (pwOpts.upper) chars += "ABCDEFGHJKLMNPQRSTUVWXYZ";
    if (pwOpts.lower) chars += "abcdefghijkmnopqrstuvwxyz";
    if (pwOpts.num) chars += "23456789";
    if (pwOpts.sym) chars += "!@#$%^&*_-+=";
    if (!chars) chars = "abcdefghijkmnopqrstuvwxyz";
    const arr = new Uint32Array(pwLen);
    crypto.getRandomValues(arr);
    setPw(Array.from(arr, (n) => chars[n % chars.length]).join(""));
  };
  useEffect(() => {
    if (toolId === "password-generator" && !pw) genPw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toolId]);

  // JSON / Base64 / URL
  const [textIn, setTextIn] = useState(
    toolId === "json-formatter" ? '{"name":"iLove Free Tool","free":true,"tools":92}' : "https://ilovefreetool.in/?q=hello world"
  );
  const [textOut, setTextOut] = useState("");
  const [err, setErr] = useState("");

  // UUID
  const [uuidCount, setUuidCount] = useState(5);
  const [uuids, setUuids] = useState<string[]>([]);
  const genUuids = () => setUuids(Array.from({ length: uuidCount }, () => crypto.randomUUID()));
  useEffect(() => {
    if (toolId === "uuid-generator" && uuids.length === 0) genUuids();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toolId]);

  // Stopwatch
  const [swMs, setSwMs] = useState(0);
  const [swRun, setSwRun] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  useEffect(() => {
    if (!swRun) return;
    const start = Date.now() - swMs;
    const id = setInterval(() => setSwMs(Date.now() - start), 37);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swRun]);

  // Pomodoro / Countdown (supports 1 min up to 24 hours + 6 background themes)
  const [mins, setMins] = useState(25);
  const [secLeft, setSecLeft] = useState(25 * 60);
  const [tmRun, setTmRun] = useState(false);
  const [tmDone, setTmDone] = useState(false);
  const [customHours, setCustomHours] = useState("2");
  const [customMins, setCustomMins] = useState("0");
  const [timerBg, setTimerBg] = useState<string>("classic");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const timerBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (toolId !== "study-timer") return;
    try {
      const saved = localStorage.getItem("ilft_timer_bg");
      if (saved && TIMER_BGS.some((b) => b.id === saved)) setTimerBg(saved);
    } catch {
      // ignore storage errors
    }
  }, [toolId]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => {
    if (!tmRun) return;
    const id = setInterval(() => {
      setSecLeft((s) => {
        if (s <= 1) {
          setTmRun(false);
          setTmDone(true);
          playDoneChime();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [tmRun]);

  // Random picker
  const [rMin, setRMin] = useState(1);
  const [rMax, setRMax] = useState(100);
  const [rCount, setRCount] = useState(1);
  const [rUnique, setRUnique] = useState(true);
  const [rRes, setRRes] = useState<number[]>([]);

  if (toolId === "password-generator") {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 flex items-center justify-between gap-3">
          <span className="font-mono text-lg sm:text-xl font-bold text-[var(--ink)] break-all">{pw}</span>
          <div className="flex gap-1.5 shrink-0">
            <button type="button" onClick={genPw} className="p-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] cursor-pointer" aria-label="Regenerate">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => copy(pw)} className="btn-primary px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer">
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-[var(--ink-2)]">Length</span>
            <span className="font-mono font-bold text-[var(--ink)]">{pwLen}</span>
          </div>
          <input type="range" min={8} max={48} value={pwLen} onChange={(e) => setPwLen(Number(e.target.value))} className="w-full accent-[#364230] dark:accent-[#E4BD62]" />
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-[var(--ink-2)]">
          {(["upper", "lower", "num", "sym"] as const).map((k) => (
            <label key={k} className="inline-flex items-center gap-1.5 cursor-pointer capitalize">
              <input type="checkbox" checked={pwOpts[k]} onChange={(e) => setPwOpts((o) => ({ ...o, [k]: e.target.checked }))} className="accent-[#364230]" />
              {k === "upper" ? "A–Z" : k === "lower" ? "a–z" : k === "num" ? "0–9" : "Symbols"}
            </label>
          ))}
        </div>
        <button type="button" onClick={genPw} className="btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer">
          Generate New Password
        </button>
      </div>
    );
  }

  if (toolId === "json-formatter") {
    const run = (indent: number) => {
      setErr("");
      try {
        setTextIn(JSON.stringify(JSON.parse(textIn), null, indent));
      } catch (e) {
        setErr(e instanceof Error ? e.message : "Invalid JSON");
      }
    };
    return (
      <div className="space-y-4">
        <textarea rows={9} value={textIn} onChange={(e) => setTextIn(e.target.value)} className="w-full p-4 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-xs sm:text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
        {err && <p className="text-xs text-rose-600 dark:text-rose-400 font-mono">{err}</p>}
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => run(2)} className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">Format (2 spaces)</button>
          <button type="button" onClick={() => run(0)} className="px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-semibold cursor-pointer">Minify</button>
          <button type="button" onClick={() => copy(textIn)} className="ms-auto px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold cursor-pointer">{copied ? "Copied" : "Copy"}</button>
        </div>
      </div>
    );
  }

  if (toolId === "base64-tool" || toolId === "url-encoder") {
    const encode = () => {
      setErr("");
      try {
        setTextOut(toolId === "base64-tool" ? utf8ToBase64(textIn) : encodeURIComponent(textIn));
      } catch {
        setErr("Could not encode this input.");
      }
    };
    const decode = () => {
      setErr("");
      try {
        setTextOut(toolId === "base64-tool" ? base64ToUtf8(textIn) : decodeURIComponent(textIn));
      } catch {
        setErr("Invalid encoded string.");
      }
    };
    return (
      <div className="space-y-4">
        <textarea rows={4} value={textIn} onChange={(e) => setTextIn(e.target.value)} placeholder="Input..." className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={encode} className="btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer">Encode</button>
          <button type="button" onClick={decode} className="px-5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-semibold cursor-pointer">Decode</button>
        </div>
        {err && <p className="text-xs text-rose-500">{err}</p>}
        {textOut && (
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 space-y-2">
            <div className="flex justify-between items-center text-xs text-[var(--ink-3)]">
              <span>Output</span>
              <button type="button" onClick={() => copy(textOut)} className="font-semibold text-[var(--primary)] cursor-pointer">{copied ? "Copied" : "Copy"}</button>
            </div>
            <pre className="font-mono text-xs sm:text-sm text-[var(--ink)] whitespace-pre-wrap break-all">{textOut}</pre>
          </div>
        )}
      </div>
    );
  }

  if (toolId === "uuid-generator") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs text-[var(--ink-2)]">Count: {uuidCount}</span>
          <input type="range" min={1} max={50} value={uuidCount} onChange={(e) => setUuidCount(Number(e.target.value))} className="accent-[#364230] dark:accent-[#E4BD62]" />
          <button type="button" onClick={genUuids} className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">Generate</button>
          <button type="button" onClick={() => copy(uuids.join("\n"))} className="ms-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold cursor-pointer">
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy All"}
          </button>
        </div>
        <pre className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 font-mono text-xs sm:text-sm text-[var(--ink)] max-h-80 overflow-y-auto">
          {uuids.join("\n")}
        </pre>
      </div>
    );
  }

  if (toolId === "stopwatch") {
    const pad = (n: number) => String(n).padStart(2, "0");
    const fmtSw = (ms: number) => `${pad(Math.floor(ms / 60000))}:${pad(Math.floor((ms % 60000) / 1000))}.${pad(Math.floor((ms % 1000) / 10))}`;
    return (
      <div className="space-y-6 text-center">
        <div className="py-8 rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] font-mono text-5xl sm:text-6xl font-extrabold text-[var(--ink)] tabular-nums">
          {fmtSw(swMs)}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => setSwRun((r) => !r)} className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold cursor-pointer">
            {swRun ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {swRun ? "Pause" : "Start"}
          </button>
          <button type="button" onClick={() => setLaps((l) => [swMs, ...l])} disabled={swMs === 0} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-sm font-semibold cursor-pointer disabled:opacity-40">
            <Flag className="w-4 h-4" /> Lap
          </button>
          <button type="button" onClick={() => { setSwRun(false); setSwMs(0); setLaps([]); }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-sm font-semibold cursor-pointer">
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </div>
        {laps.length > 0 && (
          <div className="max-w-xs mx-auto rounded-xl border border-[var(--line)] divide-y divide-[var(--line)] text-xs font-mono">
            {laps.map((l, i) => (
              <div key={i} className="flex justify-between px-4 py-2">
                <span className="text-[var(--ink-3)]">Lap {laps.length - i}</span>
                <span className="text-[var(--ink)] font-semibold">{fmtSw(l)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (toolId === "study-timer") {
    const pad = (n: number) => String(n).padStart(2, "0");
    const hh = Math.floor(secLeft / 3600);
    const mm = Math.floor((secLeft % 3600) / 60);
    const ss = secLeft % 60;
    const totalSec = Math.max(1, mins * 60);
    const pctLeft = Math.max(0, Math.min(100, (secLeft / totalSec) * 100));
    const activeBg = TIMER_BGS.find((b) => b.id === timerBg) || TIMER_BGS[0];

    const applyMinutes = (m: number) => {
      const clamped = Math.max(1, Math.min(1440, Math.round(m)));
      setTmRun(false);
      setTmDone(false);
      setMins(clamped);
      setSecLeft(clamped * 60);
      setCustomHours(String(Math.floor(clamped / 60)));
      setCustomMins(String(clamped % 60));
    };

    const applyCustom = () => {
      const h = Math.max(0, Math.min(24, Number(customHours) || 0));
      const m = Math.max(0, Math.min(1440, Number(customMins) || 0));
      const total = h * 60 + m;
      if (total >= 1) applyMinutes(total);
    };

    const selectBg = (id: string) => {
      setTimerBg(id);
      try {
        localStorage.setItem("ilft_timer_bg", id);
      } catch {
        // ignore storage errors
      }
    };

    const toggleFullscreen = async () => {
      try {
        if (!document.fullscreenElement && timerBoxRef.current) {
          await timerBoxRef.current.requestFullscreen();
        } else if (document.fullscreenElement) {
          await document.exitFullscreen();
        }
      } catch {
        // ignore browsers without fullscreen support
      }
    };

    return (
      <div className="space-y-5">
        {/* Quick Presets up to 6h */}
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
          {TIMER_PRESETS.map((p) => {
            const active = mins === p.mins;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => applyMinutes(p.mins)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  active
                    ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]"
                    : "border-[var(--line)] bg-[var(--bg-subtle)] text-[var(--ink-2)] hover:border-[var(--primary)]"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Custom Hours + Minutes (up to 24h / 1440 min) */}
        <div className="flex flex-wrap items-end justify-center gap-2.5">
          <div className="w-24">
            <label className="block text-[11px] font-medium text-[var(--ink-3)] mb-1">Hours</label>
            <input
              type="number"
              min={0}
              max={24}
              value={customHours}
              onChange={(e) => setCustomHours(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
            />
          </div>
          <div className="w-24">
            <label className="block text-[11px] font-medium text-[var(--ink-3)] mb-1">Minutes</label>
            <input
              type="number"
              min={0}
              max={1440}
              value={customMins}
              onChange={(e) => setCustomMins(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
            />
          </div>
          <button
            type="button"
            onClick={applyCustom}
            className="px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] hover:border-[var(--primary)] text-xs font-semibold text-[var(--ink)] cursor-pointer h-[38px]"
          >
            Set Time
          </button>
        </div>

        {/* 6 Background Theme Swatches */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px] font-medium text-[var(--ink-3)] me-1">Background:</span>
          {TIMER_BGS.map((bg) => {
            const active = timerBg === bg.id;
            return (
              <button
                key={bg.id}
                type="button"
                onClick={() => selectBg(bg.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium border transition cursor-pointer ${
                  active
                    ? "border-[var(--primary)] bg-[var(--surface)] text-[var(--ink)] ring-2 ring-[var(--primary)]/20"
                    : "border-[var(--line)] bg-[var(--bg-subtle)] text-[var(--ink-2)] hover:border-[var(--line-strong)]"
                }`}
                aria-pressed={active}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                  style={{ background: bg.swatch }}
                />
                <span>{bg.label}</span>
              </button>
            );
          })}
        </div>

        {/* Timer Display Card (Fullscreen capable) */}
        <div
          ref={timerBoxRef}
          className={`relative rounded-2xl overflow-hidden transition-all duration-300 text-center flex flex-col items-center justify-center ${
            isFullscreen ? "min-h-screen rounded-none p-8" : "py-10 sm:py-12 px-5"
          }`}
          style={{ ...activeBg.style, border: isFullscreen ? "none" : activeBg.border }}
        >
          <button
            type="button"
            onClick={toggleFullscreen}
            className="absolute top-3.5 end-3.5 p-2 rounded-lg bg-black/10 hover:bg-black/20 transition cursor-pointer"
            style={{ color: activeBg.style.color }}
            aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen focus mode"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <div
            className="text-xs font-semibold uppercase tracking-widest mb-2"
            style={{ color: activeBg.subColor }}
          >
            {tmDone ? "Time is up!" : tmRun ? "Focus mode active" : `${mins} min countdown`}
          </div>

          <div
            className={`font-mono font-extrabold tabular-nums tracking-tight leading-none ${
              isFullscreen
                ? "text-7xl sm:text-9xl"
                : hh > 0
                  ? "text-4xl sm:text-6xl"
                  : "text-5xl sm:text-7xl"
            }`}
          >
            {hh > 0 ? `${pad(hh)}:` : ""}
            {pad(mm)}:{pad(ss)}
          </div>

          {/* Controls stay accessible in fullscreen too */}
          <div className="flex flex-wrap justify-center gap-2.5 mt-7">
            <button
              type="button"
              onClick={() => {
                if (secLeft === 0) {
                  setSecLeft(mins * 60);
                  setTmDone(false);
                }
                setTmRun((r) => !r);
              }}
              className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold cursor-pointer shadow-sm"
            >
              {tmRun ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {tmRun ? "Pause" : secLeft === 0 ? "Restart" : "Start"}
            </button>
            <button
              type="button"
              onClick={() => {
                setTmRun(false);
                setTmDone(false);
                setSecLeft(mins * 60);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/90 text-[#1C2418] hover:bg-white text-sm font-semibold cursor-pointer border border-black/10"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>

          {/* Bottom Progress Bar */}
          <div
            className="absolute bottom-0 inset-x-0 h-1.5"
            style={{ background: activeBg.barBg }}
          >
            <div
              className="h-full transition-all duration-700"
              style={{ width: `${pctLeft}%`, background: activeBg.barFill }}
            />
          </div>
        </div>
      </div>
    );
  }

  // Random Number Picker
  const pick = () => {
    const lo = Math.min(rMin, rMax);
    const hi = Math.max(rMin, rMax);
    const out: number[] = [];
    const maxCap = Math.min(rCount, rUnique ? hi - lo + 1 : 50);
    while (out.length < maxCap) {
      const n = Math.floor(Math.random() * (hi - lo + 1)) + lo;
      if (!rUnique || !out.includes(n)) out.push(n);
    }
    setRRes(out);
  };
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs text-[var(--ink-3)] mb-1">Min</label>
          <input type="number" value={rMin} onChange={(e) => setRMin(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
        </div>
        <div>
          <label className="block text-xs text-[var(--ink-3)] mb-1">Max</label>
          <input type="number" value={rMax} onChange={(e) => setRMax(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
        </div>
        <div>
          <label className="block text-xs text-[var(--ink-3)] mb-1">Count</label>
          <input type="number" min={1} max={50} value={rCount} onChange={(e) => setRCount(Math.max(1, Number(e.target.value)))} className="w-full px-3 py-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <label className="inline-flex items-center gap-2 text-xs text-[var(--ink-2)] cursor-pointer">
          <input type="checkbox" checked={rUnique} onChange={(e) => setRUnique(e.target.checked)} className="accent-[#364230]" />
          No duplicates
        </label>
        <button type="button" onClick={pick} className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer">Pick Number</button>
      </div>
      {rRes.length > 0 && (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 flex flex-wrap justify-center gap-3">
          {rRes.map((n, i) => (
            <span key={i} className="px-4 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] font-mono text-2xl font-extrabold text-[var(--primary)]">
              {n}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
