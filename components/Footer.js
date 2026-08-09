import Link from "next/link";
import { Gem } from "lucide-react";

export default function Footer() {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "201000000000";
  return (
    <footer className="border-t border-line py-8 px-4 text-center">
      <p className="font-display text-base font-bold mb-1 flex items-center justify-center gap-2">
        <Gem size={16} className="text-champagne" /> As Diamond
      </p>
      <p className="text-xs text-muted mb-3">جمالك يستحق لمسة من الفخامة</p>
      <div className="flex gap-4 justify-center mb-3 text-xs text-muted">
        <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">واتساب</a>
        <a href="#">انستجرام</a>
        <a href="#">فيسبوك</a>
        <Link href="/admin">لوحة التحكم</Link>
      </div>
      <p className="text-[11px] text-[#55555F]">© 2026 As Diamond. جميع الحقوق محفوظة.</p>
    </footer>
  );
}
