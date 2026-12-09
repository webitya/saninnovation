export const metadata = {
  title: "AEO + GEO + SEO + Google Maps & Website Packages | San Innovation",
  description:
    "Complete 1-Year SEO Package (₹24,000 + 18% GST) and SEO + Informative Website Package (₹28,000 + 18% GST) with Google Maps Ranking and AI-Powered Google Review QR.",
};

import Link from "next/link";
import {
  FaArrowRight,
  FaCheckCircle,
  FaLink,
  FaCode,
  FaPhone,
  FaCreditCard,
  FaMapMarkerAlt,
  FaQrcode,
} from "react-icons/fa";
import { MdAutoGraph } from "react-icons/md";

const annualPackages = [
  {
    name: "SEO Package",
    subtitle: "Complete 1-Year Service Package",
    basePrice: 24000,
    gstAmount: 4320,
    totalPrice: 28320,
    recommended: false,
    purposeParam: "SEO Package (1-Year)",
    features: [
      "SEO Optimization",
      "GEO Optimization",
      "On-Page SEO",
      "Off-Page SEO",
      "Google Maps Ranking",
      "Google Map Post",
      "5–15 Keywords",
      "AEO Optimization",
      "Keyword Research",
      "Technical SEO",
      "Google Business Profile",
      "AI Search Optimization",
      "1000+ Backlinks",
      "AI-Powered Google Review QR",
    ],
  },
  {
    name: "SEO + Website",
    subtitle: "Package + Informative Website",
    basePrice: 28000,
    gstAmount: 5040,
    totalPrice: 33040,
    recommended: true,
    purposeParam: "SEO + Website Package",
    features: [
      "Everything in the SEO Package",
      "Google Maps ranking included",
      "AI-Powered Google Review QR included",
      "Informative business website",
      "Mobile-friendly, fast-loading design",
      "SEO-ready page structure",
      "Clear service and contact pages",
      "Built to work with your ongoing SEO",
    ],
  },
];

const monthlyPlans = [
  {
    name: "Starter",
    basePrice: 8000,
    gstAmount: 1440,
    totalPrice: 9440,
    ideal: "Ideal for startups & local businesses",
    features: [
      "2 SEO-Optimised Blogs",
      "300 High-Quality Backlinks",
      "Google Business Profile Setup",
      "Monthly Performance Report",
      "Basic Keyword Research & On-Page SEO",
    ],
  },
  {
    name: "Growth",
    basePrice: 15000,
    gstAmount: 2700,
    totalPrice: 17700,
    ideal: "For growing brands scaling search",
    features: [
      "4 SEO-Optimised Blogs",
      "400 Premium Backlinks",
      "20+ Target Keywords",
      "GBP Optimisation & Local Citations",
      "Technical SEO Audit & Bi-Weekly Reports",
    ],
  },
  {
    name: "Pro",
    basePrice: 20000,
    gstAmount: 3600,
    totalPrice: 23600,
    ideal: "For established businesses scaling fast",
    features: [
      "8 SEO-Optimised Blogs",
      "500 Authority Backlinks",
      "30+ Target Keywords & Schema Markup",
      "GBP Management & Google Map Posts",
      "Weekly Reporting & Strategy Calls",
    ],
  },
  {
    name: "Enterprise",
    basePrice: 30000,
    gstAmount: 5400,
    totalPrice: 35400,
    ideal: "For multi-location & enterprise brands",
    features: [
      "10 SEO-Optimised Blogs",
      "700 Premium Backlinks & PR",
      "40+ Target Keywords & Full AEO/GEO",
      "Dedicated Account Manager",
      "Competitor Tracking & Priority Support",
    ],
  },
];

const pillars = [
  {
    num: "01",
    icon: FaCode,
    title: "Technical SEO & AEO Foundation",
    desc: "Core Web Vitals under 2.5s LCP, clean semantic structure, and Answer Engine Optimization (AEO) built for Google SERPs and featured answers.",
  },
  {
    num: "02",
    icon: MdAutoGraph,
    title: "GEO & AI Search Visibility",
    desc: "Generative Engine Optimization (GEO), entity signals, and structured authority content so ChatGPT and Google AI Overviews cite your business.",
  },
  {
    num: "03",
    icon: FaMapMarkerAlt,
    title: "Google Maps & AI Review QR",
    desc: "Google Business Profile optimization, regular Map Posts, and an AI-Powered Google Review QR standee/system to earn authentic customer reviews faster.",
  },
  {
    num: "04",
    icon: FaLink,
    title: "Off-Page Authority & 1000+ Backlinks",
    desc: "High-trust local citations, clean contextual backlinks, and regional authority signals that sustain rankings across Jharkhand and India.",
  },
];

const stats = [
  { value: "+340%", label: "Avg. organic traffic growth" },
  { value: "5+", label: "Years of SEO expertise" },
  { value: "150+", label: "Clients ranked on page 1" },
];

export default function SeoServices() {
  return (
    <div className="w-full bg-white">
      {/* 1. HERO */}
      <section className="w-full bg-grid-light py-9 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0A2E4D] tracking-tight leading-[1.1] max-w-4xl">
            AEO + GEO + SEO, Google Maps &amp;{" "}
            <span className="text-[#1463B8]">AI Review QR Solutions</span>
          </h1>
          <p className="text-[15.5px] text-[#475569] leading-[1.6] mt-3.5 max-w-2xl">
            Complete search dominance across Google SERPs, Google Maps, and AI search engines—with transparent 1-Year packages and 18% GST invoicing.
          </p>

          <div className="flex flex-wrap gap-8 pt-6 mt-6 border-t border-[#E2E8F0]">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-xl sm:text-2xl font-extrabold text-[#0A2E4D] tabular-nums">
                  {s.value}
                </div>
                <div className="text-[12.5px] text-[#64748B] font-medium mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. YOUR INVESTMENT — FLAGSHIP 1-YEAR PACKAGES */}
      <section className="w-full bg-grid-navy py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Your Investment
            </h2>
            <p className="text-[#CBD5E1] text-[14.5px] mt-2 max-w-xl mx-auto">
              Simple, transparent pricing. GST charged extra at 18%.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {annualPackages.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-lg p-6 sm:p-7 flex flex-col justify-between ${
                  pkg.recommended
                    ? "bg-[#0E4D82] text-white border border-white/25 shadow-[0_16px_40px_rgba(6,26,44,0.34)]"
                    : "bg-white text-[#0F172A] shadow-[0_14px_34px_rgba(6,26,44,0.25)]"
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h3
                      className={`text-xl sm:text-2xl font-extrabold ${
                        pkg.recommended ? "text-white" : "text-[#0A2E4D]"
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    {pkg.recommended && (
                      <span className="text-[12px] font-bold text-[#F16336]">Best Value</span>
                    )}
                  </div>
                  <p
                    className={`text-[13px] mb-4 ${
                      pkg.recommended ? "text-[#CBD5E1]" : "text-[#64748B]"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  {/* Pricing with explicit 18% GST */}
                  <div className="mb-4">
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-3xl sm:text-4xl font-extrabold tabular-nums ${
                          pkg.recommended ? "text-white" : "text-[#0A2E4D]"
                        }`}
                      >
                        ₹{pkg.basePrice.toLocaleString("en-IN")}
                      </span>
                      <span
                        className={`text-[13.5px] font-bold ${
                          pkg.recommended ? "text-[#F16336]" : "text-[#1463B8]"
                        }`}
                      >
                        + 18% GST
                      </span>
                    </div>
                    <div
                      className={`text-[13px] mt-1 font-medium tabular-nums ${
                        pkg.recommended ? "text-[#CBD5E1]" : "text-[#475569]"
                      }`}
                    >
                      GST @18%: ₹{pkg.gstAmount.toLocaleString("en-IN")} &nbsp;|&nbsp;{" "}
                      <strong className={pkg.recommended ? "text-white" : "text-[#0A2E4D]"}>
                        Total: ₹{pkg.totalPrice.toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>

                  <div
                    className={`h-px mb-4 ${
                      pkg.recommended ? "bg-white/15" : "bg-[#E2E8F0]"
                    }`}
                  />

                  <ul
                    className={`grid grid-cols-1 ${
                      pkg.features.length > 10 ? "sm:grid-cols-2" : ""
                    } gap-x-4 gap-y-2.5 mb-6`}
                  >
                    {pkg.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-2 text-[13.5px] leading-snug ${
                          pkg.recommended ? "text-[#E2E8F0]" : "text-[#334155]"
                        }`}
                      >
                        <FaCheckCircle
                          size={12}
                          className={`mt-1 shrink-0 ${
                            pkg.recommended ? "text-[#F16336]" : "text-[#1463B8]"
                          }`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 pt-1">
                  <Link
                    href={`/pay-online?purpose=${encodeURIComponent(
                      pkg.purposeParam
                    )}&base=${pkg.basePrice}`}
                    className="flex items-center justify-center gap-2 w-full bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold py-3 px-5 rounded-md text-[14px] transition-colors"
                  >
                    <FaCreditCard size={13} />
                    Pay ₹{pkg.totalPrice.toLocaleString("en-IN")} (Incl. 18% GST)
                  </Link>
                  <Link
                    href="/contact-us"
                    className={`block w-full text-center py-2.5 rounded-md text-[13px] font-semibold border transition-colors ${
                      pkg.recommended
                        ? "border-white/25 text-white hover:bg-white/10"
                        : "border-[#CBD5E1] text-[#0A2E4D] hover:bg-[#F7F9FC]"
                    }`}
                  >
                    Discuss Requirements First
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FOUR CORE PILLARS */}
      <section className="w-full bg-grid-light py-12 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tracking-tight">
              What Powers Your 1-Year Growth Engine
            </h2>
            <p className="text-[#475569] text-[14.5px] mt-2 max-w-2xl mx-auto">
              Four connected systems working together—technical SEO, AI answer visibility, Google Maps trust, and review automation.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.num}
                  className="bg-white border border-[#E2E8F0] rounded-lg p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center">
                      <Icon size={16} />
                    </div>
                    <span className="text-xl font-extrabold text-[#CBD5E1] tabular-nums">
                      {p.num}
                    </span>
                  </div>
                  <h3 className="text-[15.5px] font-bold text-[#0A2E4D] mb-1.5">{p.title}</h3>
                  <p className="text-[13.5px] text-[#475569] leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Review QR Callout */}
          <div className="mt-7 rounded-lg bg-dots-sand border border-[#E2E8F0] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-white border border-[#E2E8F0] text-[#F16336] flex items-center justify-center shrink-0">
                <FaQrcode size={18} />
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-[#0A2E4D]">
                  Included: AI-Powered Google Review QR System
                </h3>
                <p className="text-[13.5px] text-[#475569] mt-0.5 max-w-2xl leading-relaxed">
                  Print-ready QR counter card/standee for your business. Customers scan, select natural feedback wording tailored to your services, and post genuine reviews directly to your Google Maps profile.
                </p>
              </div>
            </div>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#1463B8] hover:text-[#0A2E4D] shrink-0"
            >
              See Review QR Demo <FaArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. MONTHLY RETAINER OPTIONS */}
      <section className="w-full bg-grid-slate py-12 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tracking-tight">
              Monthly SEO Retainer Plans
            </h2>
            <p className="text-[#475569] text-[14.5px] mt-2 max-w-xl mx-auto">
              Prefer month-to-month billing? All monthly plans include 18% GST billing and direct Razorpay payment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
            {monthlyPlans.map((plan) => (
              <div
                key={plan.name}
                className="bg-white border border-[#E2E8F0] rounded-lg p-5 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <h3 className="text-[16.5px] font-bold text-[#0A2E4D] mb-0.5">{plan.name}</h3>
                  <p className="text-[12.5px] text-[#64748B] mb-3.5">{plan.ideal}</p>

                  <div className="mb-3.5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-[#0A2E4D] tabular-nums">
                        ₹{plan.basePrice.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[12px] font-semibold text-[#1463B8]">
                        + 18% GST / mo
                      </span>
                    </div>
                    <div className="text-[12px] text-[#475569] mt-0.5 tabular-nums">
                      GST: ₹{plan.gstAmount.toLocaleString("en-IN")} · Total: ₹
                      {plan.totalPrice.toLocaleString("en-IN")}/mo
                    </div>
                  </div>

                  <div className="h-px bg-[#E2E8F0] mb-3.5" />

                  <ul className="space-y-2 mb-5">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-[12.5px] text-[#475569] leading-snug"
                      >
                        <FaCheckCircle size={11} className="text-[#1463B8] mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/pay-online?purpose=${encodeURIComponent(
                    `SEO Monthly (${plan.name})`
                  )}&base=${plan.basePrice}`}
                  className="block w-full text-center py-2.5 rounded-md text-[13px] font-semibold bg-[#0A2E4D] hover:bg-[#1463B8] text-white transition-colors"
                >
                  Pay ₹{plan.totalPrice.toLocaleString("en-IN")} (Incl. GST)
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="w-full bg-grid-light py-11 sm:py-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D]">
            Not Sure Which Package Suits Your Business?
          </h2>
          <p className="text-[#475569] text-[14.5px] leading-relaxed">
            Talk with our Ranchi team for a clear audit and honest recommendation—no pressure or hidden charges.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-1">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] px-6 py-3 text-[14px] font-semibold text-white transition-colors"
            >
              Book Free Consultation <FaArrowRight size={11} />
            </Link>
            <a
              href="tel:9470352144"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] px-6 py-3 text-[14px] font-semibold text-[#0A2E4D] transition-colors tabular-nums"
            >
              <FaPhone size={12} className="text-[#1463B8]" /> Call 9470352144
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
