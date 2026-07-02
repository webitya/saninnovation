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
    points: [
      "Technical SEO audit & fixes",
      "Content entity authority growth",
      "Local search visibility for Ranchi brands",
    ],
  },
  {
    href: "/services/google-ads-ppc",
    icon: "🎯",
    title: "Google Ads & PPC",
    desc: "Immediate customer acquisition capturing high-intent users actively searching for your service right now.",
    color: "from-orange-500 to-red-500",
    glow: "rgba(249,115,22,0.15)",
    startingPrice: "₹10,000",
    points: [
      "Search & remarketing campaign setup",
      "Conversion tracking and landing page alignment",
      "Bid optimisation for better ROAS",
    ],
  },
  {
    href: "/services/ugc-video-services",
    icon: "🎥",
    title: "UGC Video Services",
    desc: "Authentic, high-converting User Generated Content for Meta. The human element required to build T-E-A-T.",
    color: "from-purple-500 to-pink-500",
    glow: "rgba(168,85,247,0.15)",
    startingPrice: "₹12,000",
    points: [
      "Creator-sourced performance video content",
      "Meta-ready vertical ad formats",
      "Testing hooks, captions, and thumbnails",
    ],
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
      "Vertical Format (Reels)",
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
      "Ad-Ready Formats (Meta)",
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
        <div key={plan.name} className="group relative bg-[rgba(20,20,20,0.7)] backdrop-blur-xl border border-white/8 rounded-3xl p-7 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-300 overflow-hidden">
          {plan.badge && (
            <span className={`absolute top-4 right-4 bg-linear-to-r ${plan.color} text-white text-[0.65rem] font-bold uppercase tracking-wider px-3 py-1 rounded-full`}>
              {plan.badge}
            </span>
          )}
          <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[50px] opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none`} style={{background: plan.glow}} />
          <div className="relative z-10">
            <h3 className="text-xl font-bold mt-1 mb-3">{plan.name}</h3>
            <div className="flex items-end gap-1 mb-1">
              <span className={`text-3xl font-extrabold bg-linear-to-r ${plan.color} bg-clip-text text-transparent`}>{plan.price}</span>
              <span className="text-gray-400 text-sm mb-0.5">/ month</span>
            </div>
            <div className="h-px bg-white/8 my-4" />
            <ul className="space-y-2.5 mb-7">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-gray-300">
                  <span className={`w-4 h-4 rounded-full bg-linear-to-r ${plan.color} shrink-0 flex items-center justify-center text-[8px] text-white font-black`}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/contact-us"
              className={`block w-full text-center py-3 rounded-full text-sm font-bold text-white bg-linear-to-r ${plan.color} hover:opacity-90 hover:scale-[1.02] transition-all`}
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
    <div className="w-full px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        {/* ── HERO ── */}
        <section className="relative overflow-hidden rounded-4xl bg-slate-950/80 border border-white/10 p-8 md:p-12 shadow-[0_40px_120px_rgba(0,0,0,0.28)] mb-16">
          <div className="absolute inset-x-0 top-0 h-72 bg-linear-to-b from-blue-500/15 to-transparent pointer-events-none" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] items-center">
            <div>
              <span className="hero-badge mb-4 inline-flex">Our Services</span>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4">
                Performance-led digital marketing for Jharkhand brands that need measurable growth.
              </h1>
              <p className="max-w-3xl text-base md:text-lg text-slate-300 leading-relaxed">
                A compact suite of services built to win attention, convert demand, and scale revenue through SEO, PPC, and UGC video.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Lead-focused campaigns",
                "Local market intelligence",
                "Clear monthly reporting",
                "Fast launch-ready execution",
              ].map((item) => (
                <div key={item} className="glass-soft rounded-[1.75rem] border border-white/10 p-5 text-sm text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.75fr_1fr] mb-16 items-start">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group relative overflow-hidden rounded-4xl border border-white/10 bg-slate-950/85 p-6 text-left shadow-[0_24px_80px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/30"
              >
                <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-slate-900/80 to-transparent opacity-90 pointer-events-none" />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-900/95 text-lg font-black text-white shadow-sm">
                      {s.icon}
                    </div>
                    <h2 className="text-2xl font-semibold mb-3 text-white group-hover:text-accent transition-colors">
                      {s.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-400 mb-5">{s.desc}</p>
                    <ul className="space-y-3 text-sm text-slate-300">
                      {s.points.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span className="mt-1 h-2.5 w-2.5 rounded-full bg-accent" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm text-slate-200">
                    <div className="text-slate-400 uppercase tracking-[0.18em]">Starting price</div>
                    <div className="rounded-full bg-slate-800/90 px-4 py-2 text-sm font-semibold text-white">{s.startingPrice} / month</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="glass-soft rounded-4xl border border-white/10 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Why San Innovation is the better choice</h2>
            <ul className="space-y-4 text-slate-300">
              <li className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                <p className="font-semibold text-white mb-2">Local expertise, national-level systems</p>
                <p className="text-sm leading-relaxed">We blend Jharkhand market knowledge with modern digital processes so your campaigns hit the right audience quickly.</p>
              </li>
              <li className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                <p className="font-semibold text-white mb-2">Clear ROI focus</p>
                <p className="text-sm leading-relaxed">Every strategy is built around conversions, not vanity metrics, with performance reporting that keeps you aligned.</p>
              </li>
              <li className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                <p className="font-semibold text-white mb-2">Responsive teams and faster launches</p>
                <p className="text-sm leading-relaxed">A smaller, experienced team means faster onboarding, quicker campaign setups, and tighter ongoing optimisation.</p>
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-12 mb-16">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-400 mb-4">Pricing simplified</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Compact pricing plans for every growth stage</h2>
            <p className="mt-4 text-base text-slate-400">Choose the service that matches your goals and budget, with transparent deliverables and predictable monthly support.</p>
          </div>

          <div className="grid gap-6">
            <div className="rounded-4xl border border-white/10 bg-slate-950/80 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
              <div className="grid gap-6 lg:grid-cols-3">
                <div>
                  <span className="inline-flex rounded-full bg-blue-500/15 px-4 py-2 text-xs uppercase tracking-[0.25em] text-blue-300">SEO</span>
                  <p className="mt-4 text-slate-300">Organic growth built on technical SEO, content authority, and local search visibility.</p>
                </div>
                <div>
                  <span className="inline-flex rounded-full bg-orange-500/15 px-4 py-2 text-xs uppercase tracking-[0.25em] text-orange-300">PPC</span>
                  <p className="mt-4 text-slate-300">High-intent search traffic with conversion-focused campaigns and optimisation.</p>
                </div>
                <div>
                  <span className="inline-flex rounded-full bg-fuchsia-500/15 px-4 py-2 text-xs uppercase tracking-[0.25em] text-fuchsia-300">UGC</span>
                  <p className="mt-4 text-slate-300">Authentic creatives that amplify brand trust and engagement across social feeds.</p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              <div className="glass-soft rounded-[1.75rem] border border-white/10 p-6">
                <h3 className="text-xl font-semibold text-white mb-3">Starter plans</h3>
                <p className="text-sm text-slate-400">Good for small teams who need dependable marketing without complexity.</p>
              </div>
              <div className="glass-soft rounded-[1.75rem] border border-white/10 p-6">
                <h3 className="text-xl font-semibold text-white mb-3">Growth plans</h3>
                <p className="text-sm text-slate-400">Best for brands ready to scale traffic, leads, and campaign performance.</p>
              </div>
              <div className="glass-soft rounded-[1.75rem] border border-white/10 p-6">
                <h3 className="text-xl font-semibold text-white mb-3">Scale plans</h3>
                <p className="text-sm text-slate-400">For businesses who want full-service execution and aggressive expansion.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3 mb-16">
          {[
            {
              title: "Plan",
              text: "Start with a clear strategy so every campaign begins with measurable goals and a tight roadmap.",
            },
            {
              title: "Launch",
              text: "Deploy campaigns quickly with data-backed ads, SEO fixes, and creator-led content built for conversion.",
            },
            {
              title: "Improve",
              text: "Iterate with weekly insights, tests, and optimization to keep performance moving in the right direction.",
            },
          ].map((item) => (
            <div key={item.title} className="glass-soft rounded-[1.75rem] border border-white/10 p-7">
              <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{item.text}</p>
            </div>
          ))}
        </section>

        <section className="glass-soft rounded-4xl border border-accent/20 bg-blue-900/10 p-10 text-center shadow-[0_30px_80px_rgba(0,0,0,0.18)] mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Need a tailored blend of services?</h2>
          <p className="max-w-3xl mx-auto text-slate-300 mb-8">If you want a custom package that combines the right mix of SEO, PPC, and UGC, we’ll design it around your revenue goals and market opportunity.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact-us" className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-blue-500 to-purple-600 px-8 py-4 text-base font-semibold text-white shadow-[0_0_25px_rgba(59,130,246,0.3)] transition-all hover:opacity-95">
              Contact Us
            </Link>
            <a href="tel:9470352144" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-950/80 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-slate-900">
              Call: 9470352144
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
