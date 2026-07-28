"use client";

import { MessageCircle } from "lucide-react";
import { brand } from "@/lib/config";

export default function WhatsAppButton({ productName }) {
  const msg = productName ? `Hi ${brand.name}! I'd like more info about "${productName}".` : `Hi ${brand.name}! I have a question about your jewellery.`;
  const url = `https://wa.me/${brand.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-medium text-white shadow-xl transition hover:scale-105"
      aria-label="WhatsApp"
    >
      <MessageCircle size={18} />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
