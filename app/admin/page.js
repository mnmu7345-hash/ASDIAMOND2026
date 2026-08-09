"use client";
import { useEffect, useState } from "react";
import { Lock, LogOut, Plus, Edit3, Trash2 } from "lucide-react";
import { CATEGORIES, fmt } from "@/lib/supabaseClient";
import { primaryBtn, secondaryBtn, inputStyle, GemPlaceholder, Row } from "@/components/UI";

const ORDER_STATUSES = ["قيد المراجعة", "تم التأكيد", "تم الشحن", "تم التسليم", "ملغي"];

export default function AdminPage() {
  const [pass, setPass] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const saved = sessionStorage.getItem("as-diamond-admin-pass");
    if (saved) tryLogin(saved);
  }, []);

  async function tryLogin(p) {
    const res = await fetch("/api/orders", { headers: { "x-admin-password": p } });
    if (res.ok) {
      setAuthed(true);
      sessionStorage.setItem("as-diamond-admin-pass", p);
      setOrders(await res.json());
      const pr = await fetch("/api/products").then((r) => r.json());
      setProducts(pr);
    } else {
      setAuthError("كلمة المرور غير صحيحة.");
    }
  }

  async function refreshProducts() {
    setProducts(await fetch("/api/products").then((r) => r.json()));
  }
  async function refreshOrders() {
    setOrders(await fetch("/api/orders", { headers: { "x-admin-password": pass } }).then((r) => r.json()));
  }

  if (!authed) {
    return (
      <section className="max-w-[360px] mx-auto px-4 py-16 text-center">
        <Lock size={30} className="text-champagne mx-auto mb-3.5" />
        <h2 className="font-display text-lg mb-3.5">دخول لوحة التحكم</h2>
        <input
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="كلمة المرور"
          className={`${inputStyle} mb-3`}
          onKeyDown={(e) => e.key === "Enter" && tryLogin(pass)}
        />
        <button onClick={() => tryLogin(pass)} className={`${primaryBtn} w-full justify-center`}>دخول</button>
        {authError && <p className="text-[#E86B6B] text-xs mt-2.5">{authError}</p>}
      </section>
    );
  }

  return (
    <section className="max-w-[900px] mx-auto px-4 py-6 pb-20">
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-display text-xl">لوحة تحكم As Diamond</h2>
        <button onClick={() => { sessionStorage.removeItem("as-diamond-admin-pass"); setAuthed(false); }} className="text-muted flex items-center gap-1.5 text-sm">
          <LogOut size={15} /> خروج
        </button>
      </div>
      <div className="flex gap-2.5 mb-5">
        <button onClick={() => setTab("products")} className={tab === "products" ? `${primaryBtn} !py-2 !px-4.5 !text-sm` : `${secondaryBtn} !py-2 !px-4.5 !text-sm`}>المنتجات ({products.length})</button>
        <button onClick={() => setTab("orders")} className={tab === "orders" ? `${primaryBtn} !py-2 !px-4.5 !text-sm` : `${secondaryBtn} !py-2 !px-4.5 !text-sm`}>الطلبات ({orders.length})</button>
      </div>
      {tab === "products" ? (
        <AdminProducts products={products} pass={pass} refresh={refreshProducts} />
      ) : (
        <AdminOrders orders={orders} pass={pass} refresh={refreshOrders} />
      )}
    </section>
  );
}

const EMPTY = { name: "", category: "بشرة", price: "", old_price: "", size: "", stock: "", description: "", ingredients: "", usage_text: "", featured: false };

function AdminProducts({ products, pass, refresh }) {
  const [editing, setEditing] = useState(null);
  const [isNew, setIsNew] = useState(false);

  async function save() {
    if (!editing.name.trim() || !editing.price) return;
    const body = {
      ...editing,
      price: Number(editing.price),
      old_price: editing.old_price ? Number(editing.old_price) : null,
      stock: Number(editing.stock) || 0,
    };
    const url = isNew ? "/api/products" : `/api/products/${editing.id}`;
    const method = isNew ? "POST" : "PUT";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json", "x-admin-password": pass }, body: JSON.stringify(body) });
    if (res.ok) {
      setEditing(null);
      refresh();
    }
  }

  async function remove(id) {
    await fetch(`/api/products/${id}`, { method: "DELETE", headers: { "x-admin-password": pass } });
    refresh();
  }

  if (editing) {
    return (
      <div className="bg-surface border border-line rounded-[10px] p-4.5">
        <p className="text-sm font-bold mb-3.5">{isNew ? "إضافة منتج جديد" : "تعديل المنتج"}</p>
        <div className="grid gap-2.5" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <F label="اسم المنتج"><input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className={inputStyle} /></F>
          <F label="الفئة">
            <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className={inputStyle}>
              {CATEGORIES.filter((c) => c !== "الكل").map((c) => <option key={c}>{c}</option>)}
            </select>
          </F>
          <F label="السعر"><input type="number" value={editing.price} onChange={(e) => setEditing({ ...editing, price: e.target.value })} className={inputStyle} /></F>
          <F label="السعر قبل الخصم (اختياري)"><input type="number" value={editing.old_price || ""} onChange={(e) => setEditing({ ...editing, old_price: e.target.value })} className={inputStyle} /></F>
          <F label="الحجم"><input value={editing.size} onChange={(e) => setEditing({ ...editing, size: e.target.value })} className={inputStyle} /></F>
          <F label="المخزون"><input type="number" value={editing.stock} onChange={(e) => setEditing({ ...editing, stock: e.target.value })} className={inputStyle} /></F>
        </div>
        <div className="mt-2.5"><F label="الوصف"><textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className={`${inputStyle} min-h-[60px]`} /></F></div>
        <div className="mt-2.5"><F label="المكونات"><input value={editing.ingredients} onChange={(e) => setEditing({ ...editing, ingredients: e.target.value })} className={inputStyle} /></F></div>
        <div className="mt-2.5"><F label="طريقة الاستخدام"><input value={editing.usage_text} onChange={(e) => setEditing({ ...editing, usage_text: e.target.value })} className={inputStyle} /></F></div>
        <label className="flex items-center gap-2 mt-3 text-[13px] text-muted">
          <input type="checkbox" checked={editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} /> منتج مميز (يظهر في الأكثر مبيعًا)
        </label>
        <div className="flex gap-2.5 mt-4.5">
          <button onClick={save} className={primaryBtn}>حفظ</button>
          <button onClick={() => setEditing(null)} className={secondaryBtn}>إلغاء</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => { setEditing({ ...EMPTY }); setIsNew(true); }} className={`${primaryBtn} mb-4`}><Plus size={15} /> إضافة منتج</button>
      <div className="flex flex-col gap-2.5">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-3 bg-surface border border-line rounded-[10px] p-3">
            <div className="w-11 h-11 flex-shrink-0"><GemPlaceholder size={44} tone={p.id.charCodeAt(1)} /></div>
            <div className="flex-1">
              <p className="text-[13px] font-bold">{p.name}</p>
              <p className="text-[11px] text-muted">{p.category} · {fmt(p.price)} · مخزون: {p.stock}</p>
            </div>
            <button onClick={() => { setEditing({ ...p }); setIsNew(false); }} className="text-platinum"><Edit3 size={16} /></button>
            <button onClick={() => remove(p.id)} className="text-[#E86B6B]"><Trash2 size={16} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminOrders({ orders, pass, refresh }) {
  async function updateStatus(id, status) {
    await fetch(`/api/orders/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json", "x-admin-password": pass }, body: JSON.stringify({ status }) });
    refresh();
  }
  if (orders.length === 0) return <p className="text-muted text-center py-8">لا توجد طلبات حتى الآن.</p>;
  return (
    <div className="flex flex-col gap-3">
      {orders.map((o) => (
        <div key={o.id} className="bg-surface border border-line rounded-[10px] p-3.5">
          <div className="flex justify-between flex-wrap gap-2 mb-2">
            <div>
              <p className="text-[13px] font-bold">{o.id} — {o.customer_name}</p>
              <p className="text-[11px] text-muted">{o.customer_phone} · {o.governorate}</p>
            </div>
            <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)} className={`${inputStyle} !w-auto !py-1.5 !px-2.5 !text-xs`}>
              {ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <p className="text-xs text-muted mb-1.5">{o.customer_address}</p>
          <div className="text-xs text-[#C9C9D6]">
            {o.items.map((it) => <div key={it.id}>{it.name} × {it.qty} — {fmt(it.price * it.qty)}</div>)}
          </div>
          <Row label="الإجمالي" value={fmt(o.total)} bold />
        </div>
      ))}
    </div>
  );
}

function F({ label, children }) {
  return (
    <label className="block">
      <span className="text-xs text-muted block mb-1.5">{label}</span>
      {children}
    </label>
  );
}
