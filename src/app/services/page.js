export const metadata = {
  title: "Digital Marketing Services in Ranchi | Best Digital Marketing Services",
  description:
    "Explore our comprehensive Digital Marketing Services in Ranchi. From SEO and PPC to UGC Videos, we have the strategies to scale your business.",
};

import Link from "next/link";
import {
  FaSearch,
  FaBullseye,
  FaVideo,
  FaDesktop,
} from "react-icons/fa";

const services = [
  {
    href: "/services/seo-services",
    icon: FaSearch,
    title: "SEO Services",
    desc: "Technical SEO Experts providing On-Page, Off-Page, and Content Entity Optimization to secure sustainable organic growth.",
    startingPrice: "₹8,000",
    points: [
      "Technical SEO audit & fixes",
      "Content entity authority growth",
      "Local search visibility for Ranchi brands",
    ],
  },
  {
    href: "/services/google-ads-ppc",
    icon: FaBullseye,
    title: "Google Ads & PPC",
    desc: "Immediate customer acquisition capturing high-intent users actively searching for your service right now.",
    startingPrice: "₹10,000",
    points: [
      "Search & remarketing campaign setup",
      "Conversion tracking and landing page alignment",
      "Bid optimisation for better ROAS",
    ],
  },
  {
    href: "/services/ugc-video-services",
    icon: FaVideo,
    title: "UGC Video Services",
    desc: "Authentic, high-converting User Generated Content for Meta. The human element required to build E-E-A-T.",
    startingPrice: "₹12,000",
    points: [
      "Creator-sourced performance video content",
      "Meta-ready vertical ad formats",
      "Testing hooks, captions, and thumbnails",
    ],
  },
  {
    href: "/contact-us",
    icon: FaDesktop,
    title: "Website Development",
    desc: "Secure, high-performance, and speed-optimized responsive website engineering built to convert traffic into customers.",
    startingPrice: "₹15,000",
    points: [
      "Mobile-first responsive design",
      "Core Web Vitals speed optimization",
      "SEO semantic structure integration",
    ],
  },
];

export default function ServicesHub() {
  return (
    <div className="w-full bg-[#fafafa] min-h-[85vh] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* ── Header (Simple and text only, no boxed cards) ── */}
        <div className="pb-6 border-b border-gray-200 text-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight font-bold">
            Our Services <span className="text-gray-500 font-medium text-sm sm:text-base ml-1.5">(Performance-driven growth solutions)</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl mx-auto leading-relaxed">
            Explore our core marketing and development systems designed to scale your brand, improve customer acquisition, and capture organic demand.
          </p>
        </div>

        {/* ── SERVICE CARDS (4 cards per row, card effects only here) ── */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.href}
                href={s.href}
                className="group rounded-sm border border-gray-200 bg-white p-5 hover:border-blue-500/30 hover:shadow-md shadow-sm transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center mb-4 shadow-sm">
                    <Icon size={14} className="text-blue-600" />
                  </div>
                  <h2 className="text-sm font-bold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">{s.title}</h2>
                  <p className="text-[11px] leading-relaxed text-gray-500 mb-4">{s.desc}</p>
                  <ul className="space-y-1.5 text-[11px] text-gray-600 mb-5">
                    {s.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-600 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-4 text-[10px]">
                  <span className="text-gray-400 uppercase tracking-wider font-bold">Starting price</span>
                  <span className="rounded-sm bg-gray-50 border border-gray-200 px-2.5 py-1 text-[11px] font-bold text-gray-800 shadow-sm">{s.startingPrice}</span>
                </div>
              </Link>
            );
          })}
        </section>

        {/* ── WHY US (Plain text layout, no cards) ── */}
        <div className="pt-8 border-t border-gray-200">
          <h2 className="text-md font-bold text-gray-900 mb-5 font-bold">Why Partner With San Innovation</h2>
          <div className="grid gap-6 sm:grid-cols-3 text-[11px] leading-relaxed">
            <div>
              <p className="font-bold text-gray-900 mb-1">Local Expertise, National Systems</p>
              <p className="text-gray-500">We blend deep Jharkhand market insights with standard search optimization processes so campaigns launch quickly and correctly.</p>
            </div>
            <div>
              <p className="font-bold text-gray-900 mb-1">Clear ROI Focus</p>
              <p className="text-gray-500">Every campaign milestone is aligned directly with customer acquisition metrics and conversion actions, not vanity metrics.</p>
            </div>
            <div>
              <p className="font-bold text-gray-900 mb-1">Direct Developer Access</p>
              <p className="text-gray-500">Work directly with the digital coordinators executing your campaigns, ensuring fast turnarounds and direct communication.</p>
            </div>
          </div>
        </div>

        {/* ── CTA (Text and actions only, no box) ── */}
        <div className="text-center pt-8 border-t border-gray-150">
          <h2 className="text-md font-bold text-gray-900 mb-1 font-bold">Need a custom digital strategy?</h2>
          <p className="text-xs text-gray-500 max-w-md mx-auto mb-5 leading-relaxed">
            Let's discuss your marketing budget and design a bespoke roadmap built around your business goals.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:shadow-md cursor-pointer"
            >
              Book a Consultation
            </Link>
            <a
              href="tel:9470352144"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-gray-200 bg-white hover:bg-gray-50 px-5 py-2.5 text-xs font-bold text-gray-700 shadow-sm transition cursor-pointer"
            >
              Call 9470352144
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
