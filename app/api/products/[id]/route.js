import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseClient";

function checkAuth(req) {
  return req.headers.get("x-admin-password") === process.env.ADMIN_PASSWORD;
}

export async function PUT(req, { params }) {
  if (!checkAuth(req)) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const body = await req.json();
  const { data, error } = await supabaseAdmin()
    .from("products")
    .update(body)
    .eq("id", params.id)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function DELETE(req, { params }) {
  if (!checkAuth(req)) return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
  const { error } = await supabaseAdmin().from("products").delete().eq("id", params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
