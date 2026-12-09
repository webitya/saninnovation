import Link from "next/link";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

const serviceLinks = [
  { href: "/services", label: "All Services" },
  { href: "/services/seo-services", label: "SEO Services" },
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
    <footer className="bg-[#061A2C] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link href="/" className="inline-block bg-white rounded-md p-1.5">
              <img
                src="/saninnovationlogo.jpeg"
                alt="San Innovation Logo"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-[#CBD5E1] text-[14px] leading-relaxed max-w-sm">
              A Ranchi-born, performance-driven digital agency helping businesses across Jharkhand and India turn search, paid ads, and content into measurable revenue.
            </p>
            <div className="space-y-3 text-[13.5px] pt-1">
              <a
                href="tel:9470352144"
                className="flex items-center gap-3 text-[#CBD5E1] hover:text-white transition-colors tabular-nums"
              >
                <FaPhone size={12} className="text-[#F16336] shrink-0" />
                +91 9470352144
              </a>
              <a
                href="mailto:info@saninnovation.in"
                className="flex items-center gap-3 text-[#CBD5E1] hover:text-white transition-colors"
              >
                <FaEnvelope size={12} className="text-[#F16336] shrink-0" />
                info@saninnovation.in
              </a>
              <div className="flex items-center gap-3 text-[#CBD5E1]">
                <FaMapMarkerAlt size={12} className="text-[#F16336] shrink-0" />
                Ranchi, Jharkhand 834001, India
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#F16336] hover:text-white transition-colors"
              >
                Schedule a Strategy Call <FaArrowRight size={11} />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[13px] font-semibold mb-4 text-white tracking-wide">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13.5px] text-[#CBD5E1] hover:text-white transition-colors block"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[13px] font-semibold mb-4 text-white tracking-wide">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13.5px] text-[#CBD5E1] hover:text-white transition-colors block"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-[13px] font-semibold mb-4 text-white tracking-wide">
              Legal & Policies
            </h3>
            <ul className="space-y-3">
              {policyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13.5px] text-[#CBD5E1] hover:text-white transition-colors block"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#94A3B8] text-[13px]">
          <p>© {new Date().getFullYear()} San Innovation Eservice Pvt. Ltd. All rights reserved.</p>
          <p>Ranchi, Jharkhand · India</p>
        </div>
      </div>
    </footer>
  );
}
