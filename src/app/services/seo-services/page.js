export const metadata = {
  title: "Expert SEO Services in Ranchi: Technical, On-Page & Off-Page",
  description:
    "Comprehensive SEO Services in Ranchi. Earn your spot at the top of Google SERPs with our Technical, On-Page, and Off-Page expertise.",
};

import Link from "next/link";
import {
  FaSearch,
  FaArrowRight,
  FaCheckCircle,
  FaChartLine,
  FaLink,
  FaCode,
  FaPhone,
} from "react-icons/fa";
import { MdAutoGraph } from "react-icons/md";

const plans = [
  {
    name: "Starter",
    price: "₹8,000",
    badge: null,
    ideal: "Ideal for startups & small businesses",
    features: [
      "2 SEO-Optimised Blogs",
      "300 High-Quality Backlinks",
      "15,000 Words of Content",
      "Google Business Profile (GBP) Setup",
      "Monthly Performance Report",
      "Basic Keyword Research",
      "On-Page Optimisation",
    ],
  },
  {
    name: "Growth",
    price: "₹15,000",
    badge: "Most Popular",
    ideal: "Perfect for growing businesses",
    features: [
      "4 SEO-Optimised Blogs",
      "400 Premium Backlinks",
      "20+ Target Keywords",
      "Google Business Profile (GBP) Optimisation",
      "Competitor Analysis",
      "Technical SEO Audit",
      "Bi-Weekly Progress Reports",
      "Local Citation Building",
    ],
  },
  {
    name: "Pro",
    price: "₹20,000",
    badge: null,
    ideal: "For established businesses scaling fast",
    features: [
      "8 SEO-Optimised Blogs",
      "500 Authority Backlinks",
      "30+ Target Keywords",
      "Google Business Profile (GBP) Management",
      "Advanced Technical SEO",
      "Schema Markup Implementation",
      "Weekly Reporting & Calls",
      "Social Media Signals",
      "Content Strategy Planning",
    ],
  },
  {
    name: "Enterprise",
    price: "₹30,000",
    badge: "Best Value",
    ideal: "For large businesses & enterprises",
    features: [
      "10 SEO-Optimised Blogs",
      "700 Premium Backlinks",
      "40+ Target Keywords",
      "Google Business Profile (GBP) Full Management",
      "Complete Technical SEO",
      "Advanced Schema & Structured Data",
      "Dedicated Account Manager",
      "Weekly Strategy Calls",
      "Press Release Distribution",
      "Competitor Tracking Dashboard",
      "Priority Support",
    ],
  },
];

const pillars = [
  {
    num: "1",
    icon: FaCode,
    title: "Technical SEO Excellence",
    desc: "We focus on Core Web Vitals, targeting an LCP under 2.5s and absolute CLS Stability. By implementing Advanced Schema and ensuring a robust Mobile-First architecture, we ensure your website's engine is flawless.",
  },
  {
    num: "2",
    icon: MdAutoGraph,
    title: "Content & Entity Optimization",
    desc: "We discuss and implement Topical Authority (not just keywords), optimizing for Conversational Search. By linking content meticulously, we build strong business Entities that Google trusts, cementing your EEAT profile.",
  },
  {
    num: "3",
    icon: FaLink,
    title: "Off-Page Authority & Trust",
    desc: "We execute high-impact, ethical link building strategies. Our focus is squarely on generating local citations and engaging in digital PR to maximize Authority specifically within the Jharkhand region.",
  },
];

const stats = [
  { value: "+340%", label: "Avg. organic traffic growth" },
  { value: "5+", label: "Years of SEO expertise" },
  { value: "150+", label: "Clients ranked on page 1" },
];

export default function SeoServices() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto space-y-4">

        {/* ── HERO ── */}
        <section className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-[400px] h-[300px] bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 text-blue-400 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-[5px] mb-5">
              <FaSearch size={10} /> SEO Services
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight text-white">
              Comprehensive SEO Services in Ranchi:{" "}
              <span className="text-blue-500">Earning Your Spot at the Top of Google SERPs</span>
            </h1>
            <p className="text-[13px] text-gray-400 leading-relaxed mb-8">
              Modern SEO is a multi-faceted discipline that combines technical excellence, user experience (UX), and high-EEAT content to secure sustainable organic growth in the age of AI search engines.
            </p>
            <div className="flex flex-wrap gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-xl font-black text-white">{s.value}</div>
                  <div className="text-[11px] text-gray-600">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3 PILLARS ── */}
        <section>
          <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
            Our SEO <span className="text-blue-500">3 Pillars</span>
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.num} className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6 hover:border-blue-600/30 transition-all group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center">
                      <Icon size={16} className="text-blue-500" />
                    </div>
                    <span className="text-3xl font-black text-white/8 leading-none">{p.num}</span>
                  </div>
                  <h3 className="text-[14px] font-bold text-white mb-2">Pillar {p.num}: {p.title}</h3>
                  <p className="text-[12px] text-gray-500 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── PRICING ── */}
        <section>
          <div className="text-center mb-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-3">Transparent Pricing</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white">SEO Pricing Plans</h2>
            <p className="text-[13px] text-gray-400 mt-2 max-w-xl mx-auto">Transparent, performance-driven pricing. All packages include Google Business Profile (GBP) optimisation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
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
                <h3 className="text-[15px] font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-[11px] text-gray-600 mb-4">{plan.ideal}</p>
                <div className="flex items-end gap-1 mb-4">
                  <span className="text-2xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-[12px] text-gray-600 mb-0.5">/ month</span>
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
          <p className="text-center text-[11px] text-gray-600 mt-4">* All prices are in Indian Rupees (INR). GST extra as applicable.</p>
        </section>

        {/* ── CTA ── */}
        <section className="rounded-[5px] border border-blue-600/30 bg-blue-600/5 p-8 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-3 text-white">Ready to Dominate Search?</h2>
          <p className="text-[13px] text-gray-400 mb-6">Book a free SEO consultation and get a custom audit report for your website.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact-us" className="inline-flex items-center justify-center gap-2 rounded-[5px] bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all">
              Book Free Consultation <FaArrowRight size={11} />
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
