import type { Metadata } from "next";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { ContactForm } from "@/components/pages/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";

const TITLE = "Contact Us";
const DESC = `Get in touch with ${SITE_CONFIG.name} for bug reports, tool suggestions, privacy questions, or general feedback.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: absoluteUrl("/contact") },
  openGraph: { title: `${TITLE} | ${SITE_CONFIG.name}`, description: DESC, url: absoluteUrl("/contact"), images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [DEFAULT_OG_IMAGE.url] },
};

export default function ContactPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Contact Us", item: absoluteUrl("/contact") },
    ],
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10 space-y-8">
      <JsonLd data={breadcrumb} />

      <header className="space-y-2 max-w-2xl">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--primary)]">Contact</div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">Contact Us</h1>
        <p className="text-sm sm:text-base text-[var(--ink-2)] leading-relaxed">
          Spotted a bug, have an idea for a new browser tool, or have a privacy or legal question? Send us a message below.
        </p>
      </header>

      <ContactForm />
    </div>
  );
}
