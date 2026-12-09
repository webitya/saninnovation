"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes, FaPhone, FaChevronRight } from "react-icons/fa";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/ranchi", label: "Ranchi" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/pay-online", label: "Pay Online" },
  { href: "/contact-us", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const menuOpen = menuOpenPath === pathname;
  const setMenuOpen = (val) => {
    setMenuOpenPath((prev) => {
      const next = typeof val === "function" ? val(prev === pathname) : val;
      return next ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed w-full z-50 top-0 left-0 transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-[0_6px_20px_rgba(10,46,77,0.06)]"
            : "bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]/90"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3">
            {/* Brand Logo */}
            <Link href="/" className="shrink-0 flex items-center gap-2">
              <img
                src="/saninnovationlogo.jpeg"
                alt="San Innovation Logo"
                className="h-9 w-auto object-contain rounded"
              />
            </Link>

            {/* Centered Subtle Navigation Pill */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-0.5 rounded-full bg-[#F7F9FC] border border-[#E2E8F0] px-1.5 py-1"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-full text-[13px] transition-all duration-150 whitespace-nowrap ${
                      active
                        ? "bg-white text-[#0A2E4D] font-semibold shadow-xs"
                        : "text-[#475569] hover:text-[#0A2E4D] font-medium"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href="tel:9470352144"
                className="text-[13px] font-medium text-[#475569] hover:text-[#0A2E4D] transition-colors hidden xl:inline-flex items-center gap-1.5 tabular-nums"
              >
                <FaPhone size={11} className="text-[#1463B8]" />
                9470352144
              </a>
              <Link
                href="/contact-us"
                className="bg-[#F16336] hover:bg-[#D94E24] text-white px-4 py-2 rounded-md text-[13px] font-semibold transition-colors shadow-xs"
              >
                Get a Quote
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-md border border-[#E2E8F0] bg-[#F7F9FC] hover:bg-[#EEF5FC] text-[#0A2E4D] transition-colors focus:outline-none"
            >
              {menuOpen ? <FaTimes size={15} /> : <FaBars size={15} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[70] lg:hidden transition-all duration-300 ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#061A2C]/60 backdrop-blur-xs"
          onClick={() => setMenuOpen(false)}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={`relative z-10 ml-auto h-[100dvh] w-[min(300px,85vw)] bg-white border-l border-[#E2E8F0] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 h-16 border-b border-[#E2E8F0] shrink-0">
            <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center">
              <img
                src="/saninnovationlogo.jpeg"
                alt="San Innovation Logo"
                className="h-8 w-auto object-contain rounded"
              />
            </Link>
            <button
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-md bg-[#F7F9FC] border border-[#E2E8F0] text-[#475569] hover:text-[#0A2E4D]"
            >
              <FaTimes size={13} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-3">
            <ul className="space-y-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-md text-[14px] transition-colors ${
                        active
                          ? "bg-[#EEF5FC] text-[#0A2E4D] font-semibold"
                          : "text-[#475569] hover:text-[#0A2E4D] hover:bg-[#F7F9FC] font-medium"
                      }`}
                    >
                      <span>{link.label}</span>
                      <FaChevronRight
                        size={10}
                        className={active ? "text-[#1463B8]" : "text-[#94A3B8]"}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="px-4 pb-5 pt-3 border-t border-[#E2E8F0] shrink-0 space-y-2">
            <Link
              href="/contact-us"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center w-full bg-[#F16336] hover:bg-[#D94E24] text-white px-4 py-2.5 rounded-md font-semibold text-[13.5px] transition-colors"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:9470352144"
              className="flex items-center justify-center gap-2 w-full border border-[#E2E8F0] bg-[#F7F9FC] hover:bg-[#EEF5FC] text-[#0A2E4D] px-4 py-2.5 rounded-md font-medium text-[13.5px] transition-colors tabular-nums"
            >
              <FaPhone size={12} className="text-[#1463B8]" /> Call 9470352144
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
