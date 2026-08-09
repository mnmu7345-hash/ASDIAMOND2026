"use client";
import { useMemo, useState } from "react";
import { Truck, Package, ShieldCheck, MessageCircle, Sparkles, Star, Search, ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/lib/supabaseClient";
import { FacetCard, PrismLine, SectionTitle, ProductGrid, primaryBtn } from "./UI";

export default function HomeClient({ products }) {
  const [activeCat, setActiveCat] = useState("الكل");
  const [search, setSearch] = useState("");

  const featured = products.filter((p) => p.featured);
  const visible = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCat === "الكل" || p.category === activeCat;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, activeCat, search]);

  return (
    <>
      <section className="px-4 pt-16 pb-10 text-center relative overflow-hidden">
        <p className="text-champagne tracking-[3px] text-xs mb-3.5">AS DIAMOND — بريق يليق بيكِ</p>
        <h1 className="font-display font-extrabold mx-auto mb-4 max-w-[700px]" style={{ fontSize: "clamp(32px,6vw,52px)", lineHeight: 1.25 }}>
          جمالك يستحق لمسة من <span className="text-platinum">الفخامة</span>
        </h1>
        <p className="text-muted max-w-[480px] mx-auto mb-7 text-[15px] leading-8">
          منتجات عناية وعطور فاخرة، مكوّنات مختارة بعناية، وتوصيل لجميع محافظات مصر مع الدفع عند الاستلام.
        </p>
        <a href="#products" className={primaryBtn}>تسوقي الآن <ArrowRight size={16} /></a>
        <div className="max-w-[280px] mx-auto mt-9"><PrismLine /></div>
      </section>

      <section className="max-w-[1100px] mx-auto px-4 pb-12 grid gap-3.5" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>
        {[
          { Icon: Truck, t: "شحن لكل المحافظات" },
          { Icon: Package, t: "دفع عند الاستلام" },
          { Icon: ShieldCheck, t: "منتجات أصلية 100%" },
          { Icon: MessageCircle, t: "دعم عبر واتساب" },
        ].map((f, i) => (
          <div key={i} className="text-center py-4.5 px-2.5 bg-surface rounded-[10px] border border-line">
            <f.Icon size={22} className="text-champagne mb-2 mx-auto" />
            <p className="text-[13px] text-muted">{f.t}</p>
          </div>
        ))}
      </section>

      {featured.length > 0 && (
        <section className="max-w-[1100px] mx-auto px-4 pb-12">
          <SectionTitle title="الأكثر مبيعًا" />
          <ProductGrid list={featured} />
        </section>
      )}

      <section id="products" className="max-w-[1100px] mx-auto px-4 pb-16">
        <SectionTitle title="كل المنتجات" />
        <div className="flex gap-2.5 flex-wrap mb-5 items-center">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              className="px-4 py-1.5 rounded-full text-[13px] font-semibold border"
              style={{
                borderColor: activeCat === c ? "#E8D5B5" : "#2A2A36",
                background: activeCat === c ? "#E8D5B5" : "transparent",
                color: activeCat === c ? "#0A0A10" : "#8B8B9A",
              }}
            >{c}</button>
          ))}
          <div className="relative ms-auto">
            <Search size={15} className="absolute right-2.5 top-2.5 text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث عن منتج..."
              className="bg-surface border border-line text-ivory rounded-lg py-1.5 pl-3 pr-8 text-[13px] outline-none"
            />
          </div>
        </div>
        {visible.length === 0 ? (
          <p className="text-muted text-center py-10">لا توجد منتجات مطابقة.</p>
        ) : (
          <ProductGrid list={visible} />
        )}
      </section>

      <section className="max-w-[1100px] mx-auto px-4 pb-16">
        <SectionTitle title="لماذا As Diamond؟" />
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
          {[
            { t: "جودة تليق بكِ", d: "نختار مكونات كل منتج بعناية فائقة لنتائج تشعرين بها من أول استخدام." },
            { t: "تغليف فاخر", d: "كل طلب يصلك في تغليف أنيق يجعل من كل قطعة هدية بحد ذاتها." },
            { t: "دعم حقيقي", d: "فريقنا على واتساب لمساعدتك في الاختيار والرد على استفساراتك." },
          ].map((f, i) => (
            <FacetCard key={i} className="p-5">
              <Sparkles size={18} className="text-champagne mb-2.5" />
              <h3 className="font-display text-base mb-1.5">{f.t}</h3>
              <p className="text-[13px] text-muted leading-7">{f.d}</p>
            </FacetCard>
          ))}
        </div>
      </section>

      <section className="max-w-[1100px] mx-auto px-4 pb-16">
        <SectionTitle title="آراء عميلاتنا" />
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>
          {[
            { n: "منة أحمد", t: "السيروم غيّر ملمس بشرتي خلال أسبوعين، والتغليف تحفة!" },
            { n: "سارة خالد", t: "العطر يدوم طول اليوم والتوصيل كان أسرع مما توقعت." },
            { n: "ياسمين محمود", t: "الطقم الكامل هدية رهيبة، أختي كانت مبسوطة جدًا." },
          ].map((r, i) => (
            <div key={i} className="bg-surface border border-line rounded-[10px] p-4.5">
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: 5 }).map((_, s) => <Star key={s} size={13} className="fill-champagne text-champagne" />)}
              </div>
              <p className="text-[13px] leading-7 mb-2.5">{r.t}</p>
              <p className="text-xs text-muted">— {r.n}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
