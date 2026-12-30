import Link from "next/link";
import { ChevronDown, ShieldCheck, ArrowRight, Globe } from "lucide-react";
import type { CountryMeta, CountryToolItem } from "@/config/countryTools";
import { COUNTRY_TOOL_SEO_CONTENT } from "@/config/countryToolSeoContent";

export function CountryToolSeoContent({
  tool,
  country,
}: {
  tool: CountryToolItem;
  country: CountryMeta;
}) {
  const entry = COUNTRY_TOOL_SEO_CONTENT[tool.id];
  if (!entry) return null;

  return (
    <article className="space-y-6 pt-2 no-print">
      {/* Overview + How to Use */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-2.5">
          <h2 className="text-base font-semibold text-[var(--ink)]">
            About {tool.name}
          </h2>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">{entry.overview}</p>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">{entry.tips}</p>
        </section>

        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-3">
          <h2 className="text-base font-semibold text-[var(--ink)]">
            How to use {tool.name}
          </h2>
          <ol className="space-y-2 text-sm text-[var(--ink-2)] list-decimal list-inside leading-relaxed">
            {entry.howToUse.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <div className="pt-3 border-t border-[var(--line)] flex items-start gap-2 text-xs text-[var(--ink-3)] leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[#607157] dark:text-[#A3B291] shrink-0 mt-0.5" />
            <span>
              Runs locally inside your browser with no account required and zero data uploaded to any server.
            </span>
          </div>
        </section>
      </div>

      {/* Helpful Internal Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link
          href={`/country/${country.slug}`}
          className="tool-card p-4 flex items-center justify-between gap-3 group"
        >
          <div className="flex items-start gap-3 min-w-0">
            <span className="w-9 h-9 mt-0.5 rounded-xl bg-[var(--primary-soft)] text-[var(--primary)] inline-flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition truncate">
                All {country.name} student tools
              </div>
              <div className="text-xs text-[var(--ink-3)] truncate">{country.tagline}</div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[var(--ink-3)] shrink-0 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <Link
          href="/tools/calc"
          className="tool-card p-4 flex items-center justify-between gap-3 group"
        >
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--primary)] transition truncate">
              Global student &amp; daily calculators
            </div>
            <div className="text-xs text-[var(--ink-3)] truncate">
              CGPA, SGPA, attendance, percentage &amp; unit converters
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[var(--ink-3)] shrink-0 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Tool-specific FAQs */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[var(--ink)]">
          Frequently asked questions
        </h2>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] divide-y divide-[var(--line)] overflow-hidden">
          {entry.faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="list-none flex items-center justify-between gap-4 px-5 py-3.5 cursor-pointer hover:bg-[var(--bg-subtle)] transition">
                <span className="text-sm font-medium text-[var(--ink)]">{faq.q}</span>
                <ChevronDown className="w-4 h-4 text-[var(--ink-3)] shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-4 text-sm text-[var(--ink-2)] leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}
