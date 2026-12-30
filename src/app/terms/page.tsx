import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { JsonLd } from "@/components/seo/JsonLd";

const TITLE = "Terms & Conditions";
const DESC = `Terms and conditions governing the use of ${SITE_CONFIG.name} and its free browser-based PDF, calculator, text, and developer utilities.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: absoluteUrl("/terms") },
  openGraph: { title: `${TITLE} | ${SITE_CONFIG.name}`, description: DESC, url: absoluteUrl("/terms"), images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [DEFAULT_OG_IMAGE.url] },
};

export default function TermsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Terms & Conditions", item: absoluteUrl("/terms") },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10 space-y-6">
      <JsonLd data={breadcrumb} />

      <header className="space-y-2 border-b border-[var(--line)] pb-6">
        <div className="font-mono text-xs text-[var(--ink-3)]">Last updated: December 30, 2026</div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">Terms &amp; Conditions</h1>
        <p className="text-sm text-[var(--ink-2)] leading-relaxed">
          By accessing or using <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}), you agree to follow these simple terms of use.
        </p>
      </header>

      <div className="space-y-6 text-sm text-[var(--ink-2)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">1. Acceptable Use</h2>
          <p>
            You may use our tools freely for personal, educational, and commercial work, provided you comply with applicable laws. You agree not to:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Attempt to disrupt, scrape abusively, or reverse-engineer our hosting infrastructure.</li>
            <li>Use the tools to create fraudulent, defamatory, or unlawful documents or barcodes/QR codes.</li>
            <li>Bypass any legal copyright or ownership rights on PDFs or text you modify.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">2. Client-Side Processing &amp; Backups</h2>
          <p>
            All tools currently operate locally inside your browser. While we test every tool carefully, browser memory limits, corrupted input files, or unsupported PDF encodings can occasionally cause unexpected output. Always keep a backup copy of important original files before modifying them.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">3. Intellectual Property</h2>
          <p>
            You retain 100% ownership of all files, text, and outputs you create with our tools. The {SITE_CONFIG.name} website design, logo, source code, and original blog articles are owned by {SITE_CONFIG.name} and may not be copied or republished wholesale without permission.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">4. Availability &amp; Updates</h2>
          <p>
            We strive to keep {SITE_CONFIG.name} fast and available 24/7, but we provide the service &ldquo;as is&rdquo; without guaranteeing uninterrupted uptime. We may add, modify, or retire tools and update these terms at any time.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">5. Third-Party Advertising &amp; Links</h2>
          <p>
            This site may display third-party ads (such as Google AdSense) and link to external resources. We do not control or endorse third-party websites, and your interaction with them is governed by their own terms and privacy policies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">6. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, {SITE_CONFIG.name} and its operators shall not be liable for any direct, indirect, or consequential loss arising from the use of calculator estimates, generated QR codes/barcodes, or processed documents. Please also review our{" "}
            <Link href="/disclaimer" className="text-[var(--primary)] underline">Disclaimer</Link>.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">7. Contact</h2>
          <p>
            Questions about these terms? Please reach out via our{" "}
            <Link href="/contact" className="text-[var(--primary)] underline">Contact page</Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
