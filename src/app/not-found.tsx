import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, getLiveToolsByCategory } from "@/config/tools";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested tool or page could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const activeCategories = CATEGORIES.filter((c) => getLiveToolsByCategory(c.id).length > 0);

  return (
    <div className="max-w-lg mx-auto px-6 py-24 text-center space-y-5">
      <div className="font-mono text-xs uppercase tracking-widest text-[var(--ink-3)]">404</div>
      <h1 className="text-3xl font-bold tracking-tight text-[var(--ink)]">Page not found</h1>
      <p className="text-sm text-[var(--ink-2)]">
        This link may have moved or been removed. Browse our working tools below.
      </p>
      <div className="flex flex-wrap justify-center gap-2 pt-1">
        {activeCategories.map((cat) => (
          <Link
            key={cat.id}
            href={`/tools/${cat.id}`}
            className="px-3.5 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-xs font-medium text-[var(--ink-2)] hover:border-[var(--primary)] transition"
          >
            {cat.name}
          </Link>
        ))}
      </div>
      <div className="pt-2">
        <Link href="/" className="btn-primary inline-flex px-5 py-2.5 rounded-xl text-sm font-semibold">
          Back to homepage
        </Link>
      </div>
    </div>
  );
}
