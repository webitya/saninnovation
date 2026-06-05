export const metadata = {
  title: "Expert SEO Services in Ranchi: Technical, On-Page & Off-Page",
  description:
    "Comprehensive SEO Services in Ranchi. Earn your spot at the top of Google SERPs with our Technical, On-Page, and Off-Page expertise.",
};

import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "₹8,000",
    color: "from-blue-500 to-cyan-500",
    glow: "rgba(59,130,246,0.25)",
    badge: null,
    icon: "🚀",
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
    color: "from-purple-500 to-pink-500",
    glow: "rgba(168,85,247,0.3)",
    badge: "Most Popular",
    icon: "📈",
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
    color: "from-emerald-500 to-teal-500",
    glow: "rgba(16,185,129,0.25)",
    badge: null,
    icon: "⚡",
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
    color: "from-orange-500 to-red-500",
    glow: "rgba(249,115,22,0.25)",
    badge: "Best Value",
    icon: "👑",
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

export default function SeoServices() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* HERO */}
      <section className="w-full py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="max-w-4xl mx-auto">
          <span className="inline-block bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full mb-6">SEO Services</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
            Comprehensive SEO Services in Ranchi: <br className="hidden md:block"/>
            <span className="text-gradient">Earning Your Spot at the Top of Google SERPs</span>
          </h1>
        </div>
      </section>

      {/* WHAT IS MODERN SEO */}
      <section className="w-full px-4 pb-16">
        <div className="max-w-4xl mx-auto glass p-8 rounded-3xl border-l-4 border-accent bg-blue-900/10">
          <h2 className="text-2xl font-bold mb-4 text-white">What is Modern SEO?</h2>
          <p className="text-xl text-gray-300 leading-relaxed font-medium">
            Modern SEO is a multi-faceted discipline that combines technical excellence, user experience (UX), and high-EEAT content to secure sustainable organic growth in the age of AI search engines.
          </p>
        </div>
      </section>

      {/* 3 PILLARS */}
      <section className="w-full px-4 pb-20">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="glass p-10 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-accent/50 transition-all">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all" />
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-accent text-white text-xl">1</span>
              Pillar 1: Technical SEO Excellence
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              We focus on Core Web Vitals, targeting an LCP under 2.5s and absolute CLS Stability. By implementing Advanced Schema and ensuring a robust Mobile-First architecture, we ensure your website&apos;s engine is flawless.
            </p>
          </div>

          <div className="glass p-10 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-accent/50 transition-all">
            <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all" />
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-600 text-white text-xl">2</span>
              Pillar 2: Content & Entity Optimization
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              We discuss and implement Topical Authority (not just keywords), optimizing for Conversational Search. By linking content meticulously, we build strong business Entities that Google trusts, cementing your EEAT profile.
            </p>
          </div>

          <div className="glass p-10 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-accent/50 transition-all">
            <div className="absolute right-1/2 top-1/2 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all" />
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500 text-white text-xl">3</span>
              Pillar 3: Off-Page Authority & Trust
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              We execute high-impact, ethical link building strategies. Our focus is squarely on generating local citations and engaging in digital PR to maximize Authority specifically within the Jharkhand region.
            </p>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="w-full py-20 px-4 border-t border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">SEO <span className="text-gradient">Pricing Plans</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Transparent, performance-driven pricing. All packages include Google Business Profile (GBP) optimisation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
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
          <p className="text-center text-gray-500 mt-8 text-xs">* All prices are in Indian Rupees (INR). GST extra as applicable.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-16 px-4">
        <div className="max-w-3xl mx-auto text-center glass p-10 rounded-3xl border border-accent/20">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Dominate Search?</h2>
          <p className="text-gray-300 mb-8">Book a free SEO consultation and get a custom audit report for your website.</p>
          <Link href="/contact-us" className="bg-accent hover:bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]">
            Book Free Consultation →
          </Link>
        </div>
      </section>
    </div>
  );
}
