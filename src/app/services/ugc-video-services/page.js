export const metadata = {
  title: "UGC Video Services | Pricing + 18% GST | San Innovation",
  description:
    "High-Converting UGC Video Services for Meta by San Innovation. Transparent INR pricing with 18% GST billing and Razorpay checkout.",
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
  FaCreditCard,
} from "react-icons/fa";

const plans = [
  {
    name: "Basic",
    basePrice: 12000,
    gstAmount: 2160,
    totalPrice: 14160,
    recommended: false,
    ideal: "Test UGC creative for the first time",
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
    basePrice: 22000,
    gstAmount: 3960,
    totalPrice: 25960,
    recommended: true,
    ideal: "For brands running active Meta ad campaigns",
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
    basePrice: 40000,
    gstAmount: 7200,
    totalPrice: 47200,
    recommended: false,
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
    desc: "We source and vet authentic regional and pan-India creators who genuinely match your audience and product category.",
  },
  {
    icon: FaPen,
    title: "2. Performance Hook Scripting",
    desc: "Scroll-stopping scripts structured around real customer pain points and clear value hooks in the first 3 seconds.",
  },
  {
    icon: FaChartLine,
    title: "3. Ad Placement & Creative Testing",
    desc: "Multiple hook variations, clean captions, and iterative testing across Meta Reels and feeds to isolate winning creatives.",
  },
];

const whyStats = [
  { value: "9.8×", label: "Higher Impact Than Studio Ads" },
  { value: "4.5×", label: "Click-Through Rate Lift" },
  { value: "73%", label: "Higher Viewer Engagement" },
];

export default function UgcVideoServices() {
  return (
    <div className="w-full bg-white">
      {/* 1. HERO (#FFFFFF) */}
      <section className="w-full bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0A2E4D] tracking-tight leading-[1.1] max-w-4xl">
            Authenticity Drives Sales:{" "}
            <span className="text-[#1463B8]">High-Converting UGC Video Services</span>
          </h1>
          <p className="text-[16px] sm:text-[17px] text-[#475569] leading-[1.65] mt-5 max-w-2xl">
            User-Generated Content delivers relatable human proof that outperforms polished studio commercials across Instagram Reels, Facebook Feeds, and YouTube Shorts.
          </p>

          <div className="flex flex-wrap gap-10 pt-8 mt-8 border-t border-[#E2E8F0]">
            {whyStats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tabular-nums">
                  {s.value}
                </div>
                <div className="text-[13px] text-[#64748B] font-medium mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WHY UGC + OFFERINGS — Deep Navy (#0A2E4D) */}
      <section className="w-full bg-[#0A2E4D] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-5 text-white">
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              Why Human UGC Wins in the AI Era
            </h2>
            <p className="text-[#CBD5E1] text-[15px] leading-relaxed">
              Modern buyers scroll straight past generic AI graphics and overly scripted ads. Real faces, natural regional delivery, and honest product demonstrations provide the human trustworthiness (E-E-A-T) required to convert cold social audiences into paying customers.
            </p>
            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] px-6 py-3 text-[14px] font-semibold text-white transition-colors"
              >
                Request Sample Scripts <FaArrowRight size={11} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-4">
            {offerings.map((o) => {
              const Icon = o.icon;
              return (
                <div
                  key={o.title}
                  className="bg-white rounded-lg p-6 flex items-start gap-4 shadow-[0_14px_34px_rgba(6,26,44,0.24)]"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center shrink-0">
                    <Icon size={16} />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-bold text-[#0A2E4D] mb-1">{o.title}</h3>
                    <p className="text-[14px] text-[#475569] leading-relaxed">{o.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. UGC PRICING (#F7F9FC Soft Slate) */}
      <section className="w-full bg-[#F7F9FC] py-20 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0A2E4D] tracking-tight">
              UGC Video Packages
            </h2>
            <p className="text-[#475569] text-[15px] mt-3 max-w-xl mx-auto">
              Simple, transparent pricing. GST charged extra at 18%. Includes creator sourcing, scripting, and ad-ready vertical exports.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-lg p-7 flex flex-col justify-between ${
                  plan.recommended
                    ? "bg-[#0A2E4D] text-white shadow-[0_20px_44px_rgba(10,46,77,0.22)]"
                    : "bg-white text-[#0F172A] border border-[#E2E8F0] shadow-xs"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        plan.recommended
                          ? "bg-white/10 text-[#F16336]"
                          : "bg-[#EEF5FC] text-[#1463B8]"
                      }`}
                    >
                      <FaVideo size={16} />
                    </div>
                    {plan.recommended && (
                      <span className="text-[12px] font-semibold text-[#F16336]">
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3
                    className={`text-[18px] font-bold mb-1 ${
                      plan.recommended ? "text-white" : "text-[#0A2E4D]"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-[13px] mb-5 ${
                      plan.recommended ? "text-[#CBD5E1]" : "text-[#64748B]"
                    }`}
                  >
                    {plan.ideal}
                  </p>

                  <div className="mb-5">
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-3xl font-extrabold tabular-nums ${
                          plan.recommended ? "text-white" : "text-[#0A2E4D]"
                        }`}
                      >
                        ₹{plan.basePrice.toLocaleString("en-IN")}
                      </span>
                      <span
                        className={`text-[13px] font-semibold ${
                          plan.recommended ? "text-[#F16336]" : "text-[#1463B8]"
                        }`}
                      >
                        + 18% GST
                      </span>
                    </div>
                    <div
                      className={`text-[12.5px] mt-1 tabular-nums ${
                        plan.recommended ? "text-[#CBD5E1]" : "text-[#475569]"
                      }`}
                    >
                      GST @18%: ₹{plan.gstAmount.toLocaleString("en-IN")} | Total: ₹
                      {plan.totalPrice.toLocaleString("en-IN")}
                    </div>
                  </div>

                  <div
                    className={`h-px mb-5 ${
                      plan.recommended ? "bg-white/15" : "bg-[#E2E8F0]"
                    }`}
                  />

                  <ul className="space-y-3 mb-7">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-2.5 text-[13.5px] leading-snug ${
                          plan.recommended ? "text-[#E2E8F0]" : "text-[#475569]"
                        }`}
                      >
                        <FaCheckCircle
                          size={12}
                          className={`mt-1 shrink-0 ${
                            plan.recommended ? "text-[#F16336]" : "text-[#1463B8]"
                          }`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/pay-online?purpose=${encodeURIComponent(
                    `UGC Video Services (${plan.name})`
                  )}&base=${plan.basePrice}`}
                  className={`flex items-center justify-center gap-2 w-full text-center py-3 rounded-md text-[14px] font-semibold transition-colors ${
                    plan.recommended
                      ? "bg-[#F16336] hover:bg-[#D94E24] text-white"
                      : "bg-[#0A2E4D] hover:bg-[#1463B8] text-white"
                  }`}
                >
                  <FaCreditCard size={12} /> Pay ₹{plan.totalPrice.toLocaleString("en-IN")} (Incl. GST)
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-[12.5px] text-[#64748B] mt-6">
            * All prices in INR with 18% GST breakdown. Custom creator volume packages available.
          </p>
        </div>
      </section>

      {/* 4. CTA (#FFFFFF) */}
      <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D]">
            Ready to Launch Creator-Led Meta Ads?
          </h2>
          <p className="text-[#475569] text-[15px] leading-relaxed">
            Book a consultation and let us script and produce UGC videos that stop the scroll and drive measurable enquiries.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5 pt-2">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] px-7 py-3.5 text-[14.5px] font-semibold text-white transition-colors"
            >
              Book a UGC Consultation <FaArrowRight size={12} />
            </Link>
            <a
              href="tel:9470352144"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] px-6 py-3.5 text-[14.5px] font-semibold text-[#0A2E4D] transition-colors tabular-nums"
            >
              <FaPhone size={12} className="text-[#1463B8]" /> Call 9470352144
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
