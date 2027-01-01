"use client";

import dynamic from "next/dynamic";

const Skeleton = () => (
  <div className="min-h-[200px] rounded-xl bg-[var(--bg-subtle)] animate-pulse" aria-hidden="true" />
);

const PdfSuite = dynamic(() => import("./widgets/PdfSuite").then((m) => m.PdfSuite), { loading: Skeleton });
const MoneySuite = dynamic(() => import("./widgets/MoneySuite").then((m) => m.MoneySuite), { loading: Skeleton });
const CalcSuite = dynamic(() => import("./widgets/CalcSuite").then((m) => m.CalcSuite), { loading: Skeleton });
const QrWidget = dynamic(() => import("./widgets/QrWidget").then((m) => m.QrWidget), { loading: Skeleton });

export function LocalizedToolRunner({ toolId }: { toolId: string }) {
  if (toolId === "merge-pdf") return <PdfSuite toolId="merge-pdf" />;
  if (toolId === "emi-calculator") return <MoneySuite toolId="emi-calculator" />;
  if (toolId === "cgpa-calculator" || toolId === "percentage-calculator") {
    return <CalcSuite toolId={toolId} />;
  }
  if (toolId === "qr-generator") return <QrWidget />;
  return null;
}
