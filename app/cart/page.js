"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { fmt } from "@/lib/supabaseClient";
import { SectionTitle, Row, primaryBtn, GemPlaceholder } from "@/components/UI";
import { useCart } from "@/components/CartContext";

export default function CartPage() {
  const { cart, updateQty, removeFromCart } = useCart();
  const [products, setProducts] = useState([]);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/products").then((r) => r.json()).then(setProducts);
  }, []);

  const items = cart.map((c) => ({ ...c, product: products.find((p) => p.id === c.id) })).filter((i) => i.product);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);

  return (
    <section className="max-w-[700px] mx-auto px-4 py-8 pb-20">
      <SectionTitle title="سلة المشتريات" />
      {items.length === 0 ? (
        <div className="text-center py-12 text-muted">
          <ShoppingBag size={30} className="mx-auto mb-2.5 opacity-50" />
          <p>سلتك فارغة حاليًا.</p>
          <Link href="/" className={`${primaryBtn} mt-4 inline-flex`}>تصفحي المنتجات</Link>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-3">
            {items.map((i) => (
              <div key={i.id} className="flex gap-3 bg-surface border border-line rounded-[10px] p-3 items-center">
                <div className="w-14 h-14 flex-shrink-0"><GemPlaceholder size={56} tone={i.id.charCodeAt(1)} /></div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{i.product.name}</p>
                  <p className="text-xs text-muted">{fmt(i.product.price)} × {i.qty}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => updateQty(i.id, i.qty - 1)} className="w-6 h-6 rounded-full border border-line bg-surface2 flex items-center justify-center"><Minus size={13} /></button>
                  <span className="min-w-[18px] text-center text-sm">{i.qty}</span>
                  <button onClick={() => updateQty(i.id, i.qty + 1)} className="w-6 h-6 rounded-full border border-line bg-surface2 flex items-center justify-center"><Plus size={13} /></button>
                </div>
                <button onClick={() => removeFromCart(i.id)} className="text-[#E86B6B]"><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
          <div className="mt-5 bg-surface rounded-[10px] p-4 border border-line">
            <Row label="الإجمالي" value={fmt(subtotal)} bold />
            <p className="text-[11px] text-muted mt-1">سيتم إضافة تكلفة الشحن حسب المحافظة في صفحة الدفع.</p>
          </div>
          <button onClick={() => router.push("/checkout")} className={`${primaryBtn} w-full mt-4 justify-center`}>
            إتمام الطلب <ArrowRight size={16} />
          </button>
        </>
      )}
    </section>
  );
}
