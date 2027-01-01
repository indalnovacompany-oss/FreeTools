import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, ChevronDown, ShieldCheck } from "lucide-react";
import {
  CATEGORIES,
  TOOLS,
  CategoryId,
  getCategoryById,
  getCategoryHref,
  getToolHref,
} from "@/config/tools";
import { DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { JsonLd } from "@/components/seo/JsonLd";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.id }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const meta = CATEGORIES.find((c) => c.id === category);
  if (!meta) return { title: "Category Not Found" };

  const canonical = absoluteUrl(getCategoryHref(meta.id));
  return {
    title: meta.seoTitle,
    description: meta.metaDescription,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      title: meta.seoTitle,
      description: meta.metaDescription,
      url: canonical,
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.seoTitle,
      description: meta.metaDescription,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

const CATEGORY_SEO_GUIDES: Record<
  CategoryId,
  {
    overview: string;
    faqs: { q: string; a: string }[];
  }
> = {
  pdf: {
    overview:
      "Every PDF utility in this collection runs directly in your web browser with pdf-lib and native browser printing. Merge reports, split chapters, rotate sideways scans, remove extra pages, stamp page numbers or diagonal watermarks, and edit PDF metadata without uploading private files to any server.",
    faqs: [
      { q: "Are PDF files uploaded anywhere?", a: "No. All 9 PDF tools run strictly inside your browser tab so sensitive documents never leave your device." },
      { q: "Do these tools add watermarks or require login?", a: "No. Downloads are completely watermark-free and require zero registration." },
      { q: "What size PDF can I edit?", a: "There is no server upload limit; maximum file size depends only on your device's available memory." },
    ],
  },
  image: {
    overview:
      "Convert DNG previews, iPhone HEIC/HEIF photos, PNG, JPG, WebP, and GIF images directly inside your browser with live resolution resizing, quality sliders, transparency background fill, and instant file-size comparisons.",
    faqs: [
      { q: "Do my photos ever get uploaded to a server?", a: "No. All image decoding, resizing, and compression run locally inside your browser tab." },
      { q: "How does DNG to JPG work for free in the browser?", a: "It extracts the largest embedded JPEG preview from your DNG file (iPhone ProRAW, Android RAW, Lightroom) and lets you export it as JPG, PNG, or WebP." },
      { q: "Can I control output resolution and file size?", a: "Yes — adjust the Quality slider (10–100%) and Max Width preset while watching the live output file size." },
    ],
  },
  money: {
    overview:
      "Plan loans, investments, taxes, discounts, seller fees, and currency conversions in seconds. All financial calculators automatically format amounts using your selected currency from the top flag menu (INR, USD, GBP, EUR, AED, BRL, JPY) with interactive sliders and transparent principal-versus-interest splits.",
    faqs: [
      { q: "Are calculator results official bank quotes?", a: "No. They are planning estimates using standard formulas; always verify final rates, fees, and taxes with your bank or official portal." },
      { q: "Does the currency converter use live rates?", a: "Yes — it fetches free ECB reference rates when online and gracefully falls back to offline reference rates if unreachable." },
      { q: "Can I use the Amazon Seller Fee Calculator for India?", a: "Yes. It estimates Easy Ship, FBA, and Self-Ship weight slabs, referral fees, closing fees, GST on fees, and net profit." },
    ],
  },
  calc: {
    overview:
      "Fast, uncluttered calculators built for school, university, and everyday life. Convert CGPA and SGPA, check exam marks percentage, track 75% college attendance, measure exact age and date differences, estimate BMI, solve percentages and averages, and convert length, weight, temperature, area, and data sizes.",
    faqs: [
      { q: "Which CGPA formulas are supported?", a: "You can switch between CBSE (×9.5), VTU, Anna University, 4.0, and 5.0 scales directly inside the CGPA to % tool." },
      { q: "Can I use the attendance calculator for a target other than 75%?", a: "Yes. Change the target percentage input to 65%, 75%, 80%, or any threshold your institution requires." },
      { q: "Do these calculators work on mobile phones?", a: "Yes. Every tool uses responsive, touch-friendly inputs designed for quick phone checks." },
    ],
  },
  text: {
    overview:
      "Clean, analyze, transform, and style plain text instantly without opening heavy desktop editors. Count words and reading time, switch casing, strip duplicate lines, sort lists alphabetically or numerically, run bulk find-and-replace, generate Lorem Ipsum drafts, and copy Unicode bio fonts in one click.",
    faqs: [
      { q: "Is pasted text sent to any server or AI API?", a: "Never. Every text operation runs locally inside your browser using plain JavaScript." },
      { q: "How should I clean a messy list quickly?", a: "Run Remove Duplicates first, standardize casing with Case Converter, and finish with Sort Lines." },
      { q: "Do Unicode fancy fonts work on Instagram and WhatsApp?", a: "Yes, standard Unicode characters copy and paste directly into most bios and messaging apps." },
    ],
  },
  util: {
    overview:
      "Practical everyday and developer utilities running 100% client-side: static PNG QR codes with custom logos, Code-128/CODE39/EAN-13 barcodes, cryptographically random passwords and UUID v4 strings, JSON formatter and validator, UTF-8 Base64 and URL encoders, stopwatch with laps, Pomodoro countdown timer, and random number picker.",
    faqs: [
      { q: "Do generated QR codes expire?", a: "No. Every QR code encodes your target URL, UPI ID, or Wi-Fi config directly with zero tracking redirects or expiry." },
      { q: "Are generated passwords safe?", a: "Yes. They use your browser's native Web Crypto API (crypto.getRandomValues) and never leave your device." },
      { q: "Can developers validate large JSON payloads safely?", a: "Yes. JSON formatting, minifying, and syntax checks execute locally with zero remote API calls." },
    ],
  },
  dev: {
    overview:
      "26 free, client-side developer, DevOps, security, and AI workflow utilities: LLM token & cost estimator, cURL to code converter, JSON to TypeScript/Zod/Go/Pydantic, Tailwind ↔ CSS, JSON Diff, JWT Decoder, XML/YAML/CSV converters, CSS Flexbox/Grid/Shadow/Gradient builders, SVG to JSX, WCAG Color Contrast, Meta/OG tags, Cron explainer, SQL formatter, Regex tester, Chmod calculator, Dockerfile/.gitignore templates, Unix timestamp, MD5/SHA hashes, Bcrypt, ULID/NanoID/API keys, and SSL PEM inspector.",
    faqs: [
      { q: "Do any of these developer tools send code or tokens to a server?", a: "No. Every parser, converter, hash, bcrypt check, and generator executes strictly inside your browser with zero backend uploads." },
      { q: "Are there any paid APIs or usage limits?", a: "No. All 26 tools are completely free with no API key, no login, and no rate limits." },
      { q: "Does the JWT Decoder verify signatures?", a: "No — it decodes header, payload claims, and expiration timestamps for inspection only; never paste live private keys into any web tool." },
    ],
  },
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const meta = CATEGORIES.find((c) => c.id === category);
  if (!meta) notFound();

  const cat = getCategoryById(meta.id as CategoryId);
  const catTools = TOOLS.filter((t) => t.category === cat.id);
  const catGuide = CATEGORY_SEO_GUIDES[cat.id];
  const canonical = absoluteUrl(getCategoryHref(cat.id));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: cat.name, item: canonical },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: cat.seoTitle,
    description: cat.metaDescription,
    url: canonical,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: catTools.length,
      itemListElement: catTools.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.name,
        url: absoluteUrl(getToolHref(tool)),
      })),
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8 space-y-8">
      <JsonLd data={[breadcrumbJsonLd, collectionJsonLd]} />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--ink-3)] min-w-0">
        <Link href="/" className="inline-flex items-center gap-1 hover:text-[var(--primary)] transition whitespace-nowrap shrink-0">
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
        <span className="text-[var(--ink)] font-medium truncate">{cat.name}</span>
      </nav>

      <header className="flex items-start gap-3.5 sm:gap-4">
        <span
          className={`w-11 h-11 sm:w-12 sm:h-12 mt-0.5 rounded-2xl inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
        >
          <ToolIcon name={cat.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-[var(--ink)]">{cat.name}</h1>
          <p className="text-sm text-[var(--ink-2)] mt-1 leading-relaxed">{cat.metaDescription}</p>
        </div>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        {catTools.map((tool) => (
          <Link key={tool.id} href={getToolHref(tool)} className="tool-card p-4 sm:p-5 flex flex-col gap-3 group">
            <span
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl inline-flex items-center justify-center border transition group-hover:scale-105 ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
            >
              <ToolIcon name={tool.icon} className="w-[18px] h-[18px]" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition">
                {tool.name}
              </h2>
              <p className="hidden sm:block text-xs text-[var(--ink-3)] mt-1">{tool.shortDesc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Server-rendered Category Guide & FAQs */}
      <section className="pt-4 space-y-6">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--primary)]">
            <ShieldCheck className="w-4 h-4" />
            <span>{catTools.length} free browser tools · No login</span>
          </div>
          <h2 className="text-base sm:text-lg font-semibold text-[var(--ink)]">
            About {cat.name}
          </h2>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed max-w-3xl">
            {catGuide.overview}
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-base font-semibold text-[var(--ink)]">
            Frequently asked questions
          </h2>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] divide-y divide-[var(--line)] overflow-hidden">
            {catGuide.faqs.map((faq) => (
              <details key={faq.q} className="group">
                <summary className="list-none flex items-center justify-between gap-4 px-5 py-3.5 cursor-pointer hover:bg-[var(--bg-subtle)] transition">
                  <span className="text-sm font-medium text-[var(--ink)]">{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-[var(--ink-3)] shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-5 pb-4 text-sm text-[var(--ink-2)] leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
