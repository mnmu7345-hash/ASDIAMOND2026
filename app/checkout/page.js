"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Package, CheckCircle2, MessageCircle } from "lucide-react";
import { GOVERNORATES, fmt } from "@/lib/supabaseClient";
import { SectionTitle, Row, primaryBtn, secondaryBtn, inputStyle } from "@/components/UI";
import { useCart } from "@/components/CartContext";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gov, setGov] = useState(GOVERNORATES[0].name);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [orderResult, setOrderResult] = useState(null);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/products").then((r) => r.json()).then(setProducts);
  }, []);

  const items = cart.map((c) => ({ ...c, product: products.find((p) => p.id === c.id) })).filter((i) => i.product);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const fee = GOVERNORATES.find((g) => g.name === gov)?.fee || 70;
  const total = subtotal + fee;
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "201000000000";

  async function submit() {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError("من فضلك املأي الاسم ورقم الهاتف والعنوان.");
      return;
    }
    if (!/^01[0-9]{9}$/.test(phone.trim())) {
      setError("رقم الهاتف غير صحيح (مثال: 01012345678).");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ id: i.id, qty: i.qty })),
          customer: { name, phone, address, notes },
          governorate: gov,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "حدث خطأ، حاولي مرة أخرى.");
        setLoading(false);
        return;
      }
      clearCart();
      setOrderResult(data);
    } catch {
      setError("تعذّر الاتصال بالسيرفر، تأكدي من الإنترنت وحاولي مرة أخرى.");
    }
    setLoading(false);
  }

  if (orderResult) {
    return (
      <section className="max-w-[500px] mx-auto px-4 py-16 text-center">
        <CheckCircle2 size={44} className="text-champagne mx-auto mb-3.5" />
        <h2 className="font-display text-xl mb-2">تم استلام طلبك بنجاح!</h2>
        <p className="text-muted text-[13px] mb-5">
          رقم الطلب: <b className="text-ivory">{orderResult.id}</b> — سيتم التواصل معك لتأكيد الطلب قبل الشحن.
        </p>
        <div className="bg-surface border border-line rounded-[10px] p-4 text-right mb-5">
          <Row label="الشحن" value={fmt(orderResult.shipping)} />
          <Row label="الإجمالي" value={fmt(orderResult.total)} bold />
        </div>
        <div className="flex gap-2.5 justify-center flex-wrap">
          <a href={`https://wa.me/${wa}?text=${encodeURIComponent("مرحبًا، أريد تأكيد طلبي رقم " + orderResult.id)}`} target="_blank" rel="noreferrer" className={primaryBtn}>
            <MessageCircle size={16} /> تأكيد عبر واتساب
          </a>
          <button onClick={() => router.push("/")} className={secondaryBtn}>متابعة التسوق</button>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="max-w-[500px] mx-auto px-4 py-16 text-center text-muted">
        <p>سلتك فارغة — أضيفي منتجات أولًا.</p>
        <button onClick={() => router.push("/")} className={`${primaryBtn} mt-4`}>تصفحي المنتجات</button>
      </section>
    );
  }

  return (
    <section className="max-w-[700px] mx-auto px-4 py-6 pb-20">
      <button onClick={() => router.push("/cart")} className="text-muted flex items-center gap-1 mb-4 text-sm">
        <ChevronRight size={16} /> رجوع للسلة
      </button>
      <SectionTitle title="إتمام الطلب" />

      <div className="flex flex-col gap-3 mb-5">
        <Field label="الاسم بالكامل"><input value={name} onChange={(e) => setName(e.target.value)} className={inputStyle} placeholder="مثال: منة محمد" /></Field>
        <Field label="رقم الهاتف"><input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputStyle} placeholder="01012345678" /></Field>
        <Field label="المحافظة">
          <select value={gov} onChange={(e) => setGov(e.target.value)} className={inputStyle}>
            {GOVERNORATES.map((g) => <option key={g.name} value={g.name}>{g.name} — شحن {fmt(g.fee)}</option>)}
          </select>
        </Field>
        <Field label="العنوان بالتفصيل"><textarea value={address} onChange={(e) => setAddress(e.target.value)} className={`${inputStyle} min-h-[70px]`} placeholder="الحي، الشارع، رقم العقار..." /></Field>
        <Field label="ملاحظات (اختياري)"><input value={notes} onChange={(e) => setNotes(e.target.value)} className={inputStyle} placeholder="مثال: ميعاد تسليم مناسب" /></Field>
      </div>

      <div className="bg-surface border border-line rounded-[10px] p-4 mb-4">
        <p className="text-[13px] font-bold mb-2.5">ملخص الطلب</p>
        {items.map((i) => <Row key={i.id} label={`${i.product.name} × ${i.qty}`} value={fmt(i.product.price * i.qty)} />)}
        <Row label="الشحن" value={fmt(fee)} />
        <Row label="الإجمالي" value={fmt(total)} bold />
      </div>

      <div className="bg-surface2 border border-line rounded-[10px] p-3.5 mb-4 flex items-center gap-2.5">
        <Package size={18} className="text-champagne" />
        <div>
          <p className="text-[13px] font-bold">الدفع عند الاستلام</p>
          <p className="text-[11px] text-muted">الدفع الإلكتروني قريبًا</p>
        </div>
      </div>

      {error && <p className="text-[#E86B6B] text-xs mb-3">{error}</p>}

      <button onClick={submit} disabled={loading} className={`${primaryBtn} w-full justify-center`}>
        {loading ? "جارٍ التأكيد..." : "تأكيد الطلب"}
      </button>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-xs text-muted block mb-1.5">{label}</span>
      {children}
    </label>
  );
}
