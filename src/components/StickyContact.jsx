"use client";
import { FaPhone, FaWhatsapp } from "react-icons/fa";

export default function StickyContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
      <a
        href="tel:9470352144"
        aria-label="Call San Innovation"
        className="flex items-center justify-center w-11 h-11 bg-[#0A2E4D] hover:bg-[#F16336] text-white shadow-[0_8px_20px_rgba(10,46,77,0.22)] transition-colors duration-200 rounded-md"
      >
        <FaPhone size={15} />
      </a>
      <a
        href="https://wa.me/919470352144"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center justify-center w-11 h-11 bg-[#25D366] hover:bg-[#1da851] text-white shadow-[0_8px_20px_rgba(0,0,0,0.16)] transition-colors duration-200 rounded-md"
      >
        <FaWhatsapp size={19} />
      </a>
    </div>
  );
}
