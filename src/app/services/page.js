export const metadata = {
  title: "Digital Marketing Services in Ranchi | Best Digital Marketing Services",
  description:
    "Explore our comprehensive Digital Marketing Services in Ranchi. From SEO and PPC to UGC Videos, we have the strategies to scale your business.",
};

import Link from "next/link";
import {
  FaArrowRight,
  FaSearch,
  FaBullseye,
  FaVideo,
  FaCheckCircle,
  FaPhone,
} from "react-icons/fa";
import { MdTrendingUp } from "react-icons/md";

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
    desc: "Authentic, high-converting User Generated Content for Meta. The human element required to build T-E-A-T.",
    startingPrice: "₹12,000",
    points: [
      "Creator-sourced performance video content",
      "Meta-ready vertical ad formats",
      "Testing hooks, captions, and thumbnails",
    ],
  },
];

const pricingTiers = [
  {
    category: "SEO",
    plans: [
      { name: "Starter", price: "₹8,000", badge: null },
      { name: "Growth", price: "₹15,000", badge: "Most Popular" },
      { name: "Pro", price: "₹20,000", badge: null },
      { name: "Enterprise", price: "₹30,000", badge: "Best Value" },
    ],
  },
  {
    category: "Google Ads / PPC",
    plans: [
      { name: "Essentials", price: "₹10,000", badge: null },
      { name: "Performance", price: "₹18,000", badge: "Most Popular" },
      { name: "Domination", price: "₹30,000", badge: "Best ROI" },
    ],
  },
  {
    category: "UGC Video",
    plans: [
      { name: "Basic", price: "₹12,000", badge: null },
      { name: "Growth", price: "₹22,000", badge: "Most Popular" },
      { name: "Scale", price: "₹40,000", badge: "Max Impact" },
    ],
  },
];

const reasons = [
  {
    title: "Local expertise, national-level systems",
    desc: "We blend Jharkhand market knowledge with modern digital processes so your campaigns hit the right audience quickly.",
  },
  {
    title: "Clear ROI focus",
    desc: "Every strategy is built around conversions, not vanity metrics, with performance reporting that keeps you aligned.",
  },
  {
    title: "Responsive teams and faster launches",
    desc: "A smaller, experienced team means faster onboarding, quicker campaign setups, and tighter ongoing optimisation.",
  },
];

const processCards = [
  { title: "Plan", text: "Start with a clear strategy so every campaign begins with measurable goals and a tight roadmap." },
  { title: "Launch", text: "Deploy campaigns quickly with data-backed ads, SEO fixes, and creator-led content built for conversion." },
  { title: "Improve", text: "Iterate with weekly insights, tests, and optimization to keep performance moving in the right direction." },
];

export default function ServicesHub() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto space-y-4">

        {/* ── HERO ── */}
        <section className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 text-blue-400 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-[5px] mb-5">
                Our Services
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4">
                Performance-led digital marketing for Jharkhand brands that need{" "}
                <span className="text-blue-500">measurable growth.</span>
              </h1>
              <p className="text-[13px] text-gray-400 leading-relaxed">
                A compact suite of services built to win attention, convert demand, and scale revenue through SEO, PPC, and UGC video.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {["Lead-focused campaigns", "Local market intelligence", "Clear monthly reporting", "Fast launch-ready execution"].map((item) => (
                <div key={item} className="rounded-[5px] border border-white/8 bg-[#111] p-4 text-[12px] text-gray-400 flex items-start gap-2">
                  <FaCheckCircle size={11} className="text-blue-500 mt-0.5 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SERVICE CARDS ── */}
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.href}
                href={s.href}
                className="group rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6 hover:border-blue-600/40 hover:bg-[#111] transition-all duration-300 hover:-translate-y-0.5 flex flex-col"
              >
                <div className="w-10 h-10 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-blue-500" />
                </div>
                <h2 className="text-[16px] font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">{s.title}</h2>
                <p className="text-[12px] leading-relaxed text-gray-500 mb-4 flex-1">{s.desc}</p>
                <ul className="space-y-2 text-[12px] text-gray-400 mb-5">
                  {s.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-4 text-[11px]">
                  <span className="text-gray-600 uppercase tracking-[0.18em]">Starting price</span>
                  <span className="rounded-[5px] bg-[#111] border border-white/8 px-3 py-1.5 text-[12px] font-semibold text-white">{s.startingPrice} / month</span>
                </div>
              </Link>
            );
          })}
        </section>

        {/* ── WHY US ── */}
        <section className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-5">Why San Innovation is the better choice</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-[5px] border border-white/8 bg-[#111] p-5 hover:border-blue-600/30 transition-all">
                <p className="font-semibold text-white text-[13px] mb-2">{r.title}</p>
                <p className="text-[12px] leading-relaxed text-gray-500">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── PRICING OVERVIEW ── */}
        <section className="space-y-4">
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-3">Pricing Simplified</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Compact pricing plans for every growth stage</h2>
            <p className="mt-3 text-[13px] text-gray-400 max-w-2xl mx-auto">Choose the service that matches your goals and budget, with transparent deliverables and predictable monthly support.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div key={tier.category} className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-500 mb-4">{tier.category}</p>
                <div className="space-y-2">
                  {tier.plans.map((plan) => (
                    <div key={plan.name} className="flex items-center justify-between rounded-[5px] border border-white/8 bg-[#111] px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] font-medium text-white">{plan.name}</span>
                        {plan.badge && (
                          <span className="text-[9px] font-bold uppercase tracking-wider text-blue-400 bg-blue-600/10 border border-blue-600/20 px-1.5 py-0.5 rounded-[3px]">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-[13px] font-bold text-white">{plan.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-[11px] text-gray-600">* Prices exclude GST. Custom packages available on request.</p>
        </section>

        {/* ── PROCESS ── */}
        <section className="grid gap-3 md:grid-cols-3">
          {processCards.map((item) => (
            <div key={item.title} className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6 hover:border-blue-600/30 transition-all">
              <div className="w-8 h-8 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center mb-4">
                <MdTrendingUp size={14} className="text-blue-500" />
              </div>
              <h3 className="text-[15px] font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-[12px] leading-relaxed text-gray-500">{item.text}</p>
            </div>
          ))}
        </section>

        {/* ── CTA ── */}
        <section className="rounded-[5px] border border-blue-600/30 bg-blue-600/5 p-8 text-center">
          <h2 className="text-xl md:text-3xl font-bold mb-3 text-white">Need a tailored blend of services?</h2>
          <p className="max-w-2xl mx-auto text-gray-400 mb-6 text-[13px]">If you want a custom package that combines the right mix of SEO, PPC, and UGC, we'll design it around your revenue goals and market opportunity.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact-us" className="inline-flex items-center justify-center gap-2 rounded-[5px] bg-blue-600 hover:bg-blue-700 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all">
              Contact Us <FaArrowRight size={11} />
            </Link>
            <a href="tel:9470352144" className="inline-flex items-center justify-center gap-2 rounded-[5px] border border-white/10 bg-white/5 hover:bg-white/10 px-8 py-3.5 text-sm font-semibold text-white transition-all">
              <FaPhone size={12} className="text-blue-500" /> Call: 9470352144
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
