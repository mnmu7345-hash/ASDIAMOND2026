"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Plus, Minus } from "lucide-react";
import { fmt } from "@/lib/supabaseClient";
import { FacetCard, GemPlaceholder, primaryBtn, secondaryBtn } from "./UI";
import { useCart } from "./CartContext";

export default function ProductClient({ product }) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const router = useRouter();

  return (
    <section className="max-w-[900px] mx-auto px-4 py-6 pb-16">
      <button onClick={() => router.back()} className="text-muted flex items-center gap-1 mb-4 text-sm">
        <ChevronRight size={16} /> رجوع
      </button>
      <div className="grid gap-8" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <FacetCard className="overflow-hidden">
          <GemPlaceholder size={340} tone={product.id.charCodeAt(1)} />
        </FacetCard>
        <div>
          <p className="text-xs text-muted mb-1.5">{product.category}</p>
          <h1 className="font-display text-2xl font-extrabold mb-2.5">{product.name}</h1>
          <div className="flex items-baseline gap-2.5 mb-4">
            <span className="text-xl font-extrabold text-champagne">{fmt(product.price)}</span>
            {product.old_price && <span className="text-[15px] text-muted line-through">{fmt(product.old_price)}</span>}
          </div>
          <p className="text-sm leading-8 text-[#D6D6E0] mb-4.5">{product.description}</p>

          <Detail title="المكونات" text={product.ingredients} />
          <Detail title="طريقة الاستخدام" text={product.usage_text} />
          <Detail title="الحجم" text={product.size} />

          <div className="flex items-center gap-3.5 my-5">
            <span className="text-[13px] text-muted">الكمية</span>
            <div className="flex items-center gap-2">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-6 h-6 rounded-full border border-line bg-surface2 flex items-center justify-center">
                <Minus size={13} />
              </button>
              <span className="min-w-[20px] text-center">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="w-6 h-6 rounded-full border border-line bg-surface2 flex items-center justify-center">
                <Plus size={13} />
              </button>
            </div>
            <span className={`text-xs ${product.stock > 0 ? "text-[#8FE86B]" : "text-[#E86B6B]"}`}>
              {product.stock > 0 ? `متوفر (${product.stock})` : "غير متوفر"}
            </span>
          </div>

          <div className="flex gap-2.5 flex-wrap">
            <button onClick={() => addToCart(product.id, qty)} disabled={product.stock <= 0} className={`${secondaryBtn} flex-1`}>
              أضف إلى السلة
            </button>
            <button
              onClick={() => { addToCart(product.id, qty); router.push("/checkout"); }}
              disabled={product.stock <= 0}
              className={`${primaryBtn} flex-1 justify-center`}
            >
              اطلب الآن
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Detail({ title, text }) {
  if (!text) return null;
  return (
    <div className="mb-3 pb-3 border-b border-line">
      <p className="text-xs text-champagne font-bold mb-1">{title}</p>
      <p className="text-[13px] text-muted leading-7">{text}</p>
    </div>
  );
}
