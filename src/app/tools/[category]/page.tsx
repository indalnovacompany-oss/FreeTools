import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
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

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const meta = CATEGORIES.find((c) => c.id === category);
  if (!meta) notFound();

  const cat = getCategoryById(meta.id as CategoryId);
  const catTools = TOOLS.filter((t) => t.category === cat.id);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: cat.name, item: absoluteUrl(getCategoryHref(cat.id)) },
    ],
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8 space-y-8">
      <JsonLd data={breadcrumbJsonLd} />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--ink-3)]">
        <Link href="/" className="inline-flex items-center gap-1 hover:text-[var(--primary)] transition">
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
        <span className="text-[var(--ink)] font-medium">{cat.name}</span>
      </nav>

      <header className="flex items-center gap-4">
        <span
          className={`w-12 h-12 rounded-2xl inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
        >
          <ToolIcon name={cat.icon} className="w-6 h-6" />
        </span>
        <div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">{cat.name}</h1>
          <p className="text-sm text-[var(--ink-2)] mt-1">{cat.metaDescription}</p>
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
    </div>
  );
}
