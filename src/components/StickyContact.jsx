"use client";
import { FaPhone, FaWhatsapp } from "react-icons/fa";

export default function StickyContact() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-2">
      <a
        href="tel:9470352144"
        aria-label="Call us"
        className="flex items-center justify-center w-11 h-11 bg-blue-600 hover:bg-blue-700 text-white shadow-[0_4px_18px_rgba(37,99,235,0.5)] hover:shadow-[0_6px_24px_rgba(37,99,235,0.7)] transition-all duration-200 rounded-[5px]"
      >
        <FaPhone size={16} />
      </a>
      <a
        href="https://wa.me/919470352144"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center justify-center w-11 h-11 bg-[#25D366] hover:bg-[#1da851] text-white shadow-[0_4px_18px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_24px_rgba(37,211,102,0.6)] transition-all duration-200 rounded-[5px]"
      >
        <FaWhatsapp size={19} />
      </a>
    </div>
  );
}
