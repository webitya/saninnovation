import Link from "next/link";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

const serviceLinks = [
  { href: "/services", label: "All Services" },
  { href: "/services/seo-services", label: "SEO, AEO & Website" },
  { href: "/services/google-ads-ppc", label: "Google Ads & PPC" },
  { href: "/services/ugc-video-services", label: "UGC Video Services" },
];

const companyLinks = [
  { href: "/about-us", label: "About Us" },
  { href: "/about-us/our-team", label: "Our Team" },
  { href: "/ranchi", label: "Local Agency in Ranchi" },
  { href: "/blog", label: "Blog & Insights" },
  { href: "/pay-online", label: "Pay Online" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact-us", label: "Contact Us" },
];

const policyLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/shipping-policy", label: "Shipping Policy" },
  { href: "/cancellation-returns", label: "Cancellation & Returns" },
];

export default function Footer() {
  return (
    <footer className="bg-grid-midnight text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-9">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block bg-white rounded-md p-1.5">
              <img
                src="/saninnovationlogo.jpeg"
                alt="San Innovation Logo"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-[#CBD5E1] text-[13.5px] leading-relaxed max-w-sm">
              A Ranchi-born, performance-driven digital agency helping businesses across Jharkhand and India turn search, paid ads, and content into measurable revenue.
            </p>
            <div className="space-y-2.5 text-[13px] pt-0.5">
              <a
                href="tel:9470352144"
                className="flex items-center gap-2.5 text-[#CBD5E1] hover:text-white transition-colors tabular-nums"
              >
                <FaPhone size={11} className="text-[#F16336] shrink-0" />
                +91 9470352144
              </a>
              <a
                href="mailto:info@saninnovation.in"
                className="flex items-center gap-2.5 text-[#CBD5E1] hover:text-white transition-colors"
              >
                <FaEnvelope size={11} className="text-[#F16336] shrink-0" />
                info@saninnovation.in
              </a>
              <div className="flex items-center gap-2.5 text-[#CBD5E1]">
                <FaMapMarkerAlt size={11} className="text-[#F16336] shrink-0" />
                Ranchi, Jharkhand 834001, India
              </div>
            </div>
            <div className="pt-1">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#F16336] hover:text-white transition-colors"
              >
                Schedule a Strategy Call <FaArrowRight size={10} />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[13px] font-semibold mb-3.5 text-white tracking-wide">
              Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13px] text-[#CBD5E1] hover:text-white transition-colors block"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[13px] font-semibold mb-3.5 text-white tracking-wide">
              Company
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13px] text-[#CBD5E1] hover:text-white transition-colors block"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-[13px] font-semibold mb-3.5 text-white tracking-wide">
              Legal &amp; Policies
            </h3>
            <ul className="space-y-2.5">
              {policyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13px] text-[#CBD5E1] hover:text-white transition-colors block"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-9 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[#94A3B8] text-[12.5px]">
          <p>© {new Date().getFullYear()} San Innovation Eservice Pvt. Ltd. All rights reserved.</p>
          <p>Ranchi, Jharkhand · India</p>
        </div>
      </div>
    </footer>
  );
}
