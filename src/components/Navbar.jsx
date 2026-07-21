"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  FaBars,
  FaTimes,
  FaPhone,
  FaChevronRight,
} from "react-icons/fa";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/ranchi", label: "Ranchi" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/pay-online", label: "Pay Online" },
  { href: "/contact-us", label: "Contact Us" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      {/* ── Main Nav ── */}
      <nav
        className={`fixed w-full z-50 top-0 left-0 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-gray-200/50 shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
            : "bg-white/80 backdrop-blur-sm border-b border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link href="/" className="shrink-0 flex items-center">
              <img
                src="/saninnovationlogo.jpeg"
                alt="San Innovation Logo"
                className="h-10 w-auto object-contain"
              />
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                    pathname === link.href
                      ? "text-blue-600 font-semibold"
                      : "text-gray-600 hover:text-black font-medium"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-2">
              <Link
                href="/contact-us"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-sm text-[13px] font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Get a Quote
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              id="mobile-menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-sm border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-900 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              {menuOpen ? <FaTimes size={15} /> : <FaBars size={15} />}
            </button>

          </div>
        </div>
      </nav>

      {/* ── Mobile Overlay ── */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer */}
        <aside
          className={`absolute top-0 right-0 h-full w-[min(300px,85vw)] bg-white border-l border-gray-200 flex flex-col transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-5 h-16 border-b border-gray-200 shrink-0">
            <Link
              href="/"
              className="shrink-0 flex items-center"
              onClick={() => setMenuOpen(false)}
            >
              <img
                src="/saninnovationlogo.jpeg"
                alt="San Innovation Logo"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <button
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-sm bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 hover:text-black transition-colors"
            >
              <FaTimes size={14} />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-sm text-[14px] font-medium transition-all duration-200 ${
                      pathname === link.href
                        ? "bg-blue-50 text-blue-700 border border-blue-100"
                        : "text-gray-600 hover:text-black hover:bg-gray-50"
                    }`}
                  >
                    <span>{link.label}</span>
                    <FaChevronRight size={10} className={pathname === link.href ? "text-blue-600" : "text-gray-400"} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Drawer Footer */}
          <div className="px-4 pb-6 pt-4 border-t border-gray-200 shrink-0 space-y-2">
            <Link
              href="/contact-us"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-sm font-semibold transition-all text-[13px] shadow-md"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:9470352144"
              className="flex items-center justify-center gap-2 w-full border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-black px-5 py-3 rounded-sm font-medium transition-all text-[13px]"
            >
              <FaPhone size={12} className="text-blue-600" /> Call 9470352144
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
