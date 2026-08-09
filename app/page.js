import { supabasePublic } from "@/lib/supabaseClient";
import HomeClient from "@/components/HomeClient";

export const revalidate = 0; // دايمًا هات أحدث بيانات (مخزون/منتجات جديدة)

export default async function HomePage() {
  const { data: products } = await supabasePublic
    .from("products")
    .select("*")
    .order("created_at", { ascending: true });

  return <HomeClient products={products || []} />;
}
