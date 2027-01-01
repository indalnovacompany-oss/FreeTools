import Link from "next/link";
import { ChevronDown, ShieldCheck, CheckCircle2, ArrowRight, BookOpen } from "lucide-react";
import { ToolDefinition, CategoryId } from "@/config/tools";
import { TOOL_SEO_CONTENT } from "@/config/toolSeoContent";
import { getBlogPostBySlug } from "@/config/blogPosts";

const CATEGORY_GUIDE: Record<
  CategoryId,
  {
    benefits: string[];
    tips: string;
    blogSlug: string;
    defaultSteps: (name: string) => string[];
    defaultLimits: string[];
  }
> = {
  pdf: {
    blogSlug: "how-to-merge-split-rotate-pdf-privately-in-browser",
    benefits: [
      "Runs entirely in your browser tab using pdf-lib — sensitive contracts, mark sheets, and statements never leave your device.",
      "Zero watermarks, zero account prompts, and instant local downloads directly from memory.",
      "Works smoothly across desktop browsers, tablets, and modern Android or iOS phones.",
    ],
    tips: "Always keep a backup copy of your original PDF before reordering, rotating, trimming, or modifying metadata. Editing digitally signed PDFs may invalidate their cryptographic signature, so verify the output file once before emailing or submitting it to an official portal.",
    defaultSteps: (name) => [
      `Select or drag and drop your unencrypted PDF file into the ${name} workspace above.`,
      "Adjust the tool options such as page range, rotation angle, position, opacity, or metadata fields.",
      "Click Process & Download PDF to generate your updated file locally.",
      "Open the downloaded PDF briefly to verify page order, readability, and margins before sharing.",
    ],
    defaultLimits: [
      "Supports standard unencrypted PDF documents.",
      "No server upload size cap — maximum size depends on your device RAM.",
      "Password-protected or corrupted PDFs must be decrypted before editing.",
    ],
  },
  image: {
    blogSlug: "how-to-merge-split-rotate-pdf-privately-in-browser",
    benefits: [
      "Convert JPG, PNG, WebP, GIF, BMP, HEIC, and DNG previews directly in your browser — personal photos never leave your device.",
      "Full control over output format (JPG/PNG/WebP), quality slider, max width resolution, and live before/after file size.",
      "No account, no daily limits, and zero watermarks on downloaded images.",
    ],
    tips: "For the smallest web-friendly files, pick WebP at 75%–85% quality. When converting transparent PNG/WebP icons or logos to JPG, choose a background color (white by default). Note that DNG conversion extracts the embedded JPEG preview inside the file — raw-only DNGs without an embedded preview require desktop RAW software.",
    defaultSteps: (name) => [
      `Drop or select your image file inside the ${name} workspace above.`,
      "Choose your target output format: JPG, PNG, or WebP.",
      "Adjust Quality (%) to balance sharpness and file size, or resize via Max Width.",
      "Preview the output and click Download to save locally.",
    ],
    defaultLimits: [
      "Supports JPG, PNG, WebP, GIF (first frame), BMP, HEIC/HEIF, and DNG files with embedded JPEG previews.",
      "Runs strictly inside browser memory — large images depend on your device RAM.",
      "No photos are ever uploaded to a server.",
    ],
  },
  money: {
    blogSlug: "emi-vs-sip-how-compounding-works-for-you",
    benefits: [
      "Live interactive updates let you test different rates, tenures, or amounts in seconds without reloading.",
      "Automatically formats currency symbols and digit grouping based on your selected country flag in the header (INR, USD, GBP, EUR, AED, BRL, JPY).",
      "Clear visual split between principal/investment and interest/returns makes long-term numbers easy to understand.",
    ],
    tips: "Treat every financial calculator output as a planning estimate rather than a formal bank quote or tax advice. Real-world loans and deposits may involve processing fees, taxes (TDS/GST), compounding conventions, or market volatility — always verify final figures with your bank or financial advisor.",
    defaultSteps: (name) => [
      `Enter or slide your starting amount in the ${name} above (use the top flag menu to change currency).`,
      "Adjust the interest rate, expected return, tax slab, discount, or tip percentage to match your scenario.",
      "Change the tenure, compounding frequency, or number of people to compare outcomes.",
      "Review the breakdown summary to make a more informed budgeting decision.",
    ],
    defaultLimits: [
      "Pure mathematical formulas — excludes processing fees, insurance, or regulatory surcharges.",
      "All calculations execute locally in your browser with zero tracking or stored inputs.",
      "Supports INR, USD, GBP, EUR, AED, BRL, and JPY formatting.",
    ],
  },
  calc: {
    blogSlug: "cgpa-to-percentage-formulas-cbse-vtu-anna-4-scale",
    benefits: [
      "Instant answers with zero sign-up walls, pop-ups, or multi-step form clutter.",
      "Clean, mobile-friendly controls built for quick checks on phones during exams, admissions, or daily work.",
      "One-click copy buttons and clear validation prevent common arithmetic and unit mix-ups.",
    ],
    tips: "For academic records, always confirm the official formula printed on your university transcript or examination circular because multipliers vary across institutions and batch years. For BMI and health figures, treat the result as a general reference range rather than medical advice.",
    defaultSteps: (name) => [
      `Enter your numbers, dates, grades, or unit values into the ${name} above.`,
      "Pick any matching preset, scale, or unit category to tailor the calculation.",
      "Check the highlighted result immediately as you type.",
      "Copy the formatted figure into your form, note, or assignment.",
    ],
    defaultLimits: [
      "Validates impossible inputs (such as out-of-range grades or zero denominators).",
      "Calculations happen strictly inside your browser with zero server storage.",
      "Academic conversions and BMI ranges are general estimates — verify official requirements.",
    ],
  },
  text: {
    blogSlug: "clean-messy-text-lists-duplicates-sort-case",
    benefits: [
      "Clean, reformat, count, or deduplicate messy copy-pasted text immediately without opening Excel or Word.",
      "Everything stays strictly inside your browser — safe for drafts, emails, names, and internal notes.",
      "One-click copy outputs let you move clean text straight into documents, CMS editors, or social posts.",
    ],
    tips: "For messy lists copied from emails or PDFs, clean them in three quick passes: remove duplicate lines first, standardize capitalization second, and sort alphabetically or numerically last. When using stylized Unicode fonts for bios, keep them brief so screen readers remain accessible.",
    defaultSteps: (name) => [
      `Paste or type your plain text into the ${name} input area above.`,
      "Select the transformation option, casing button, filter, or sort order you need.",
      "Verify the live count or formatted preview right inside the box.",
      "Click Copy to move the cleaned text straight to your clipboard.",
    ],
    defaultLimits: [
      "Works with plain text, lists, notes, and UTF-8 characters.",
      "Zero character data is sent to any remote API or server log.",
      "Large pastes of tens of thousands of lines depend on browser tab memory.",
    ],
  },
  util: {
    blogSlug: "qr-codes-for-upi-wifi-and-barcodes-complete-guide",
    benefits: [
      "Uses native browser APIs (Web Crypto, HTML5 Canvas, local timers) so passwords, UUIDs, JSON, and QR data never touch external servers.",
      "Zero tracking redirects on generated QR codes — static codes stay scannable forever with no expiry date.",
      "Fast, distraction-free utility layout built for developers, shop owners, students, and everyday tasks.",
    ],
    tips: "Always test-scan generated QR codes (especially UPI payment codes) and barcodes using a real phone camera before printing posters or menus. For passwords and UUIDs, store generated values safely in a trusted password manager and enable two-factor authentication on important accounts.",
    defaultSteps: (name) => [
      `Enter your input, link, payload, or range inside the ${name} tool above.`,
      "Adjust optional settings such as format, length, colors, center logo, or duplicate rules.",
      "Generate or run the action to view your instant result directly on screen.",
      "Download the PNG file or copy the generated output to your clipboard.",
    ],
    defaultLimits: [
      "All encoding, decoding, formatting, random generation, and drawing execute locally in your browser.",
      "QR and barcode exports produce clean PNG images ready for digital sharing or printing.",
      "Background browser tabs may slightly throttle JavaScript timers; keep the tab visible for strict exam timing.",
    ],
  },
  dev: {
    blogSlug: "qr-codes-for-upi-wifi-and-barcodes-complete-guide",
    benefits: [
      "100% browser-side execution using native Web Crypto, DOMParser, and pure JavaScript — API payloads, JWTs, code snippets, and hashes never leave your device.",
      "Zero paid APIs, zero sign-ups, and instant copy-ready output tailored for modern frontend, backend, DevOps, and AI workflows.",
      "Works smoothly across desktop monitors and mobile devices for quick debugging anywhere.",
    ],
    tips: "Never paste live production private keys or active secret credentials into any third-party browser tool. Treat LLM token counts and pricing figures as approximate estimates and verify official rates on your provider's pricing page. For JWT inspection, remember decoding reads claims without verifying cryptographic signatures.",
    defaultSteps: (name) => [
      `Paste or configure your input payload inside the ${name} workspace above.`,
      "Pick your target language, output format, flags, or mode options.",
      "Inspect the live converted result, diff, match list, or calculated metric immediately.",
      "Click Copy to move clean code or output directly into your editor or terminal.",
    ],
    defaultLimits: [
      "Runs strictly locally in your browser with zero server calls or paid external APIs.",
      "Large payloads depend on your browser tab memory.",
      "Always verify generated security hashes, configs, and schemas before deploying to production.",
    ],
  },
};

export function ToolSeoContent({ tool }: { tool: ToolDefinition }) {
  const custom = TOOL_SEO_CONTENT[tool.id];
  const guide = CATEGORY_GUIDE[tool.category];
  const linkedPost = getBlogPostBySlug(guide.blogSlug);

  const whatItDoes = custom?.whatItDoes || tool.longDesc;
  const steps = custom?.howToUse || guide.defaultSteps(tool.name);
  const limits = custom?.formatsAndLimits || guide.defaultLimits;
  const privacy =
    custom?.privacy ||
    `${tool.name} runs directly inside your web browser using client-side JavaScript. No files, numbers, passwords, or text are uploaded to, logged on, or saved on any server.`;
  const faqs = custom?.faqs || [
    {
      q: `Is ${tool.name} completely free to use?`,
      a: `Yes. ${tool.name} is free with no account registration, no subscription, and no watermark added to your output.`,
    },
    {
      q: "Does this tool upload my data to a server?",
      a: "No. Everything runs locally inside your browser tab, so closing or refreshing the page clears your inputs immediately.",
    },
    {
      q: "Can I use it on a mobile phone?",
      a: "Yes. Every control and result panel is built mobile-first so it works cleanly on Android phones, iPhones, tablets, and desktops.",
    },
    {
      q: "Does it work offline after the page loads?",
      a: "Once loaded in your browser, all calculations and local processing happen directly on your device with no further API requests needed.",
    },
  ];

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-8 space-y-6 no-print">
      {/* Overview + How to Use */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-2.5">
          <h2 className="text-base font-semibold text-[var(--ink)]">About {tool.name}</h2>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">{whatItDoes}</p>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">{guide.tips}</p>
        </section>

        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-3">
          <h2 className="text-base font-semibold text-[var(--ink)]">How to use {tool.name}</h2>
          <ol className="space-y-2 text-sm text-[var(--ink-2)] list-decimal list-inside leading-relaxed">
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>
      </div>

      {/* Key Benefits + Inputs & Privacy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-3">
          <h2 className="text-base font-semibold text-[var(--ink)]">Key benefits</h2>
          <ul className="space-y-2.5 text-sm text-[var(--ink-2)] leading-relaxed">
            {guide.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#607157] dark:text-[#A3B291] shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-3">
          <h2 className="text-base font-semibold text-[var(--ink)] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#607157] dark:text-[#A3B291]" />
            Privacy, inputs &amp; limits
          </h2>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">{privacy}</p>
          <ul className="space-y-1.5 text-xs text-[var(--ink-3)] list-disc list-inside leading-relaxed">
            {limits.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Related Guide Link */}
      {linkedPost && (
        <Link
          href={`/blog/${linkedPost.slug}`}
          className="tool-card p-4 sm:p-5 flex items-center justify-between gap-4 group"
        >
          <div className="flex items-start gap-3 min-w-0">
            <span className="w-9 h-9 mt-0.5 rounded-xl bg-[var(--primary-soft)] text-[var(--primary)] inline-flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-3)]">
                Recommended Guide · {linkedPost.readTime}
              </div>
              <div className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition truncate">
                {linkedPost.title}
              </div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[var(--ink-3)] shrink-0 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}

      {/* FAQs */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[var(--ink)]">Frequently asked questions</h2>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] divide-y divide-[var(--line)] overflow-hidden">
          {faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="list-none flex items-center justify-between gap-4 px-5 py-3.5 cursor-pointer hover:bg-[var(--bg-subtle)] transition">
                <span className="text-sm font-medium text-[var(--ink)]">{faq.q}</span>
                <ChevronDown className="w-4 h-4 text-[var(--ink-3)] shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-4 text-sm text-[var(--ink-2)] leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}
