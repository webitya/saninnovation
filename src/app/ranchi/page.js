export const metadata = {
  title: "Digital Marketing Agency Ranchi | Hyperlocal Focus",
  description: "San Innovation is the premier Digital Marketing Agency in Ranchi. We understand the local market to deliver hyper-targeted, high-ROI campaigns.",
};

import Link from "next/link";

export default function Ranchi() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <section className="relative overflow-hidden rounded-4xl border border-white/10 bg-slate-950/80 p-8 md:p-12 shadow-[0_32px_100px_rgba(0,0,0,0.24)] mb-12">
          <div className="absolute inset-x-0 top-0 h-56 bg-linear-to-b from-blue-500/15 to-transparent pointer-events-none" />
          <div className="relative z-10 text-center">
            <span className="hero-badge mb-4 inline-flex">Ranchi Digital Marketing</span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5">
              Local marketing for Ranchi brands that need fast, measurable growth.
            </h1>
            <p className="mx-auto max-w-3xl text-base md:text-lg text-slate-300 leading-relaxed">
              San Innovation blends local market insight with performance-first SEO, PPC, and UGC campaigns to help Ranchi businesses win more customers online.
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr] mb-12 items-start">
          <div className="glass-soft rounded-4xl border border-white/10 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
            <div className="flex items-center justify-between gap-4 flex-col sm:flex-row mb-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400 mb-3">Why Ranchi first matters</p>
                <h2 className="text-3xl font-bold text-white">A hyperlocal advantage that moves faster.</h2>
              </div>
              <div className="rounded-full bg-slate-900/90 px-4 py-2 text-sm font-semibold text-white">
                Full-width local focus
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {[
                {
                  title: "Local audience insight",
                  content: "We use Jharkhand-specific search intent and local buying habits to make campaigns more relevant.",
                },
                {
                  title: "Faster campaign rhythm",
                  content: "A small, responsive team means quicker launch cycles and faster optimisation.",
                },
                {
                  title: "Cost-efficient targeting",
                  content: "Lower CPCs and better ad relevancy help Ranchi clients stretch digital budgets further.",
                },
                {
                  title: "Stronger community trust",
                  content: "Your brand speaks in local language and values across search, maps, and social content.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{item.content}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-soft rounded-4xl border border-white/10 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
            <h2 className="text-2xl font-semibold text-white mb-6">Compact Ranchi services</h2>
            <div className="space-y-4">
              <Link href="/services/seo-services" className="block rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4 text-white transition-all hover:border-accent/40 hover:bg-slate-900">
                SEO Services in Ranchi
                <p className="text-sm text-slate-400 mt-2">Local SEO focus, GBP optimisation, and content for your area.</p>
              </Link>
              <Link href="/services/google-ads-ppc" className="block rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4 text-white transition-all hover:border-accent/40 hover:bg-slate-900">
                PPC Management Ranchi
                <p className="text-sm text-slate-400 mt-2">High-intent search campaigns built for fast local conversion.</p>
              </Link>
              <Link href="/services/ugc-video-services" className="block rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4 text-white transition-all hover:border-accent/40 hover:bg-slate-900">
                UGC Video for Local Brands
                <p className="text-sm text-slate-400 mt-2">Creator-led stories and social ads tailored for Ranchi audiences.</p>
              </Link>
            </div>
          </div>
        </section>

        <section className="glass-soft rounded-4xl border border-accent/20 bg-blue-900/10 p-8 md:p-10 text-center shadow-[0_30px_80px_rgba(0,0,0,0.18)]">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Ready to grow with a Ranchi-first marketing partner?</h2>
          <p className="mx-auto max-w-3xl text-slate-300 mb-8 text-sm md:text-base leading-relaxed">
            Get a compact, high-impact marketing plan built around your local audience, customer journey, and revenue goals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact-us" className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-blue-500 to-purple-600 px-8 py-3 text-base font-semibold text-white shadow-[0_0_25px_rgba(59,130,246,0.3)] transition-all hover:opacity-95">
              Book a strategy call
            </Link>
            <Link href="/services" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-950/90 px-8 py-3 text-base font-semibold text-white transition-all hover:bg-slate-900">
              View service packages
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
