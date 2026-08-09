"use client";
import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "201000000000";
  return (
    <a
      href={`https://wa.me/${wa}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 left-5 w-[50px] h-[50px] rounded-full bg-[#25D366] flex items-center justify-center shadow-lg z-50"
    >
      <MessageCircle size={24} color="#fff" />
    </a>
  );
}
