export const metadata = {
  title: "Digital Marketing Services in Ranchi | Best Digital Marketing Services",
  description:
    "Explore our comprehensive Digital Marketing Services in Ranchi. From SEO and PPC to UGC Videos, we have the strategies to scale your business.",
};

import Link from "next/link";

const services = [
  {
    href: "/services/seo-services",
    icon: "📈",
    title: "SEO Services",
    desc: "Technical SEO Experts providing On-Page, Off-Page, and Content Entity Optimization to secure sustainable organic growth.",
    color: "from-blue-500 to-cyan-500",
    glow: "rgba(59,130,246,0.15)",
    startingPrice: "₹8,000",
  },
  {
    href: "/services/google-ads-ppc",
    icon: "🎯",
    title: "Google Ads & PPC",
    desc: "Immediate lead generation capturing high-intent users actively searching for your service right now.",
    color: "from-orange-500 to-red-500",
    glow: "rgba(249,115,22,0.15)",
    startingPrice: "₹10,000",
  },
  {
    href: "/services/ugc-video-services",
    icon: "🎥",
    title: "UGC Video Services",
    desc: "Authentic, high-converting User Generated Content for Meta and TikTok. The human element required to build T-E-A-T.",
    color: "from-purple-500 to-pink-500",
    glow: "rgba(168,85,247,0.15)",
    startingPrice: "₹12,000",
  },
];

const seoPricing = [
  {
    name: "Starter",
    price: "₹8,000",
    color: "from-blue-500 to-cyan-500",
    glow: "rgba(59,130,246,0.25)",
    badge: null,
    features: [
      "2 SEO-Optimised Blogs",
      "300 High-Quality Backlinks",
      "15,000 Words of Content",
      "Google Business Profile Setup",
      "Monthly Performance Report",
      "Basic Keyword Research",
      "On-Page Optimisation",
    ],
  },
  {
    name: "Growth",
    price: "₹15,000",
    color: "from-purple-500 to-pink-500",
    glow: "rgba(168,85,247,0.3)",
    badge: "Most Popular",
    features: [
      "4 SEO-Optimised Blogs",
      "400 Premium Backlinks",
      "20+ Target Keywords",
      "GBP Optimisation",
      "Competitor Analysis",
      "Technical SEO Audit",
      "Bi-Weekly Reports",
      "Local Citation Building",
    ],
  },
  {
    name: "Pro",
    price: "₹20,000",
    color: "from-emerald-500 to-teal-500",
    glow: "rgba(16,185,129,0.25)",
    badge: null,
    features: [
      "8 SEO-Optimised Blogs",
      "500 Authority Backlinks",
      "30+ Target Keywords",
      "GBP Full Management",
      "Advanced Technical SEO",
      "Schema Markup",
      "Weekly Reporting & Calls",
      "Social Media Signals",
      "Content Strategy Planning",
    ],
  },
  {
    name: "Enterprise",
    price: "₹30,000",
    color: "from-orange-500 to-red-500",
    glow: "rgba(249,115,22,0.25)",
    badge: "Best Value",
    features: [
      "10 SEO-Optimised Blogs",
      "700 Premium Backlinks",
      "40+ Target Keywords",
      "GBP Full Management",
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

const ppcPricing = [
  {
    name: "Essentials",
    price: "₹10,000",
    color: "from-orange-400 to-amber-500",
    glow: "rgba(251,146,60,0.25)",
    badge: null,
    features: [
      "Google Search Ads Setup",
      "Up to 2 Campaigns",
      "50 Keywords Targeting",
      "Ad Copy A/B Testing",
      "Monthly Reporting",
      "Landing Page Recommendations",
      "Budget: Up to ₹30K Ad Spend",
    ],
  },
  {
    name: "Performance",
    price: "₹18,000",
    color: "from-red-500 to-rose-500",
    glow: "rgba(239,68,68,0.25)",
    badge: "Most Popular",
    features: [
      "Google Search + Display Ads",
      "Up to 5 Campaigns",
      "150 Keywords Targeting",
      "Competitor Bid Analysis",
      "Conversion Tracking Setup",
      "Bi-Weekly Optimisation",
      "Remarketing Campaigns",
      "Budget: Up to ₹80K Ad Spend",
    ],
  },
  {
    name: "Domination",
    price: "₹30,000",
    color: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.25)",
    badge: "Best ROI",
    features: [
      "Full Google Ads Suite",
      "Unlimited Campaigns",
      "300+ Keywords Targeting",
      "Shopping & YouTube Ads",
      "Advanced Audience Targeting",
      "Weekly Optimisation & Calls",
      "Custom Dashboard Access",
      "Dedicated PPC Manager",
      "Budget: Up to ₹2L Ad Spend",
    ],
  },
];

const ugcPricing = [
  {
    name: "Basic",
    price: "₹12,000",
    color: "from-pink-500 to-rose-500",
    glow: "rgba(236,72,153,0.25)",
    badge: null,
    features: [
      "2 UGC Videos (30–60 sec)",
      "1 Creator Sourced & Vetted",
      "Performance Script Writing",
      "1 Revision Round",
      "Vertical Format (Reels/TikTok)",
      "Raw + Edited Files Delivered",
    ],
  },
  {
    name: "Growth",
    price: "₹22,000",
    color: "from-fuchsia-500 to-purple-600",
    glow: "rgba(192,38,211,0.25)",
    badge: "Most Popular",
    features: [
      "5 UGC Videos (30–90 sec)",
      "3 Creators Sourced & Vetted",
      "Hook-Optimised Scripting",
      "2 Revision Rounds",
      "A/B Hook Variations",
      "Ad-Ready Formats (Meta + TikTok)",
      "Subtitle Overlay",
      "Monthly Content Calendar",
    ],
  },
  {
    name: "Scale",
    price: "₹40,000",
    color: "from-indigo-500 to-blue-600",
    glow: "rgba(99,102,241,0.25)",
    badge: "Maximum Impact",
    features: [
      "10 UGC Videos (30–120 sec)",
      "5+ Creators Sourced & Vetted",
      "Advanced Performance Scripts",
      "Unlimited Revisions",
      "Multi-Platform Formats",
      "Iterative Testing & Optimisation",
      "Dedicated Project Manager",
      "Priority Turnaround (7 days)",
      "Usage Rights (Perpetual)",
    ],
  },
];

function PricingGrid({ plans }) {
  return (
    <div className={`grid grid-cols-1 ${plans.length === 4 ? 'md:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-3'} gap-6`}>
      {plans.map((plan) => (
        <div key={plan.name} className="group relative bg-[rgba(20,20,20,0.7)] backdrop-blur-xl border border-white/[0.08] rounded-3xl p-7 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-300 overflow-hidden">
          {plan.badge && (
            <span className={`absolute top-4 right-4 bg-gradient-to-r ${plan.color} text-white text-[0.65rem] font-bold uppercase tracking-wider px-3 py-1 rounded-full`}>
              {plan.badge}
            </span>
          )}
          <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[50px] opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none`} style={{background: plan.glow}} />
          <div className="relative z-10">
            <h3 className="text-xl font-bold mt-1 mb-3">{plan.name}</h3>
            <div className="flex items-end gap-1 mb-1">
              <span className={`text-3xl font-extrabold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>{plan.price}</span>
              <span className="text-gray-400 text-sm mb-0.5">/ month</span>
            </div>
            <div className="h-px bg-white/[0.08] my-4" />
            <ul className="space-y-2.5 mb-7">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-gray-300">
                  <span className={`w-4 h-4 rounded-full bg-gradient-to-r ${plan.color} flex-shrink-0 flex items-center justify-center text-[8px] text-white font-black`}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/contact-us"
              className={`block w-full text-center py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r ${plan.color} hover:opacity-90 hover:scale-[1.02] transition-all`}
            >
              Get Started →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ServicesHub() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* ── HERO ── */}
      <section className="w-full py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="max-w-5xl mx-auto">
          <span className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-bold uppercase tracking-widest px-5 py-1.5 rounded-full mb-6">Our Services</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
            Best Digital Marketing Services <br className="hidden md:block"/>
            <span className="text-gradient">in Ranchi & Beyond</span>
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            We offer a full suite of performance-driven marketing solutions designed to elevate your brand, capture high-intent leads, and dominate organic search.
          </p>
        </div>
      </section>

      {/* ── SERVICE CARDS ── */}
      <section className="w-full px-4 pb-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="block glass p-8 rounded-3xl border border-white/10 hover:border-accent/50 transition-all hover:-translate-y-2 text-left group relative overflow-hidden"
            >
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-[40px] pointer-events-none opacity-50 group-hover:opacity-80 transition-opacity" style={{background: s.glow}} />
              <div className="relative z-10">
                <div className="text-4xl mb-6">{s.icon}</div>
                <h2 className="text-2xl font-bold mb-3 text-white group-hover:text-accent transition-colors">{s.title}</h2>
                <p className="text-gray-400 mb-4">{s.desc}</p>
                <span className={`inline-block bg-gradient-to-r ${s.color} bg-clip-text text-transparent font-bold text-lg`}>
                  Starting at {s.startingPrice}/mo →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── SEO PRICING ── */}
      <section className="w-full py-20 px-4 border-t border-white/10 relative overflow-hidden" id="seo-pricing">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full mb-4">📈 SEO Services</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">SEO <span className="text-gradient">Pricing Plans</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">All packages include Google Business Profile (GBP) optimisation, comprehensive keyword research, and monthly performance reporting.</p>
          </div>
          <PricingGrid plans={seoPricing} />
        </div>
      </section>

      {/* ── PPC PRICING ── */}
      <section className="w-full py-20 px-4 border-t border-white/10 relative overflow-hidden" id="ppc-pricing">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-600/8 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full mb-4">🎯 Google Ads & PPC</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">PPC <span className="text-gradient">Pricing Plans</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Management fees only — ad spend is billed directly by Google. All plans include conversion tracking, A/B testing, and data-driven optimisation.</p>
          </div>
          <PricingGrid plans={ppcPricing} />
        </div>
      </section>

      {/* ── UGC PRICING ── */}
      <section className="w-full py-20 px-4 border-t border-white/10 relative overflow-hidden" id="ugc-pricing">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/8 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block bg-purple-500/15 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full mb-4">🎥 UGC Video Services</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">UGC Video <span className="text-gradient">Pricing Plans</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Authentic content that converts. All packages include creator sourcing, scripting, and ad-ready final deliverables.</p>
          </div>
          <PricingGrid plans={ugcPricing} />
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="w-full py-20 px-4 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center glass p-12 rounded-3xl border border-purple-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[80px] pointer-events-none -z-10" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need a <span className="text-gradient">Custom Package?</span></h2>
          <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto">
            Every business is unique. Contact us for a tailored strategy and pricing that fits your exact requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact-us" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]">
              Contact Us →
            </Link>
            <a href="tel:9470352144" className="glass hover:bg-white/5 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all border border-white/10">
              📞 Call: 9470352144
            </a>
          </div>
          <p className="text-xs text-gray-500 mt-6">* All prices are in Indian Rupees (INR). GST extra as applicable.</p>
        </div>
      </section>
    </div>
  );
}
