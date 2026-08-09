"use client";
import Link from "next/link";
import { Gem } from "lucide-react";
import { fmt } from "@/lib/supabaseClient";

export function FacetCard({ children, className = "" }) {
  return (
    <div className={`facet bg-surface border border-line ${className}`}>{children}</div>
  );
}

export function PrismLine({ className = "" }) {
  return (
    <div
      className={`h-[3px] w-full rounded ${className}`}
      style={{ background: "linear-gradient(90deg,#E86B6B,#E8C36B,#8FE86B,#6BC7E8,#8B6BE8,#E86BC7)", opacity: 0.75 }}
    />
  );
}

export function GemPlaceholder({ size = 64, tone = 0 }) {
  const tones = [
    "linear-gradient(135deg,#2A2A3C,#3A3A52)",
    "linear-gradient(135deg,#3C2A2A,#523A3A)",
    "linear-gradient(135deg,#2A3C36,#3A524A)",
    "linear-gradient(135deg,#3C332A,#524632)",
  ];
  return (
    <div style={{ height: size, background: tones[tone % tones.length] }} className="w-full flex items-center justify-center">
      <Gem size={Math.min(40, size / 2.4)} className="text-platinum" strokeWidth={1.2} />
    </div>
  );
}

export function SectionTitle({ title }) {
  return (
    <div className="mb-5">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <div className="w-10 h-[3px] bg-champagne mt-2 rounded" />
    </div>
  );
}

export function Row({ label, value, bold }) {
  return (
    <div className={`flex justify-between py-1.5 ${bold ? "text-[15px] font-bold border-t border-line mt-1.5 pt-2" : "text-[13px] text-muted"}`}>
      <span>{label}</span>
      <span className="text-ivory">{value}</span>
    </div>
  );
}

export const primaryBtn = "bg-champagne text-bg border-none rounded-full px-6 py-3 text-sm font-bold cursor-pointer inline-flex items-center gap-2";
export const secondaryBtn = "bg-transparent text-ivory border border-line rounded-full px-6 py-3 text-sm font-semibold cursor-pointer";
export const inputStyle = "w-full bg-surface border border-line text-ivory rounded-lg px-3 py-2.5 text-sm outline-none";

export function ProductGrid({ list }) {
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))" }}>
      {list.map((p, idx) => (
        <FacetCard key={p.id} className="overflow-hidden">
          <Link href={`/product/${p.id}`}>
            <GemPlaceholder size={140} tone={idx} />
          </Link>
          <div className="p-3.5">
            {p.old_price && <span className="text-[10px] bg-[#E86B6B] text-white px-2 py-0.5 rounded-full font-bold">خصم</span>}
            <Link href={`/product/${p.id}`}>
              <h3 className="font-display text-sm font-bold my-1.5">{p.name}</h3>
            </Link>
            <p className="text-[11px] text-muted mb-2">{p.category} · {p.size}</p>
            <div className="flex items-baseline gap-1.5 mb-2.5">
              <span className="text-[15px] font-bold text-champagne">{fmt(p.price)}</span>
              {p.old_price && <span className="text-xs text-muted line-through">{fmt(p.old_price)}</span>}
            </div>
            <Link href={`/product/${p.id}`} className={`${secondaryBtn} block text-center !py-2 !text-xs`}>
              {p.stock > 0 ? "عرض المنتج" : "غير متوفر"}
            </Link>
          </div>
        </FacetCard>
      ))}
    </div>
  );
}
