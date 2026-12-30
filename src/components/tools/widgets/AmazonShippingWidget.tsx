"use client";

import { useState } from "react";

type Zone = "local" | "regional" | "national";
type ShipMode = "easy-ship" | "fba" | "self-ship";

/* Indicative Easy Ship / FBA India weight-handling estimates (editable/always verify Seller Central) */
function estimateShipping(weightG: number, zone: Zone, mode: ShipMode): number {
  if (mode === "self-ship") return zone === "local" ? 40 : zone === "regional" ? 65 : 90;
  const base =
    mode === "fba"
      ? { local: 29, regional: 40, national: 61 }
      : { local: 43, regional: 54, national: 76 };

  const add =
    mode === "fba"
      ? { local: 17, regional: 22, national: 27 }
      : { local: 21, regional: 27, national: 34 };

  if (weightG <= 500) return base[zone];
  const extraSlabs = Math.ceil((weightG - 500) / 500);
  if (weightG <= 1000) return base[zone] + extraSlabs * add[zone];
  const extraAbove1kg = Math.ceil((weightG - 1000) / 1000);
  return base[zone] + add[zone] + extraAbove1kg * (add[zone] + 8);
}

function estimateClosingFee(price: number): number {
  if (price <= 250) return 4;
  if (price <= 500) return 9;
  if (price <= 1000) return 30;
  return 61;
}

export function AmazonShippingWidget() {
  const [salePrice, setSalePrice] = useState(599);
  const [productCost, setProductCost] = useState(260);
  const [weightG, setWeightG] = useState(450);
  const [referralPct, setReferralPct] = useState(10);
  const [zone, setZone] = useState<Zone>("national");
  const [mode, setMode] = useState<ShipMode>("easy-ship");
  const [gstOnFeesPct, setGstOnFeesPct] = useState(18);
  const [packaging, setPackaging] = useState(15);

  const referralFee = (salePrice * referralPct) / 100;
  const closingFee = estimateClosingFee(salePrice);
  const shippingFee = estimateShipping(weightG, zone, mode);
  const feesBeforeGst = referralFee + closingFee + shippingFee;
  const gstOnFees = (feesBeforeGst * gstOnFeesPct) / 100;
  const totalAmazonFees = feesBeforeGst + gstOnFees;
  const settlement = salePrice - totalAmazonFees;
  const netProfit = settlement - productCost - packaging;
  const margin = salePrice > 0 ? (netProfit / salePrice) * 100 : 0;

  const fmt = (n: number) => `₹${n.toFixed(2)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 space-y-4">
        <div className="grid grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1">Selling Price (₹)</label>
            <input type="number" min={0} value={salePrice} onChange={(e) => setSalePrice(Number(e.target.value))} className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1">Product Cost (₹)</label>
            <input type="number" min={0} value={productCost} onChange={(e) => setProductCost(Number(e.target.value))} className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1">Weight (grams)</label>
            <input type="number" min={50} step={50} value={weightG} onChange={(e) => setWeightG(Number(e.target.value))} className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1">Referral Fee (%)</label>
            <input type="number" min={0} max={30} step={0.5} value={referralPct} onChange={(e) => setReferralPct(Number(e.target.value))} className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1">Packaging Cost (₹)</label>
            <input type="number" min={0} value={packaging} onChange={(e) => setPackaging(Number(e.target.value))} className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--ink-3)] mb-1">GST on Fees (%)</label>
            <input type="number" min={0} max={28} value={gstOnFeesPct} onChange={(e) => setGstOnFeesPct(Number(e.target.value))} className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] font-mono text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <span className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">Shipping Mode</span>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--line)]">
              {([["easy-ship", "Easy Ship"], ["fba", "FBA"], ["self-ship", "Self"]] as const).map(([id, lbl]) => (
                <button key={id} type="button" onClick={() => setMode(id)} className={`py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${mode === id ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm" : "text-[var(--ink-3)]"}`}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[var(--ink-3)] mb-1.5">Delivery Zone</span>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--line)]">
              {(["local", "regional", "national"] as const).map((z) => (
                <button key={z} type="button" onClick={() => setZone(z)} className={`py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${zone === z ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm" : "text-[var(--ink-3)]"}`}>
                  {z}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-[var(--ink-3)] leading-relaxed">
          Note: Shipping &amp; closing fee slabs are indicative India estimates only. Amazon updates category referral fees and weight slabs periodically — always verify final charges inside Seller Central.
        </p>
      </div>

      <div className="lg:col-span-5 rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-5 sm:p-6 space-y-4 min-w-0 overflow-hidden">
        <div className="min-w-0">
          <div className="text-xs text-[var(--ink-3)]">Estimated Net Profit</div>
          <div className={`text-3xl sm:text-4xl font-extrabold font-mono tabular-nums mt-1 leading-tight break-words [overflow-wrap:anywhere] ${netProfit >= 0 ? "text-[var(--primary)]" : "text-rose-600 dark:text-rose-400"}`}>
            {fmt(netProfit)}
          </div>
          <div className="text-xs font-mono text-[var(--ink-2)] mt-1">Profit Margin: {margin.toFixed(1)}%</div>
        </div>

        <div className="divide-y divide-[var(--line)] text-sm">
          {[
            ["Referral Fee", fmt(referralFee)],
            ["Closing Fee", fmt(closingFee)],
            ["Shipping (Weight Handling)", fmt(shippingFee)],
            [`GST on Fees (${gstOnFeesPct}%)`, fmt(gstOnFees)],
            ["Total Amazon Deductions", fmt(totalAmazonFees)],
            ["Bank Settlement", fmt(settlement)],
            ["Product + Packaging", fmt(productCost + packaging)],
          ].map(([k, v]) => (
            <div key={k} className="flex items-start justify-between py-2 gap-3 min-w-0">
              <span className="text-[var(--ink-3)] shrink-0">{k}</span>
              <span className="font-mono tabular-nums font-semibold text-[var(--ink)] text-right break-all min-w-0">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
