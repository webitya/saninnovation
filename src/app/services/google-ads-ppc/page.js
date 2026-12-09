export const metadata = {
  title: "Google Ads & PPC Services | Pricing + 18% GST | San Innovation",
  description:
    "Drive immediate, high-intent traffic with our expert Google Ads & PPC Services. Transparent INR pricing with 18% GST billing.",
};

import Link from "next/link";
import {
  FaArrowRight,
  FaCheckCircle,
  FaChartBar,
  FaMousePointer,
  FaCog,
  FaPhone,
  FaCreditCard,
} from "react-icons/fa";
import { MdTrendingUp } from "react-icons/md";

const plans = [
  {
    name: "Essentials",
    basePrice: 10000,
    gstAmount: 1800,
    totalPrice: 11800,
    recommended: false,
    ideal: "Great for testing paid search channels",
    features: [
      "Google Search Ads Setup",
      "Up to 2 Campaigns",
      "50 Keywords Targeting",
      "Ad Copy A/B Testing",
      "Monthly Reporting",
      "Landing Page Recommendations",
      "Negative Keyword Refinement",
      "Budget: Up to ₹30K Ad Spend",
    ],
  },
  {
    name: "Performance",
    basePrice: 18000,
    gstAmount: 3240,
    totalPrice: 21240,
    recommended: true,
    ideal: "For businesses ready to scale conversions",
    features: [
      "Google Search + Display Ads",
      "Up to 5 Campaigns",
      "150 Keywords Targeting",
      "Competitor Bid Analysis",
      "Conversion Tracking Setup",
      "Bi-Weekly Optimisation",
      "Remarketing Campaigns",
      "Custom Landing Pages",
      "Budget: Up to ₹80K Ad Spend",
    ],
  },
  {
    name: "Domination",
    basePrice: 30000,
    gstAmount: 5400,
    totalPrice: 35400,
    recommended: false,
    ideal: "For market leaders & high-spend brands",
    features: [
      "Full Google Ads Suite",
      "Unlimited Campaigns",
      "300+ Keywords Targeting",
      "Shopping & YouTube Ads",
      "Advanced Audience Targeting",
      "Weekly Optimisation & Calls",
      "Custom Dashboard Access",
      "Dedicated PPC Manager",
      "A/B Landing Page Testing",
      "Budget: Up to ₹2L Ad Spend",
    ],
  },
];

const processSteps = [
  {
    step: "01",
    icon: FaChartBar,
    title: "Discovery & Audit",
    desc: "We audit historical spend, search terms, competitors, and funnel drop-offs before launching new campaigns.",
  },
  {
    step: "02",
    icon: FaCog,
    title: "Campaign Build",
    desc: "Tight keyword grouping, high-relevance ad copy, negative keyword lists, and conversion-tracked landing pages.",
  },
  {
    step: "03",
    icon: FaMousePointer,
    title: "Launch & Optimise",
    desc: "Continuous bid refinement, search-term pruning, and A/B headline tests to cut wasted spend and lower CPA.",
  },
  {
    step: "04",
    icon: MdTrendingUp,
    title: "Scale & Report",
    desc: "Transparent ROAS and cost-per-lead reporting—doubling down strictly on campaigns that drive profitable enquiries.",
  },
];

const statsData = [
  { value: "500+", label: "Campaigns Managed" },
  { value: "4.8×", label: "Average ROAS" },
  { value: "-35%", label: "Avg. CPA Reduction" },
];

export default function GoogleAdsPpc() {
  return (
    <div className="w-full bg-white">
      {/* 1. HERO (#FFFFFF) */}
      <section className="w-full bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0A2E4D] tracking-tight leading-[1.1] max-w-4xl">
            Targeted Growth With{" "}
            <span className="text-[#1463B8]">Google Ads &amp; PPC Services</span>
          </h1>
          <p className="text-[16px] sm:text-[17px] text-[#475569] leading-[1.65] mt-5 max-w-2xl">
            Capture high-intent customers actively searching for your services right now—with disciplined bidding, negative keyword hygiene, and transparent ROAS tracking.
          </p>

          <div className="flex flex-wrap gap-10 pt-8 mt-8 border-t border-[#E2E8F0]">
            {statsData.map((s) => (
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

      {/* 2. PPC PROCESS — Deep Navy (#0A2E4D) */}
      <section className="w-full bg-[#0A2E4D] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Our Four-Stage PPC Process
            </h2>
            <p className="text-[#CBD5E1] text-[15px] mt-3 max-w-xl mx-auto">
              Every rupee is tracked from keyword click to phone call or form conversion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="bg-white rounded-lg p-7 shadow-[0_16px_36px_rgba(6,26,44,0.28)]"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center">
                      <Icon size={16} />
                    </div>
                    <span className="text-2xl font-extrabold text-[#CBD5E1] tabular-nums">
                      {s.step}
                    </span>
                  </div>
                  <h3 className="text-[16px] font-bold text-[#0A2E4D] mb-2">{s.title}</h3>
                  <p className="text-[14px] text-[#475569] leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PPC PRICING (#F7F9FC Soft Slate) */}
      <section className="w-full bg-[#F7F9FC] py-20 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0A2E4D] tracking-tight">
              PPC Management Plans
            </h2>
            <p className="text-[#475569] text-[15px] mt-3 max-w-xl mx-auto">
              Simple, transparent pricing. GST charged extra at 18%. Ad spend is billed directly by Google to your account.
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
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h3
                      className={`text-[18px] font-bold ${
                        plan.recommended ? "text-white" : "text-[#0A2E4D]"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {plan.recommended && (
                      <span className="text-[12px] font-semibold text-[#F16336]">
                        Recommended
                      </span>
                    )}
                  </div>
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
                        + 18% GST / mo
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
                    `Google Ads & PPC (${plan.name})`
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
            * Management fee prices shown in INR with 18% GST calculation. Ad spend is billed directly by Google.
          </p>
        </div>
      </section>

      {/* 4. CTA (#FFFFFF) */}
      <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D]">
            Ready to Acquire High-Intent Customers?
          </h2>
          <p className="text-[#475569] text-[15px] leading-relaxed">
            Book a free Google Ads audit and uncover wasted spend or missed conversion opportunities in your account.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5 pt-2">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] px-7 py-3.5 text-[14.5px] font-semibold text-white transition-colors"
            >
              Get a Free PPC Audit <FaArrowRight size={12} />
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
