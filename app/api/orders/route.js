import { NextResponse } from "next/server";
import { supabaseAdmin, GOVERNORATES } from "@/lib/supabaseClient";

export async function GET(req) {
  const auth = req.headers.get("x-admin-password");
  if (auth !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  }
  const { data, error } = await supabaseAdmin()
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req) {
  const body = await req.json();
  const { items, customer, governorate } = body;

  if (!items?.length || !customer?.name || !customer?.phone || !customer?.address || !governorate) {
    return NextResponse.json({ error: "بيانات ناقصة" }, { status: 400 });
  }
  if (!/^01[0-9]{9}$/.test(customer.phone.trim())) {
    return NextResponse.json({ error: "رقم هاتف غير صحيح" }, { status: 400 });
  }

  const db = supabaseAdmin();

  // إعادة التحقق من الأسعار والمخزون من قاعدة البيانات نفسها (لا نثق بأسعار قادمة من المتصفح)
  const ids = items.map((i) => i.id);
  const { data: dbProducts, error: prodErr } = await db.from("products").select("*").in("id", ids);
  if (prodErr) return NextResponse.json({ error: prodErr.message }, { status: 500 });

  let subtotal = 0;
  const cleanItems = [];
  for (const it of items) {
    const p = dbProducts.find((d) => d.id === it.id);
    if (!p) return NextResponse.json({ error: "منتج غير موجود" }, { status: 400 });
    if (p.stock < it.qty) return NextResponse.json({ error: `الكمية غير متوفرة لمنتج: ${p.name}` }, { status: 400 });
    subtotal += p.price * it.qty;
    cleanItems.push({ id: p.id, name: p.name, price: p.price, qty: it.qty });
  }

  const gov = GOVERNORATES.find((g) => g.name === governorate);
  const shipping = gov ? gov.fee : 70;
  const total = subtotal + shipping;
  const orderId = "AD-" + Date.now().toString().slice(-6);

  const { data: order, error } = await db
    .from("orders")
    .insert([{
      id: orderId,
      items: cleanItems,
      customer_name: customer.name,
      customer_phone: customer.phone,
      customer_address: customer.address,
      notes: customer.notes || "",
      governorate,
      shipping,
      subtotal,
      total,
    }])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // تحديث المخزون لكل منتج
  for (const it of cleanItems) {
    const p = dbProducts.find((d) => d.id === it.id);
    await db.from("products").update({ stock: p.stock - it.qty }).eq("id", it.id);
  }

  return NextResponse.json(order);
}
