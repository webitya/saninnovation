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
        className={`fixed w-full z-50 top-0 left-0 transition-all duration-300 ${
          scrolled
            ? "glass border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
            : "glass border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* ── Logo ── */}
            <Link href="/" className="text-2xl font-bold tracking-tighter flex-shrink-0">
              San <span className="text-gradient">Innovation</span>
            </Link>

            {/* ── Desktop Links ── */}
            <div className="hidden lg:flex items-baseline space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 rounded-md text-sm font-medium transition-colors group ${
                    pathname === link.href
                      ? "text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.label}
                  {/* Active underline */}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ${
                      pathname === link.href
                        ? "w-4/5 opacity-100"
                        : "w-0 opacity-0 group-hover:w-4/5 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* ── Desktop CTA ── */}
            <div className="hidden lg:block">
              <Link
                href="/contact-us"
                className="bg-accent hover:bg-blue-600 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-[0_0_15px_rgba(59,130,246,0.5)] hover:shadow-[0_0_25px_rgba(59,130,246,0.7)] text-sm"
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
              className="lg:hidden flex flex-col justify-center items-center w-10 h-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors gap-[5px] focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <span
                className={`block w-5 h-[2px] bg-white rounded-full transition-all duration-300 origin-center ${
                  menuOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`block w-5 h-[2px] bg-white rounded-full transition-all duration-300 ${
                  menuOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`block w-5 h-[2px] bg-white rounded-full transition-all duration-300 origin-center ${
                  menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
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
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer */}
        <aside
          className={`absolute top-0 right-0 h-full w-[min(320px,90vw)] bg-[#0a0a0a] border-l border-white/10 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between px-6 h-20 border-b border-white/10 flex-shrink-0">
            <Link
              href="/"
              className="text-xl font-bold tracking-tighter"
              onClick={() => setMenuOpen(false)}
            >
              San <span className="text-gradient">Innovation</span>
            </Link>
            <button
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex-1 overflow-y-auto px-4 py-6">
            <ul className="space-y-1">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-200 ${
                      pathname === link.href
                        ? "bg-accent/15 text-white border border-accent/30"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                    style={{ animationDelay: `${i * 40}ms` }}
                  >
                    <span className="text-lg">
                      {link.href === "/" && "🏠"}
                      {link.href === "/about-us" && "👥"}
                      {link.href === "/services" && "⚡"}
                      {link.href === "/ranchi" && "📍"}
                      {link.href === "/faq" && "❓"}
                      {link.href === "/contact-us" && "✉️"}
                    </span>
                    {link.label}
                    {pathname === link.href && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Drawer footer CTA */}
          <div className="px-4 pb-8 pt-4 border-t border-white/10 flex-shrink-0 space-y-3">
            <Link
              href="/contact-us"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 text-white px-6 py-3.5 rounded-full font-semibold transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] text-sm"
            >
              Get a Free Quote →
            </Link>
            <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
              <a href="tel:9470352144" className="hover:text-accent transition-colors">
                📞 9470352144
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
