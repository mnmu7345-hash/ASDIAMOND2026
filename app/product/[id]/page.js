import { supabasePublic } from "@/lib/supabaseClient";
import ProductClient from "@/components/ProductClient";
import { notFound } from "next/navigation";

export const revalidate = 0;

export default async function ProductPage({ params }) {
  const { data: product } = await supabasePublic.from("products").select("*").eq("id", params.id).single();
  if (!product) return notFound();
  return <ProductClient product={product} />;
}
