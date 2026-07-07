export const metadata = {
  title: "UGC Video Services: Authentic Content for High Conversions",
  description:
    "High-Converting UGC Video Services for Meta by San Innovation. Authenticity drives sales.",
};

import Link from "next/link";
import {
  FaVideo,
  FaArrowRight,
  FaCheckCircle,
  FaSearch,
  FaPen,
  FaChartLine,
  FaPhone,
  FaUsers,
} from "react-icons/fa";

const plans = [
  {
    name: "Basic",
    price: "₹12,000",
    priceLabel: "/ package",
    badge: null,
    ideal: "Test UGC for the first time",
    features: [
      "2 UGC Videos (30–60 sec)",
      "1 Creator Sourced & Vetted",
      "Performance Script Writing",
      "1 Revision Round",
      "Vertical Format (Reels)",
      "Raw + Edited Files Delivered",
      "7–10 Day Turnaround",
    ],
  },
  {
    name: "Growth",
    price: "₹22,000",
    priceLabel: "/ package",
    badge: "Most Popular",
    ideal: "For brands running active ad campaigns",
    features: [
      "5 UGC Videos (30–90 sec)",
      "3 Creators Sourced & Vetted",
      "Hook-Optimised Scripting",
      "2 Revision Rounds",
      "A/B Hook Variations",
      "Ad-Ready Formats (Meta)",
      "Subtitle Overlay Included",
      "Monthly Content Calendar",
    ],
  },
  {
    name: "Scale",
    price: "₹40,000",
    priceLabel: "/ package",
    badge: "Maximum Impact",
    ideal: "For high-budget, volume-driven brands",
    features: [
      "10 UGC Videos (30–120 sec)",
      "5+ Creators Sourced & Vetted",
      "Advanced Performance Scripts",
      "Unlimited Revisions",
      "Multi-Platform Formats",
      "Iterative Testing & Optimisation",
      "Dedicated Project Manager",
      "Priority Turnaround (7 days)",
      "Perpetual Usage Rights",
    ],
  },
];

const offerings = [
  {
    icon: FaSearch,
    title: "1. Creator Sourcing & Vetting",
    desc: "We find and vet creators who match your brand personality, audience, and product category.",
  },
  {
    icon: FaPen,
    title: "2. Performance Scripting",
    desc: "Hook-optimised scripts designed to stop the scroll and drive conversions within the first 3 seconds.",
  },
  {
    icon: FaChartLine,
    title: "3. Ad Placement & Testing",
    desc: "We test multiple hooks, CTAs, and formats across Meta to find your winning creative.",
  },
];

const whyStats = [
  { value: "9.8×", label: "Higher Impact Than Brand Ads" },
  { value: "4.5×", label: "Click-Through Rate" },
  { value: "73%", label: "Higher Engagement" },
];

export default function UgcVideoServices() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto space-y-4">

        {/* ── HERO ── */}
        <section className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[400px] h-[300px] bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 text-blue-400 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-[5px] mb-5">
              <FaVideo size={10} /> UGC Video Services
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight text-white">
              Authenticity Drives Sales:{" "}
              <span className="text-blue-500">High-Converting UGC Video Services for Meta</span>
            </h1>
            <p className="text-[13px] text-gray-400 leading-relaxed">
              UGC Videos are authentic, creator-led videos that promote a product or service, delivering social proof that drastically outperforms polished studio ads on platforms like Meta and Instagram Reels.
            </p>
          </div>
        </section>

        {/* ── WHY UGC ── */}
        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6">
            <h2 className="text-[16px] font-bold text-white mb-3">Why UGC is Critical in the AI Era</h2>
            <p className="text-[13px] text-gray-400 leading-relaxed mb-5">
              The market demands authenticity. AI-generated content struggles to replicate human trust and emotion. UGC provides the crucial human element required to build T-E-A-T (Trustworthiness).
            </p>
            <div className="grid grid-cols-3 gap-3">
              {whyStats.map((s) => (
                <div key={s.label} className="rounded-[5px] border border-white/8 bg-[#111] p-3 text-center">
                  <p className="text-xl font-extrabold text-blue-400 mb-1">{s.value}</p>
                  <p className="text-[10px] text-gray-500 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6">
            <h2 className="text-[16px] font-bold text-white mb-4">Key Service Offerings</h2>
            <div className="space-y-3">
              {offerings.map((o) => {
                const Icon = o.icon;
                return (
                  <div key={o.title} className="flex gap-3 rounded-[5px] border border-white/8 bg-[#111] p-4 hover:border-blue-600/30 transition-all">
                    <div className="w-8 h-8 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center shrink-0">
                      <Icon size={13} className="text-blue-500" />
                    </div>
                    <div>
                      <h3 className="text-[13px] font-bold text-white mb-1">{o.title}</h3>
                      <p className="text-[12px] text-gray-500">{o.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── PRICING ── */}
        <section>
          <div className="text-center mb-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-3">UGC Pricing</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white">UGC Video Pricing Plans</h2>
            <p className="text-[13px] text-gray-400 mt-2 max-w-xl mx-auto">Authentic content that converts. All packages include creator sourcing, scripting, and ad-ready final deliverables.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-[5px] bg-[#0f0f0f] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#111] ${
                  plan.badge ? "border border-blue-600/40" : "border border-white/8"
                }`}
              >
                {plan.badge && (
                  <div className="absolute right-4 top-4 rounded-[5px] bg-blue-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                    {plan.badge}
                  </div>
                )}
                <div className="w-10 h-10 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center mb-4">
                  <FaVideo size={16} className="text-blue-500" />
                </div>
                <h3 className="text-[15px] font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-[11px] text-gray-600 mb-4">{plan.ideal}</p>
                <div className="flex items-end gap-1 mb-4">
                  <span className="text-2xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-[12px] text-gray-600 mb-0.5">{plan.priceLabel}</span>
                </div>
                <div className="h-px bg-white/8 mb-4" />
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-[12px] text-gray-400">
                      <FaCheckCircle size={11} className="text-blue-500 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact-us"
                  className="block w-full text-center py-2.5 rounded-[5px] text-[12px] font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all"
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-[11px] text-gray-600 mt-4">* All prices in INR. GST extra as applicable. Custom packages available.</p>
        </section>

        {/* ── CTA ── */}
        <section className="rounded-[5px] border border-blue-600/30 bg-blue-600/5 p-8 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-3 text-white">Ready to Go <span className="text-blue-500">Viral?</span></h2>
          <p className="text-[13px] text-gray-400 mb-6">Book a call and let's create UGC content that stops the scroll and drives real sales.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact-us" className="inline-flex items-center justify-center gap-2 rounded-[5px] bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all">
              Book a Free UGC Consultation <FaArrowRight size={11} />
            </Link>
            <a href="tel:9470352144" className="inline-flex items-center justify-center gap-2 rounded-[5px] border border-white/10 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all">
              <FaPhone size={12} className="text-blue-500" /> Call 9470352144
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
