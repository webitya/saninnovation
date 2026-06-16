export const metadata = {
  title: "Google Ads & PPC Services | Best PPC Company India",
  description:
    "Drive immediate, high-intent traffic with our expert Google Ads & PPC Services. We are the Best PPC Company in India.",
};

import Link from "next/link";

const plans = [
  {
    name: "Essentials",
    price: "₹10,000",
    color: "from-orange-400 to-amber-500",
    glow: "rgba(251,146,60,0.25)",
    badge: null,
    icon: "🎯",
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
    color: "from-red-500 to-rose-500",
    glow: "rgba(239,68,68,0.25)",
    badge: "Most Popular",
    icon: "🔥",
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
    color: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.25)",
    badge: "Best ROI",
    icon: "👑",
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
    title: "Discovery & Audit",
    desc: "We analyse your business, competitors, and target audience to craft a data-backed PPC strategy.",
    color: "bg-orange-500",
  },
  {
    step: "02",
    title: "Campaign Build",
    desc: "Precision keyword targeting, compelling ad copy, and optimised landing pages to maximise your Quality Score.",
    color: "bg-red-500",
  },
  {
    step: "03",
    title: "Launch & Optimise",
    desc: "Continuous bid management, A/B testing, and negative keyword refinement to reduce CPA and boost conversions.",
    color: "bg-violet-500",
  },
  {
    step: "04",
    title: "Scale & Report",
    desc: "Transparent dashboards with real-time data. We scale what works and cut what doesn't — pure performance.",
    color: "bg-emerald-500",
  },
];

export default function GoogleAdsPpc() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* HERO */}
      <section className="w-full py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="max-w-4xl mx-auto">
          <span className="inline-block bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full mb-6">Google Ads & PPC</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
            Targeted Growth with <br className="hidden md:block"/>
            <span className="text-gradient">Google Ads & PPC Services</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Capture high-intent users actively searching for your services. As a leading PPC company in India, we deliver campaigns engineered for maximum ROI.
          </p>
        </div>
      </section>

      {/* KEY BLOCK */}
      <section className="w-full px-4 pb-16">
        <div className="max-w-4xl mx-auto glass p-10 rounded-3xl border border-white/10">
          <h2 className="text-3xl font-bold mb-6">Immediate Customer Acquisition</h2>
          <p className="text-gray-400 text-lg mb-4">
            The fastest way to acquire customers depends on intent. Google Ads captures high-intent users actively searching for your service right now. Our certified experts ensure every click counts.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="glass p-5 rounded-2xl border border-orange-500/20 text-center">
              <p className="text-3xl font-extrabold text-orange-400">500+</p>
              <p className="text-sm text-gray-400">Campaigns Managed</p>
            </div>
            <div className="glass p-5 rounded-2xl border border-red-500/20 text-center">
              <p className="text-3xl font-extrabold text-red-400">4.8x</p>
              <p className="text-sm text-gray-400">Average ROAS</p>
            </div>
            <div className="glass p-5 rounded-2xl border border-violet-500/20 text-center">
              <p className="text-3xl font-extrabold text-violet-400">-35%</p>
              <p className="text-sm text-gray-400">Avg. CPA Reduction</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="w-full px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our <span className="text-gradient">PPC Process</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {processSteps.map((s) => (
              <div key={s.step} className="glass p-8 rounded-3xl border border-white/10 hover:border-white/20 transition-all group">
                <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${s.color} text-white text-sm font-bold mb-4`}>{s.step}</span>
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="w-full py-20 px-4 border-t border-white/10 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-600/8 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">PPC <span className="text-gradient">Pricing Plans</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Management fees only — ad spend is billed directly by Google. All plans include conversion tracking, A/B testing, and data-driven optimisation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div key={plan.name} className="group relative bg-[rgba(20,20,20,0.7)] backdrop-blur-xl border border-white/[0.08] rounded-3xl p-7 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-300 overflow-hidden">
                {plan.badge && (
                  <span className={`absolute top-4 right-4 bg-gradient-to-r ${plan.color} text-white text-[0.65rem] font-bold uppercase tracking-wider px-3 py-1 rounded-full`}>
                    {plan.badge}
                  </span>
                )}
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[50px] opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none" style={{background: plan.glow}} />
                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center text-2xl`}>{plan.icon}</div>
                  <h3 className="text-xl font-bold mt-3 mb-1">{plan.name}</h3>
                  <p className="text-gray-500 text-xs mb-3">{plan.ideal}</p>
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
                  <Link href="/contact-us" className={`block w-full text-center py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r ${plan.color} hover:opacity-90 hover:scale-[1.02] transition-all`}>
                    Get Started →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-8 text-xs">* All prices in INR. GST extra. Ad spend billed directly by Google.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-16 px-4">
        <div className="max-w-3xl mx-auto text-center glass p-10 rounded-3xl border border-orange-500/20">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Acquire Customers <span className="text-gradient">Instantly?</span></h2>
          <p className="text-gray-300 mb-8">Book a free PPC audit and discover how much ROI you&apos;re leaving on the table.</p>
          <Link href="/contact-us" className="bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-[0_0_20px_rgba(249,115,22,0.4)]">
            Get a Free PPC Audit →
          </Link>
        </div>
      </section>
    </div>
  );
}
