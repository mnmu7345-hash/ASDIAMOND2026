"use client";
import Link from "next/link";
import { Gem, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";

export default function Header() {
  const { cart } = useCart();
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur border-b border-line">
      <div className="max-w-[1100px] mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-display text-xl font-extrabold flex items-center gap-2 text-ivory">
          <Gem size={20} className="text-champagne" /> As Diamond
        </Link>
        <nav className="hidden md:flex gap-6 text-sm text-[#C9C9D6]">
          <Link href="/">الرئيسية</Link>
          <Link href="/#products">المنتجات</Link>
        </nav>
        <Link href="/cart" className="relative text-ivory">
          <ShoppingBag size={22} />
          {count > 0 && (
            <span className="absolute -top-2 -left-2 bg-champagne text-bg text-[11px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
