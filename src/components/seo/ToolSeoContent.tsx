import { ChevronDown, ShieldCheck, CheckCircle2 } from "lucide-react";
import { ToolDefinition } from "@/config/tools";
import { TOOL_SEO_CONTENT } from "@/config/toolSeoContent";

export function ToolSeoContent({ tool }: { tool: ToolDefinition }) {
  const custom = TOOL_SEO_CONTENT[tool.id];

  const whatItDoes = custom?.whatItDoes || tool.longDesc;
  const privacy =
    custom?.privacy ||
    `${tool.name} runs directly inside your browser using JavaScript. No files, numbers, or text are uploaded to a server.`;
  const formatsAndLimits = custom?.formatsAndLimits || [
    "Runs directly in modern desktop and mobile browsers.",
    "Free to use with no account, no watermark, and no daily limit.",
    "Processing speed depends on your device memory and browser.",
  ];
  const faqs = custom?.faqs || [
    { q: `Is ${tool.name} free to use?`, a: "Yes. No sign-up, subscription, or watermark is added." },
    { q: "Does it upload my data?", a: "No. Processing runs locally inside your browser tab." },
    { q: "Does it work on mobile phones?", a: "Yes. It is designed to work cleanly on phones, tablets, and desktops." },
    { q: "Can I use it offline after loading?", a: "Yes. Once the page loads in your browser, calculations and processing run locally." },
  ];

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-6 no-print">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-2">
          <h2 className="text-base font-semibold text-[var(--ink)]">About {tool.name}</h2>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">{whatItDoes}</p>
        </section>

        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-2">
          <h2 className="text-base font-semibold text-[var(--ink)] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#607157] dark:text-[#A3B291]" />
            Privacy
          </h2>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">{privacy}</p>
        </section>
      </div>

      {custom?.howToUse && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-2.5">
            <h2 className="text-base font-semibold text-[var(--ink)]">How to use it</h2>
            <ol className="space-y-1.5 text-sm text-[var(--ink-2)] list-decimal list-inside leading-relaxed">
              {custom.howToUse.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-2.5">
            <h2 className="text-base font-semibold text-[var(--ink)]">Inputs &amp; limits</h2>
            <ul className="space-y-2 text-sm text-[var(--ink-2)] leading-relaxed">
              {formatsAndLimits.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#607157] dark:text-[#A3B291] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[var(--ink)]">Questions</h2>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] divide-y divide-[var(--line)] overflow-hidden">
          {faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="list-none flex items-center justify-between gap-4 px-5 py-3.5 cursor-pointer hover:bg-[var(--bg-subtle)] transition">
                <span className="text-sm font-medium text-[var(--ink)]">{faq.q}</span>
                <ChevronDown className="w-4 h-4 text-[var(--ink-3)] shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-4 text-sm text-[var(--ink-2)] leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}
