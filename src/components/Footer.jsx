import Link from "next/link";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

const serviceLinks = [
  { href: "/services/seo-services", label: "SEO Services" },
  { href: "/services/google-ads-ppc", label: "Google Ads & PPC" },
  { href: "/services/ugc-video-services", label: "UGC Video Services" },
];

const companyLinks = [
  { href: "/about-us", label: "About Us" },
  { href: "/ranchi", label: "Local Agency in Ranchi" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact-us", label: "Contact Us" },
];

const policyLinks = [
  { href: "/shipping-policy", label: "Shipping Policy" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/cancellation-returns", label: "Cancellation & Returns" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/8 text-white">
      {/* ── CTA Banner ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-0">
        <div className="bg-blue-600 rounded-[5px] p-8 md:p-10 mb-12">
          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-blue-200 mb-2 font-semibold">
                Ready for measurable growth?
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                Start your next digital campaign with clarity and confidence.
              </h2>
              <p className="text-blue-100 mt-3 text-sm leading-relaxed max-w-2xl">
                Local expertise. Transparent reporting. A performance-driven team that helps your brand win online in Jharkhand and beyond.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-[5px] bg-white hover:bg-gray-100 px-6 py-3 text-[13px] font-bold text-blue-700 transition-all duration-200"
              >
                Book a Free Consultation <FaArrowRight size={11} />
              </Link>
              <a
                href="tel:9470352144"
                className="inline-flex items-center justify-center gap-2 rounded-[5px] border border-white/30 bg-white/10 hover:bg-white/20 px-6 py-3 text-[13px] font-bold text-white transition-all duration-200"
              >
                <FaPhone size={11} /> Call 9470352144
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Links Grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link
              href="/"
              className="text-[17px] font-extrabold tracking-tight block text-white hover:text-blue-400 transition-colors"
            >
              San <span className="text-blue-500">Innovation</span>
            </Link>
            <p className="text-gray-500 text-[13px] leading-relaxed max-w-sm">
              Performance-driven digital marketing for businesses in Ranchi and Jharkhand, built around measurable growth and local expertise.
            </p>
            <div className="space-y-2.5 text-[13px]">
              <a
                href="tel:9470352144"
                className="flex items-center gap-2.5 text-gray-400 hover:text-white transition-colors group"
              >
                <FaPhone size={12} className="text-blue-500 shrink-0" />
                9470352144
              </a>
              <a
                href="mailto:info@saninnovation.in"
                className="flex items-center gap-2.5 text-gray-400 hover:text-white transition-colors"
              >
                <FaEnvelope size={12} className="text-blue-500 shrink-0" />
                info@saninnovation.in
              </a>
              <div className="flex items-center gap-2.5 text-gray-400">
                <FaMapMarkerAlt size={12} className="text-blue-500 shrink-0" />
                Ranchi, Jharkhand, India
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[11px] font-bold mb-4 uppercase tracking-[0.2em] text-gray-500">
              Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13px] text-gray-400 hover:text-white hover:pl-1 transition-all duration-150 block font-medium"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[11px] font-bold mb-4 uppercase tracking-[0.2em] text-gray-500">
              Company
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13px] text-gray-400 hover:text-white hover:pl-1 transition-all duration-150 block font-medium"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-[11px] font-bold mb-4 uppercase tracking-[0.2em] text-gray-500">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {policyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13px] text-gray-400 hover:text-white hover:pl-1 transition-all duration-150 block font-medium"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3 text-gray-600 text-xs">
          <p>© {new Date().getFullYear()} San Innovation Eservice Pvt. Ltd. All rights reserved.</p>
          <p className="text-gray-700">Made in Ranchi, Jharkhand</p>
        </div>
      </div>
    </footer>
  );
}
