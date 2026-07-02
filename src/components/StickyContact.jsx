"use client";
import { FaPhone, FaWhatsapp } from "react-icons/fa";

export default function StickyContact() {
  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col gap-1.5">
      {/* Phone */}
      <a
        href="tel:9470352144"
        aria-label="Call us"
        className="group flex items-center justify-center w-11 h-11 bg-slate-900 hover:bg-blue-600 text-white shadow-[0_4px_18px_rgba(0,0,0,0.35)] hover:shadow-[0_6px_24px_rgba(59,130,246,0.45)] transition-all duration-250"
        style={{ borderRadius: "4px" }}
      >
        <FaPhone size={16} className="group-hover:scale-110 transition-transform duration-200" />
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/919470352144"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group flex items-center justify-center w-11 h-11 bg-[#25D366] hover:bg-[#1da851] text-white shadow-[0_4px_18px_rgba(37,211,102,0.35)] hover:shadow-[0_6px_24px_rgba(37,211,102,0.55)] transition-all duration-250"
        style={{ borderRadius: "4px" }}
      >
        <FaWhatsapp size={18} className="group-hover:scale-110 transition-transform duration-200" />
      </a>
    </div>
  );
}
