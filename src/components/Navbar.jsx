"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/ranchi", label: "Ranchi" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact-us", label: "Contact Us" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  /* Close menu on route change */
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  /* Detect scroll to enhance navbar shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Prevent body scroll when menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`fixed w-full z-50 top-0 left-0 transition-all duration-350 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200/50 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
            : "bg-white/90 backdrop-blur-md border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* ── Logo ── */}
            <Link href="/" className="text-xl font-extrabold tracking-tight shrink-0 text-slate-900 hover:opacity-90 transition-opacity">
              San <span className="text-gradient font-black">Innovation</span>
            </Link>

            {/* ── Desktop Links ── */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-lg text-[13px] font-medium tracking-wide transition-colors group ${
                    pathname === link.href
                      ? "text-slate-950 font-semibold"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {link.label}
                  {/* Active underline */}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-blue-600 transition-all duration-300 ${
                      pathname === link.href
                        ? "w-[calc(100%-24px)] opacity-100"
                        : "w-0 opacity-0 group-hover:w-[calc(100%-24px)] group-hover:opacity-100"
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* ── Desktop CTA ── */}
            <div className="hidden lg:block">
              <Link
                href="/contact-us"
                className="bg-slate-950 hover:bg-slate-800 text-white px-4 py-2 rounded-full font-semibold transition-all duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] text-[13px]"
              >
                Get a Quote
              </Link>
            </div>

            {/* ── Hamburger Button (mobile/tablet) ── */}
            <button
              id="mobile-menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden flex flex-col justify-center items-center w-10 h-10 rounded-xl border border-slate-200/80 bg-slate-50/80 hover:bg-slate-100 transition-all duration-300 gap-1.25 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <span
                className={`block w-4.5 h-0.5 bg-slate-800 rounded-full transition-all duration-300 origin-center ${
                  menuOpen ? "rotate-45 translate-y-1.25" : ""
                }`}
              />
              <span
                className={`block w-4.5 h-0.5 bg-slate-800 rounded-full transition-all duration-300 ${
                  menuOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`block w-4.5 h-0.5 bg-slate-800 rounded-full transition-all duration-300 origin-center ${
                  menuOpen ? "-rotate-45 -translate-y-1.25" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Menu Overlay ── */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs"
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer */}
        <aside
          className={`absolute top-0 right-0 h-full w-[min(300px,85vw)] bg-white border-l border-slate-100 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between px-5 h-16 border-b border-slate-100 shrink-0">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-slate-900"
              onClick={() => setMenuOpen(false)}
            >
              San <span className="text-gradient">Innovation</span>
            </Link>
            <button
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors text-slate-500 hover:text-slate-800 text-sm font-medium"
            >
              ✕
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="space-y-1">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`group flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-medium transition-all duration-200 ${
                      pathname === link.href
                        ? "bg-blue-50 text-blue-600 font-semibold border border-blue-100/50"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <span className={`inline-flex h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                      pathname === link.href ? "bg-blue-500" : "bg-slate-300 group-hover:bg-slate-500"
                    }`} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Drawer footer CTA */}
          <div className="px-4 pb-6 pt-4 border-t border-slate-100 shrink-0 space-y-2">
            <Link
              href="/contact-us"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center bg-slate-950 hover:bg-slate-800 text-white px-5 py-3 rounded-full font-semibold transition-all shadow-md text-xs"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:9470352144"
              className="flex items-center justify-center gap-2 w-full text-center border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 px-5 py-3 rounded-full font-semibold transition-all text-xs"
            >
              📞 Call 9470352144
            </a>
          </div>

        </aside>
      </div>
    </>
  );
}
