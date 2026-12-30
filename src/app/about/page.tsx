import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Zap, Heart, Globe } from "lucide-react";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { CATEGORIES, getCategoryHref, TOOLS } from "@/config/tools";
import { COUNTRY_TOOLS } from "@/config/countryTools";
import { JsonLd } from "@/components/seo/JsonLd";

const TOTAL_TOOLS = TOOLS.length + COUNTRY_TOOLS.length;
const TITLE = "About Us";
const DESC = `Learn why ${SITE_CONFIG.name} was built, how our ${TOTAL_TOOLS} free browser tools protect your privacy, and our mission to keep everyday utilities simple.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: absoluteUrl("/about") },
  openGraph: { title: `${TITLE} | ${SITE_CONFIG.name}`, description: DESC, url: absoluteUrl("/about"), images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [DEFAULT_OG_IMAGE.url] },
};

export default function AboutPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "About Us", item: absoluteUrl("/about") },
    ],
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10 space-y-10">
      <JsonLd data={breadcrumb} />

      <header className="space-y-3 max-w-2xl">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--primary)]">About Us</div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
          Simple, private tools built for everyday work
        </h1>
        <p className="text-base text-[var(--ink-2)] leading-relaxed">
          {SITE_CONFIG.name} is an independent web utility platform created to give students, office professionals, freelancers, and developers fast, uncluttered tools without forced sign-ups or hidden watermarks.
        </p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          {
            icon: ShieldCheck,
            title: "Privacy by design",
            text: "Every single tool on this site runs directly in your browser. Your PDFs, financial inputs, text lists, and generated passwords never leave your device.",
          },
          {
            icon: Zap,
            title: "Fast on every phone",
            text: "Pages are statically pre-built and heavy libraries load only on the exact tool you open, keeping loading smooth on 4G and budget Android phones.",
          },
          {
            icon: Heart,
            title: "No login walls or watermarks",
            text: "You shouldn't have to create an account just to merge two PDFs, calculate an EMI, or generate a QR code for a poster.",
          },
          {
            icon: Globe,
            title: "Built for global users",
            text: "Quickly switch country currency formats (INR, USD, GBP, EUR, AED, BRL, JPY) and interface languages right from the top bar.",
          },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-2">
            <span className="w-9 h-9 rounded-xl bg-[var(--primary-soft)] text-[var(--primary)] inline-flex items-center justify-center">
              <Icon className="w-4 h-4" />
            </span>
            <h2 className="text-base font-semibold text-[var(--ink)]">{title}</h2>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed">{text}</p>
          </div>
        ))}
      </section>

      <section className="space-y-4 text-sm text-[var(--ink-2)] leading-relaxed max-w-3xl">
        <h2 className="text-xl font-bold text-[var(--ink)]">Our story &amp; mission</h2>
        <p>
          Most everyday online utility tasks — splitting a PDF, checking a loan EMI, converting CGPA to a percentage, formatting JSON, or generating a clean UPI QR code — should take seconds. Instead, too many websites bury basic tools under pop-ups, mandatory registrations, confusing pricing tiers, and unnecessary file uploads.
        </p>
        <p>
          We built <strong>{SITE_CONFIG.name}</strong> to solve that problem with one calm, consistent workspace. Our platform focuses exclusively on practical, reliable utilities that execute directly inside modern browsers using open web standards.
        </p>
        <p>
          We also maintain our <Link href="/blog" className="text-[var(--primary)] underline">Guides &amp; Blog</Link> section with plain-English tutorials on PDF workflows, personal finance math, student formulas, text cleanup, and developer best practices.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[var(--ink)]">Explore our {TOTAL_TOOLS} browser tools</h2>
        <p className="text-sm text-[var(--ink-2)]">
          Includes {TOOLS.length} core utilities across 5 categories plus {COUNTRY_TOOLS.length} country-specific tools across{" "}
          <Link href="/country" className="text-[var(--primary)] underline">9 countries</Link>.
        </p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={getCategoryHref(cat.id)}
              className="px-4 py-2 rounded-full border border-[var(--line)] bg-[var(--surface)] text-xs sm:text-sm font-medium text-[var(--ink-2)] hover:border-[var(--primary)] transition"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--ink)]">Have a tool suggestion or found a bug?</h2>
          <p className="text-sm text-[var(--ink-2)] mt-0.5">We actively improve {SITE_CONFIG.name} based on user feedback.</p>
        </div>
        <Link href="/contact" className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shrink-0 text-center">
          Contact Us
        </Link>
      </section>
    </article>
  );
}
