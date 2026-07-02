export const metadata = {
  title: "About San Innovation Eservice Pvt. Ltd.",
  description: "Our Expertise & Trust. Built on Performance, Driven by Trust in Ranchi, Jharkhand.",
};

import Link from "next/link";

export default function AboutUs() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-screen-2xl pt-8 pb-12 space-y-10">
        <section className="glass-soft border border-white/10 p-6 md:p-8 rounded-[1.75rem] shadow-[0_30px_80px_rgba(0,0,0,0.22)]">
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.85fr] items-start">
            <div>
              <span className="hero-badge mb-4 inline-flex">About San Innovation</span>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                Digital marketing for Jharkhand brands that need measurable growth and local strategy.
              </h1>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-3xl">
                We partner with businesses in Ranchi to turn digital presence into real revenue. Our work combines local insight, transparent reporting, and AI-enhanced performance systems.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "5+ Years", value: "Ranchi market expertise" },
                { label: "250+", value: "Digital campaigns delivered" },
                { label: "Google", value: "Partner certified" },
                { label: "100%", value: "ROI-first mindset" },
              ].map((item) => (
                <div key={item.label} className="glass-panel p-4 rounded-3xl border border-white/10">
                  <p className="text-2xl md:text-3xl font-bold text-white mb-1">{item.label}</p>
                  <p className="text-sm text-gray-400">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_0.8fr]">
          <div className="glass-soft border border-white/10 p-6 rounded-[1.75rem] shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
            <h2 className="text-2xl md:text-3xl font-bold mb-5">Our story in brief</h2>
            <p className="text-base text-gray-300 leading-relaxed mb-5">
              San Innovation began because we saw too many local businesses in Jharkhand investing in digital marketing with little proof of return. We built a team that values measurable progress over empty promises.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-panel p-4 rounded-3xl border border-white/10">
                <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-2">Our mission</p>
                <p className="text-gray-300 text-sm">Deliver digital growth that is accountable, predictable, and built to scale.</p>
              </div>
              <div className="glass-panel p-4 rounded-3xl border border-white/10">
                <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-2">Our promise</p>
                <p className="text-gray-300 text-sm">Provide clear reporting, direct communication, and results that matter.</p>
              </div>
            </div>
          </div>

          <div className="glass-soft border border-white/10 p-6 rounded-[1.75rem] shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
            <h2 className="text-2xl md:text-3xl font-bold mb-5">What makes us different</h2>
            <div className="space-y-4 text-gray-300">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="font-semibold text-white mb-2">Local expertise with modern systems</p>
                <p className="text-sm">A deep understanding of Jharkhand’s market, combined with national-standard digital service delivery.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="font-semibold text-white mb-2">Built for AI-first search</p>
                <p className="text-sm">Every strategy is designed to win in today’s search landscape, including Generative AI and EEAT-driven ranking factors.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="font-semibold text-white mb-2">Transparent delivery</p>
                <p className="text-sm">You get clear progress updates, measurable goals, and a partner who cares about your bottom line.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { title: "Audit", text: "Identify the biggest growth opportunities from technical SEO to conversion flow." },
            { title: "Authority", text: "Build credibility through content, local signals, and trusted brand positioning." },
            { title: "Execution", text: "Launch campaigns that deliver leads, traffic, and measurable business impact." },
            { title: "Scale", text: "Optimize continuously with data-driven insights and AI-assisted growth." },
          ].map((item, idx) => (
            <div key={idx} className="glass-panel p-5 rounded-[1.75rem] border border-white/10 text-gray-300">
              <div className="text-sm uppercase tracking-[0.3em] text-accent mb-3">Step {idx + 1}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </section>

        <section className="glass-soft border border-accent/20 p-8 rounded-[1.75rem] text-center bg-blue-900/10">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">A compact partner for modern growth</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-6 text-sm md:text-base">
            We work with brands that want efficient, data-driven digital marketing without the noise. If you want clarity, predictability, and local expertise, we’re built to deliver.
          </p>
          <Link
            href="/about-us/our-team"
            className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm md:text-base font-semibold text-white shadow-[0_0_25px_rgba(59,130,246,0.3)] hover:bg-blue-600 transition-all"
          >
            Meet the leadership team
          </Link>
        </section>
      </div>
    </div>
  );
}
