import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { JsonLd } from "@/components/seo/JsonLd";

const TITLE = "Disclaimer";
const DESC = `Important limitations and usage disclaimers for calculators, academic converters, PDF tools, and guides on ${SITE_CONFIG.name}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: absoluteUrl("/disclaimer") },
  openGraph: { title: `${TITLE} | ${SITE_CONFIG.name}`, description: DESC, url: absoluteUrl("/disclaimer"), images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [DEFAULT_OG_IMAGE.url] },
};

export default function DisclaimerPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Disclaimer", item: absoluteUrl("/disclaimer") },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10 space-y-6">
      <JsonLd data={breadcrumb} />

      <header className="space-y-2 border-b border-[var(--line)] pb-6">
        <div className="font-mono text-xs text-[var(--ink-3)]">Last updated: December 30, 2026</div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">Disclaimer</h1>
        <p className="text-sm text-[var(--ink-2)] leading-relaxed">
          All tools, calculators, and articles on <strong>{SITE_CONFIG.name}</strong> are provided for general informational and productivity purposes only.
        </p>
      </header>

      <div className="space-y-6 text-sm text-[var(--ink-2)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">Financial &amp; Tax Calculators</h2>
          <p>
            Results from our EMI, SIP, FD, RD, PPF, Simple Interest, Compound Interest, GST, Discount, and Tip calculators are <strong>mathematical estimates only</strong>. They do not constitute financial, investment, lending, or tax advice. Actual bank figures may vary due to processing fees, compounding rules, tax deductions (TDS), market volatility, or regulatory updates. Always confirm final figures with a qualified advisor or your financial institution.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">Academic &amp; Health Calculators</h2>
          <p>
            CGPA-to-percentage and SGPA conversion formulas differ across universities, boards, and admission years. Verify your exact conversion formula on your official transcript before submitting job or admission applications. Similarly, our BMI Calculator offers a standard reference range only and is <strong>not medical advice</strong>.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">File Safety &amp; Document Tools</h2>
          <p>
            Our PDF tools process documents locally inside your browser without uploading them to a server. However, we cannot guarantee compatibility with every encrypted, digitally signed, or malformed PDF file. Editing or splitting a digitally signed PDF may invalidate its cryptographic signature. Always inspect downloaded outputs and keep your original files backed up safely.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">QR Codes, Barcodes &amp; Passwords</h2>
          <p>
            Always test-scan generated QR codes (especially UPI payment codes) and barcodes before printing or sharing them publicly. Generated passwords use your browser&apos;s cryptographic random API, but you remain responsible for storing them safely and following good security hygiene (such as enabling two-factor authentication).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">No Warranties</h2>
          <p>
            {SITE_CONFIG.name} makes no warranty regarding the absolute accuracy, completeness, or suitability of any output for a specific purpose. If you spot a calculation bug or outdated guide, please report it through our{" "}
            <Link href="/contact" className="text-[var(--primary)] underline">Contact page</Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
