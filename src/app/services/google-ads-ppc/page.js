export const metadata = {
  title: "Google Ads & PPC Services | Best PPC Company India",
  description:
    "Drive immediate, high-intent traffic with our expert Google Ads & PPC Services. We are the Best PPC Company in India.",
};

import Link from "next/link";
import {
  FaBullseye,
  FaArrowRight,
  FaCheckCircle,
  FaChartBar,
  FaMousePointer,
  FaCog,
  FaPhone,
} from "react-icons/fa";
import { MdTrendingUp } from "react-icons/md";

const plans = [
  {
    name: "Essentials",
    price: "₹10,000",
    badge: null,
    ideal: "Great for testing paid channels",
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
    price: "₹18,000",
    badge: "Most Popular",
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
    price: "₹30,000",
    badge: "Best ROI",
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
    desc: "We analyse your business, competitors, and target audience to craft a data-backed PPC strategy.",
  },
  {
    step: "02",
    icon: FaCog,
    title: "Campaign Build",
    desc: "Precision keyword targeting, compelling ad copy, and optimised landing pages to maximise your Quality Score.",
  },
  {
    step: "03",
    icon: FaMousePointer,
    title: "Launch & Optimise",
    desc: "Continuous bid management, A/B testing, and negative keyword refinement to reduce CPA and boost conversions.",
  },
  {
    step: "04",
    icon: MdTrendingUp,
    title: "Scale & Report",
    desc: "Transparent dashboards with real-time data. We scale what works and cut what doesn't — pure performance.",
  },
];

const statsData = [
  { value: "500+", label: "Campaigns Managed" },
  { value: "4.8×", label: "Average ROAS" },
  { value: "-35%", label: "Avg. CPA Reduction" },
];

export default function GoogleAdsPpc() {
  return (
    <div className="w-full bg-[#fafafa] min-h-[80vh] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* ── HERO ── */}
        <section className="rounded-sm border border-gray-200 bg-white p-6 md:p-10 relative overflow-hidden shadow-md">
          <div className="relative z-10">
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight text-gray-900 max-w-3xl">
              Targeted Growth with{" "}
              <span className="text-blue-600">Google Ads & PPC Services</span>
            </h1>
            <p className="text-[13px] text-gray-600 leading-relaxed mb-8 max-w-2xl">
              Capture high-intent users actively searching for your services. As a leading PPC company in India, we deliver campaigns engineered for maximum ROI.
            </p>
            <div className="flex flex-wrap gap-8">
              {statsData.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-black text-gray-900">{s.value}</div>
                  <div className="text-[11px] text-gray-500 font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section className="space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">
            Our <span className="text-blue-600">PPC Process</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.step} className="rounded-sm border border-gray-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center shadow-sm">
                      <Icon size={14} className="text-blue-600" />
                    </div>
                    <span className="text-3xl font-black text-gray-200 leading-none">{s.step}</span>
                  </div>
                  <h3 className="text-[13px] font-bold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-[12px] text-gray-500 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── PRICING ── */}
        <section className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">PPC Pricing Plans</h2>
            <p className="text-[13px] text-gray-500 mt-2 max-w-xl mx-auto">Management fees only — ad spend is billed directly by Google. All plans include conversion tracking, A/B testing, and data-driven optimisation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-sm bg-white p-6 border shadow-sm ${
                  plan.badge ? "border-blue-600/50" : "border-gray-200"
                }`}
              >
                {plan.badge && (
                  <div className="absolute right-4 top-4 rounded-sm bg-blue-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
                    {plan.badge}
                  </div>
                )}
                <h3 className="text-[15px] font-bold text-gray-900 mb-1">{plan.name}</h3>
                <p className="text-[11px] text-gray-400 mb-4">{plan.ideal}</p>
                <div className="flex items-end gap-1 mb-4">
                  <span className="text-2xl font-extrabold text-gray-900">{plan.price}</span>
                  <span className="text-[12px] text-gray-500 mb-0.5">/ month</span>
                </div>
                <div className="h-px bg-gray-100 mb-4" />
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-[12px] text-gray-600">
                      <FaCheckCircle size={11} className="text-blue-600 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact-us"
                  className="block w-full text-center py-2.5 rounded-sm text-[12px] font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition"
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-[11px] text-gray-500 mt-4">* All prices in INR. GST extra. Ad spend billed directly by Google.</p>
        </section>

        {/* ── CTA ── */}
        <section className="rounded-sm border border-gray-200 bg-white p-8 text-center shadow-lg">
          <h2 className="text-xl md:text-2xl font-bold mb-3 text-gray-900 font-bold">Ready to Acquire Customers <span className="text-blue-600">Instantly?</span></h2>
          <p className="text-[13px] text-gray-600 mb-6 leading-relaxed">Book a free PPC audit and discover how much ROI you're leaving on the table.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact-us" className="inline-flex items-center justify-center gap-2 rounded-sm bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:shadow-md">
              Get a Free PPC Audit <FaArrowRight size={11} />
            </Link>
            <a href="tel:9470352144" className="inline-flex items-center justify-center gap-2 rounded-sm border border-gray-200 bg-white hover:bg-gray-50 px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm transition">
              Call 9470352144
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
