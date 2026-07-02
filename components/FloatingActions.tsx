"use client";

import { PhoneCall, MessageCircle } from "lucide-react";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="https://wa.me/911412345678"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href="tel:+911412345678"
        aria-label="Emergency Call"
        className="flex h-14 w-14 animate-pulse items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition hover:scale-105"
      >
        <PhoneCall className="h-6 w-6" />
      </a>
    </div>
  );
}
