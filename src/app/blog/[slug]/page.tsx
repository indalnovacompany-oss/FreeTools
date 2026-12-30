import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, ArrowRight } from "lucide-react";
import { BLOG_POSTS, getBlogPostBySlug, getRelatedBlogPosts } from "@/config/blogPosts";
import { getToolById, getToolHref, getCategoryById } from "@/config/tools";
import { SITE_CONFIG, DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { JsonLd } from "@/components/seo/JsonLd";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  const canonical = absoluteUrl(`/blog/${post.slug}`);
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical },
    openGraph: {
      title: `${post.title} | ${SITE_CONFIG.name}`,
      description: post.description,
      url: canonical,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedTools = post.relatedToolIds
    .map((id) => getToolById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const relatedPosts = getRelatedBlogPosts(post.slug, 3);
  const canonical = absoluteUrl(`/blog/${post.slug}`);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
      { "@type": "ListItem", position: 3, name: post.title, item: canonical },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: canonical,
    author: { "@type": "Organization", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
  };

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-12 space-y-8">
      <JsonLd data={[breadcrumb, articleJsonLd]} />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--ink-3)]">
        <Link href="/blog" className="inline-flex items-center gap-1 hover:text-[var(--primary)] transition">
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          Blog
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
        <span className="truncate">{post.category}</span>
      </nav>

      <header className="space-y-3 border-b border-[var(--line)] pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--ink-3)]">
          <span className="px-2.5 py-0.5 rounded-full bg-[var(--primary-soft)] text-[var(--primary)] font-semibold">
            {post.category}
          </span>
          <span>{post.readTime}</span>
          <span>·</span>
          <span>Published {post.publishedAt}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] leading-tight">
          {post.title}
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-2)] leading-relaxed">{post.description}</p>
      </header>

      <div className="space-y-7 text-[15px] text-[var(--ink-2)] leading-relaxed">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight text-[var(--ink)]">{section.heading}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {section.bullets && (
              <ul className="space-y-2 list-disc list-inside rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-4 sm:p-5 text-sm">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Try the tools mentioned in this guide */}
      {relatedTools.length > 0 && (
        <section className="space-y-3 pt-4 border-t border-[var(--line)]">
          <h2 className="text-base font-semibold text-[var(--ink)]">Tools mentioned in this guide</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedTools.map((tool) => {
              const cat = getCategoryById(tool.category);
              return (
                <Link key={tool.id} href={getToolHref(tool)} className="tool-card p-4 flex items-center gap-3 group">
                  <span
                    className={`w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
                  >
                    <ToolIcon name={tool.icon} className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition truncate">
                      {tool.name}
                    </div>
                    <div className="text-xs text-[var(--ink-3)] truncate">{tool.shortDesc}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* More Guides */}
      <section className="space-y-3 pt-4 border-t border-[var(--line)]">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[var(--ink)]">More guides</h2>
          <Link href="/blog" className="text-xs font-medium text-[var(--primary)] hover:underline">
            All articles
          </Link>
        </div>
        <div className="space-y-2.5">
          {relatedPosts.map((rp) => (
            <Link
              key={rp.slug}
              href={`/blog/${rp.slug}`}
              className="tool-card p-4 flex items-center justify-between gap-3 group"
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition truncate">
                  {rp.title}
                </div>
                <div className="text-xs text-[var(--ink-3)] mt-0.5">
                  {rp.category} · {rp.readTime}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--ink-3)] shrink-0" />
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
