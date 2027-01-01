"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ChevronRight, ShieldCheck, ArrowLeft } from "lucide-react";
import {
  ToolDefinition,
  getCategoryById,
  getCategoryHref,
  getRelatedTools,
  getToolHref,
} from "@/config/tools";
import { useApp } from "@/components/providers/AppProvider";
import { getLocalizedToolName } from "@/config/toolTranslations";
import { ToolIcon } from "@/components/ui/ToolIcon";

const Skeleton = () => (
  <div className="min-h-[200px] rounded-xl bg-[var(--bg-subtle)] animate-pulse" aria-hidden="true" />
);

/* Each heavy library (pdf-lib, qrcode, jsbarcode) only downloads on the exact tool route that needs it */
const PdfSuite = dynamic(() => import("./widgets/PdfSuite").then((m) => m.PdfSuite), { loading: Skeleton });
const MoneySuite = dynamic(() => import("./widgets/MoneySuite").then((m) => m.MoneySuite), { loading: Skeleton });
const CalcSuite = dynamic(() => import("./widgets/CalcSuite").then((m) => m.CalcSuite), { loading: Skeleton });
const TextSuite = dynamic(() => import("./widgets/TextSuite").then((m) => m.TextSuite), { loading: Skeleton });
const UtilSuite = dynamic(() => import("./widgets/UtilSuite").then((m) => m.UtilSuite), { loading: Skeleton });
const QrWidget = dynamic(() => import("./widgets/QrWidget").then((m) => m.QrWidget), { loading: Skeleton });
const BarcodeWidget = dynamic(() => import("./widgets/BarcodeWidget").then((m) => m.BarcodeWidget), { loading: Skeleton });
const TextToPdfWidget = dynamic(() => import("./widgets/TextToPdfWidget").then((m) => m.TextToPdfWidget), { loading: Skeleton });
const ImageToPdfWidget = dynamic(() => import("./widgets/ImageToPdfWidget").then((m) => m.ImageToPdfWidget), { loading: Skeleton });
const ImageConverterWidget = dynamic(() => import("./widgets/ImageConverterWidget").then((m) => m.ImageConverterWidget), { loading: Skeleton });
const CurrencyConverterWidget = dynamic(() => import("./widgets/CurrencyConverterWidget").then((m) => m.CurrencyConverterWidget), { loading: Skeleton });
const AmazonShippingWidget = dynamic(() => import("./widgets/AmazonShippingWidget").then((m) => m.AmazonShippingWidget), { loading: Skeleton });
const DevAiSuite = dynamic(() => import("./widgets/DevAiSuite").then((m) => m.DevAiSuite), { loading: Skeleton });
const DevDataSuite = dynamic(() => import("./widgets/DevDataSuite").then((m) => m.DevDataSuite), { loading: Skeleton });
const DevWebSuite = dynamic(() => import("./widgets/DevWebSuite").then((m) => m.DevWebSuite), { loading: Skeleton });
const DevOpsSecSuite = dynamic(() => import("./widgets/DevOpsSecSuite").then((m) => m.DevOpsSecSuite), { loading: Skeleton });

export function ToolWorkspace({ tool }: { tool: ToolDefinition }) {
  const { t, localeCode, recordRecentTool } = useApp();
  const cat = getCategoryById(tool.category);
  const related = getRelatedTools(tool, 4);

  useEffect(() => {
    recordRecentTool(tool.id);
  }, [tool.id, recordRecentTool]);

  const renderWidget = () => {
    switch (tool.suite) {
      case "pdf":
        return <PdfSuite toolId={tool.id} />;
      case "text-to-pdf":
        return <TextToPdfWidget />;
      case "image-to-pdf":
        return <ImageToPdfWidget />;
      case "image-conv":
        return (
          <ImageConverterWidget
            mode={tool.id === "dng-to-jpg" ? "dng" : tool.id === "heic-to-jpg" ? "heic" : "all"}
            defaultFormat="image/jpeg"
          />
        );
      case "money":
        return <MoneySuite toolId={tool.id} />;
      case "calc":
        return <CalcSuite toolId={tool.id} />;
      case "text":
        return <TextSuite toolId={tool.id} />;
      case "qr":
        return <QrWidget />;
      case "barcode":
        return <BarcodeWidget />;
      case "currency":
        return <CurrencyConverterWidget />;
      case "amazon":
        return <AmazonShippingWidget />;
      case "dev-ai":
        return <DevAiSuite toolId={tool.id} />;
      case "dev-data":
        return <DevDataSuite toolId={tool.id} />;
      case "dev-web":
        return <DevWebSuite toolId={tool.id} />;
      case "dev-ops":
        return <DevOpsSecSuite toolId={tool.id} />;
      default:
        return <UtilSuite toolId={tool.id} />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8 space-y-6 sm:space-y-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--ink-3)] min-w-0 no-print">
        <Link href="/" className="inline-flex items-center gap-1 hover:text-[var(--primary)] transition whitespace-nowrap shrink-0">
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          {t.homeBreadcrumb}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
        <Link href={getCategoryHref(tool.category)} className="hover:text-[var(--primary)] transition whitespace-nowrap shrink-0">
          {cat.name}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
        <span className="text-[var(--ink)] font-medium truncate">{getLocalizedToolName(tool, localeCode)}</span>
      </nav>

      <header className="flex items-start gap-3.5 sm:gap-4 no-print">
        <span
          className={`w-11 h-11 sm:w-12 sm:h-12 mt-0.5 rounded-2xl inline-flex items-center justify-center shrink-0 border ${cat.accentBgClass} ${cat.accentTextClass} ${cat.accentBorderClass}`}
        >
          <ToolIcon name={tool.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight leading-tight text-[var(--ink)]">{tool.h1}</h1>
          <p className="text-xs sm:text-sm text-[var(--ink-2)] mt-1 leading-relaxed">{tool.longDesc}</p>
        </div>
      </header>

      <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6 space-y-4">
        {renderWidget()}
        <div className="pt-3 border-t border-[var(--line)] flex items-center gap-2 text-xs text-[var(--ink-3)] no-print">
          <ShieldCheck className="w-4 h-4 text-[#607157] dark:text-[#A3B291] shrink-0" />
          <span>{t.privacyLine}</span>
        </div>
      </section>

      {related.length > 0 && (
        <section className="space-y-3 pt-1 no-print">
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-semibold text-[var(--ink)]">{t.relatedTitle}</h2>
            <Link href={getCategoryHref(tool.category)} className="text-xs font-medium text-[var(--primary)] hover:underline">
              {t.viewAll}
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {related.map((item) => {
              const itemCat = getCategoryById(item.category);
              return (
                <Link
                  key={item.id}
                  href={getToolHref(item)}
                  className="tool-card p-3.5 flex flex-col items-start sm:flex-row sm:items-center gap-2 sm:gap-2.5"
                >
                  <span
                    className={`w-8 h-8 rounded-lg inline-flex items-center justify-center shrink-0 border ${itemCat.accentBgClass} ${itemCat.accentTextClass} ${itemCat.accentBorderClass}`}
                  >
                    <ToolIcon name={item.icon} className="w-4 h-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[var(--ink)] leading-snug min-w-0 break-words">{getLocalizedToolName(item, localeCode)}</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
