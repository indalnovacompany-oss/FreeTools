import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, TOOLS, getToolHref, getCategoryHref } from "@/config/tools";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { JsonLd } from "@/components/seo/JsonLd";

const HI_TITLE = `${SITE_CONFIG.name} हिन्दी — रोज़ के काम के 92 फ्री टूल्स`;
const HI_DESC =
  "बिना लॉगिन सीधे ब्राउज़र में चलने वाले फ्री PDF, EMI/SIP, छात्र कैलकुलेटर, टेक्स्ट, QR, बारकोड और डेवलपर टूल्स।";

export const metadata: Metadata = {
  title: HI_TITLE,
  description: HI_DESC,
  alternates: {
    canonical: absoluteUrl("/hi"),
    languages: {
      en: absoluteUrl("/"),
      hi: absoluteUrl("/hi"),
      "x-default": absoluteUrl("/"),
    },
  },
  openGraph: {
    title: HI_TITLE,
    description: HI_DESC,
    url: absoluteUrl("/hi"),
    type: "website",
    locale: "hi_IN",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HI_TITLE,
    description: HI_DESC,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const HI_CAT_NAMES: Record<string, string> = {
  pdf: "PDF टूल्स",
  money: "मनी कैलकुलेटर",
  calc: "छात्र और डेली कैलकुलेटर",
  text: "टेक्स्ट टूल्स",
  util: "यूटिलिटी और डेव टूल्स",
};

const HI_FEATURED: Record<string, { name: string; desc: string }> = {
  "merge-pdf": { name: "PDF जोड़ें (Merge)", desc: "कई PDF को एक फ़ाइल में मिलाएँ" },
  "split-pdf": { name: "PDF अलग करें (Split)", desc: "चुने हुए पेज निकालें" },
  "emi-calculator": { name: "EMI कैलकुलेटर", desc: "मासिक लोन किश्त और ब्याज" },
  "sip-calculator": { name: "SIP कैलकुलेटर", desc: "म्यूचुअल फंड रिटर्न अनुमान" },
  "gst-calculator": { name: "GST कैलकुलेटर", desc: "GST जोड़ें या हटाएँ" },
  "cgpa-calculator": { name: "CGPA से %", desc: "CBSE, VTU, Anna और 4.0 स्केल" },
  "word-counter": { name: "शब्द और अक्षर गिनती", desc: "वर्ड, कैरेक्टर और पढ़ने का समय" },
  "qr-generator": { name: "QR कोड जनरेटर", desc: "URL, UPI और Wi-Fi के लिए लोगो वाला QR" },
};

export default function HindiHomePage() {
  const featured = TOOLS.filter((t) => Boolean(HI_FEATURED[t.id]));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "हिन्दी", item: absoluteUrl("/hi") },
    ],
  };

  return (
    <div lang="hi" className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14 pb-8 space-y-10">
      <JsonLd data={breadcrumbJsonLd} />

      <section className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-[var(--ink)]">
          रोज़ के काम के 45 फ्री टूल्स
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-2)]">{HI_DESC}</p>
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--primary)] hover:underline">
          English version देखें <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[var(--ink)]">लोकप्रिय टूल्स</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {featured.map((tool) => {
            const cat = CATEGORIES.find((c) => c.id === tool.category)!;
            const hi = HI_FEATURED[tool.id];
            return (
              <Link key={tool.id} href={getToolHref(tool)} className="tool-card p-4 flex flex-col gap-3 group">
                <span className={`w-9 h-9 rounded-xl inline-flex items-center justify-center border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}>
                  <ToolIcon name={tool.icon} className="w-[18px] h-[18px]" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--ink)]">{hi.name}</h3>
                  <p className="text-xs text-[var(--ink-3)] mt-1">{hi.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[var(--ink)]">सभी श्रेणियाँ</h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={getCategoryHref(cat.id)}
              className="px-4 py-2 rounded-full border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-medium text-[var(--ink-2)] hover:border-[var(--primary)] transition"
            >
              {HI_CAT_NAMES[cat.id] || cat.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
