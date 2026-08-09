import { createClient } from "@supabase/supabase-js";

// عميل عام (للقراءة من المتصفح - يستخدم مفتاح anon الآمن للعرض العام)
export const supabasePublic = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// عميل أدمن (سيرفر فقط - لا تستخدميه أبدًا في كود يعمل على المتصفح)
// يُستخدم داخل app/api/** فقط، حيث يعمل الكود على السيرفر ويقرأ SUPABASE_SERVICE_ROLE_KEY بأمان.
export function supabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export const GOVERNORATES = [
  { name: "القاهرة", fee: 50 }, { name: "الجيزة", fee: 50 }, { name: "القليوبية", fee: 50 },
  { name: "الإسكندرية", fee: 60 }, { name: "الدقهلية", fee: 60 }, { name: "الشرقية", fee: 60 },
  { name: "الغربية", fee: 60 }, { name: "المنوفية", fee: 60 }, { name: "كفر الشيخ", fee: 60 },
  { name: "البحيرة", fee: 60 }, { name: "دمياط", fee: 60 }, { name: "بورسعيد", fee: 65 },
  { name: "الإسماعيلية", fee: 65 }, { name: "السويس", fee: 65 }, { name: "الفيوم", fee: 65 },
  { name: "بني سويف", fee: 70 }, { name: "المنيا", fee: 70 }, { name: "أسيوط", fee: 75 },
  { name: "سوهاج", fee: 75 }, { name: "قنا", fee: 80 }, { name: "الأقصر", fee: 80 },
  { name: "أسوان", fee: 85 }, { name: "البحر الأحمر", fee: 90 }, { name: "مطروح", fee: 90 },
  { name: "الوادي الجديد", fee: 95 }, { name: "شمال سيناء", fee: 95 }, { name: "جنوب سيناء", fee: 95 },
];

export const CATEGORIES = ["الكل", "بشرة", "شعر", "عطور", "أطقم"];

export const fmt = (n) => `${Number(n).toLocaleString("ar-EG")} ج.م`;
