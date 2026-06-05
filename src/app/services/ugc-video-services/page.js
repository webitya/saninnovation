export const metadata = {
  title: "UGC Video Services: Authentic Content for High Conversions",
  description:
    "High-Converting UGC Video Services for Meta & TikTok by San Innovation. Authenticity drives sales.",
};

import Link from "next/link";

const plans = [
  {
    name: "Basic",
    price: "₹12,000",
    color: "from-pink-500 to-rose-500",
    glow: "rgba(236,72,153,0.25)",
    badge: null,
    icon: "🎬",
    ideal: "Test UGC for the first time",
    features: [
      "2 UGC Videos (30–60 sec)",
      "1 Creator Sourced & Vetted",
      "Performance Script Writing",
      "1 Revision Round",
      "Vertical Format (Reels/TikTok)",
      "Raw + Edited Files Delivered",
      "7–10 Day Turnaround",
    ],
  },
  {
    name: "Growth",
    price: "₹22,000",
    color: "from-fuchsia-500 to-purple-600",
    glow: "rgba(192,38,211,0.25)",
    badge: "Most Popular",
    icon: "📈",
    ideal: "For brands running active ad campaigns",
    features: [
      "5 UGC Videos (30–90 sec)",
      "3 Creators Sourced & Vetted",
      "Hook-Optimised Scripting",
      "2 Revision Rounds",
      "A/B Hook Variations",
      "Ad-Ready Formats (Meta + TikTok)",
      "Subtitle Overlay Included",
      "Monthly Content Calendar",
    ],
  },
  {
    name: "Scale",
    price: "₹40,000",
    color: "from-indigo-500 to-blue-600",
    glow: "rgba(99,102,241,0.25)",
    badge: "Maximum Impact",
    icon: "🚀",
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

export default function UgcVideoServices() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* HERO */}
      <section className="w-full py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="max-w-4xl mx-auto">
          <span className="inline-block bg-purple-500/15 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full mb-6">UGC Video Services</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
            Authenticity Drives Sales: <br className="hidden md:block"/>
            <span className="text-gradient">High-Converting UGC Video Services for Meta & TikTok</span>
          </h1>
        </div>
      </section>

      {/* WHAT IS UGC */}
      <section className="w-full px-4 pb-16">
        <div className="max-w-4xl mx-auto glass p-8 rounded-3xl border-l-4 border-purple-500 bg-purple-900/10">
          <h2 className="text-2xl font-bold mb-4 text-white">What are UGC Videos?</h2>
          <p className="text-xl text-gray-300 leading-relaxed font-medium">
            UGC (User Generated Content) Videos are authentic, unscripted videos created by real people to promote a product or service, delivering social proof that drastically outperforms polished studio ads on platforms like Meta, Instagram Reels, and TikTok.
          </p>
        </div>
      </section>

      {/* WHY UGC */}
      <section className="w-full px-4 pb-16">
        <div className="max-w-4xl mx-auto glass p-10 rounded-3xl border border-white/10">
          <h2 className="text-3xl font-bold mb-6 text-white">Why UGC is Critical in the AI Era</h2>
          <p className="text-lg text-gray-400 leading-relaxed mb-8">
            The market demands authenticity. AI-generated content struggles to replicate human trust and emotion. UGC provides the crucial human element required to build T-E-A-T (Trustworthiness).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass p-5 rounded-2xl border border-pink-500/20 text-center">
              <p className="text-3xl font-extrabold text-pink-400">9.8x</p>
              <p className="text-sm text-gray-400">Higher Impact Than Brand Ads</p>
            </div>
            <div className="glass p-5 rounded-2xl border border-fuchsia-500/20 text-center">
              <p className="text-3xl font-extrabold text-fuchsia-400">4.5x</p>
              <p className="text-sm text-gray-400">Click-Through Rate</p>
            </div>
            <div className="glass p-5 rounded-2xl border border-indigo-500/20 text-center">
              <p className="text-3xl font-extrabold text-indigo-400">73%</p>
              <p className="text-sm text-gray-400">Higher Engagement</p>
            </div>
          </div>
        </div>
      </section>

      {/* KEY OFFERINGS */}
      <section className="w-full px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Key Service <span className="text-gradient">Offerings</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass p-8 rounded-2xl border border-white/10 text-center hover:border-pink-500/40 transition-colors group">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-white mb-2">1. Creator Sourcing & Vetting</h3>
              <p className="text-gray-400 text-sm">We find and vet creators who match your brand personality, audience, and product category.</p>
            </div>
            <div className="glass p-8 rounded-2xl border border-white/10 text-center hover:border-fuchsia-500/40 transition-colors group">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold text-white mb-2">2. Performance Scripting</h3>
              <p className="text-gray-400 text-sm">Hook-optimised scripts designed to stop the scroll and drive conversions within the first 3 seconds.</p>
            </div>
            <div className="glass p-8 rounded-2xl border border-white/10 text-center hover:border-indigo-500/40 transition-colors group">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-xl font-bold text-white mb-2">3. Ad Placement & Testing</h3>
              <p className="text-gray-400 text-sm">We test multiple hooks, CTAs, and formats across Meta and TikTok to find your winning creative.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="w-full py-20 px-4 border-t border-white/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/8 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">UGC Video <span className="text-gradient">Pricing Plans</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Authentic content that converts. All packages include creator sourcing, scripting, and ad-ready final deliverables.</p>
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
                    <span className="text-gray-400 text-sm mb-0.5">/ package</span>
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
          <p className="text-center text-gray-500 mt-8 text-xs">* All prices in INR. GST extra as applicable. Custom packages available.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-16 px-4">
        <div className="max-w-3xl mx-auto text-center glass p-10 rounded-3xl border border-purple-500/20">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Go <span className="text-gradient">Viral?</span></h2>
          <p className="text-gray-300 mb-8">Book a call and let&apos;s create UGC content that stops the scroll and drives real sales.</p>
          <Link href="/contact-us" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-[0_0_20px_rgba(236,72,153,0.4)]">
            Book a Free UGC Consultation →
          </Link>
        </div>
      </section>
    </div>
  );
}
