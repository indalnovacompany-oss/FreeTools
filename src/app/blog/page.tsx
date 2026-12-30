import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/config/blogPosts";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { JsonLd } from "@/components/seo/JsonLd";

const TITLE = "Guides & Blog";
const DESC = `Practical tutorials on private browser PDF editing, EMI & SIP math, GST invoicing, CGPA formulas, text cleanup, QR codes, and developer tools from ${SITE_CONFIG.name}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: absoluteUrl("/blog") },
  openGraph: {
    title: `${TITLE} | ${SITE_CONFIG.name}`,
    description: DESC,
    url: absoluteUrl("/blog"),
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function BlogIndexPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
    ],
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10 space-y-8">
      <JsonLd data={breadcrumb} />

      <header className="space-y-2 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--primary)]">
          <BookOpen className="w-3.5 h-3.5" />
          Guides &amp; Blog
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
          Helpful guides for everyday tools
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-2)] leading-relaxed">
          Clear, practical articles on PDF workflows, loan and GST math, college formulas, text cleanup, and safe browser utilities.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="tool-card p-5 sm:p-6 flex flex-col justify-between gap-4 group"
          >
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--ink-3)]">
                <span className="px-2 py-0.5 rounded-full bg-[var(--primary-soft)] text-[var(--primary)] font-semibold">
                  {post.category}
                </span>
                <span>{post.readTime}</span>
                <span>·</span>
                <span>{post.publishedAt}</span>
              </div>
              <h2 className="text-lg font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--primary)] transition leading-snug">
                {post.title}
              </h2>
              <p className="text-sm text-[var(--ink-2)] leading-relaxed">{post.description}</p>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)]">
              Read article
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
