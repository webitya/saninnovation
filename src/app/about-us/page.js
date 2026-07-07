export const metadata = {
  title: "About San Innovation Eservice Pvt. Ltd.",
  description: "Our Expertise & Trust. Built on Performance, Driven by Trust in Ranchi, Jharkhand.",
};

import Link from "next/link";
import {
  FaArrowRight,
  FaCheckCircle,
  FaUsers,
  FaChartLine,
  FaGoogle,
  FaStar,
  FaBullseye,
  FaRocket,
  FaSearch,
  FaShieldAlt,
  FaHandshake,
} from "react-icons/fa";
import { MdAutoGraph } from "react-icons/md";

const statItems = [
  { label: "5+ Years", value: "Ranchi market expertise", icon: FaChartLine },
  { label: "250+", value: "Digital campaigns delivered", icon: FaRocket },
  { label: "Google", value: "Partner certified", icon: FaGoogle },
  { label: "100%", value: "ROI-first mindset", icon: FaBullseye },
];

const differentiators = [
  {
    title: "Local expertise with modern systems",
    desc: "A deep understanding of Jharkhand's market, combined with national-standard digital service delivery.",
    icon: FaSearch,
  },
  {
    title: "Built for AI-first search",
    desc: "Every strategy is designed to win in today's search landscape, including Generative AI and EEAT-driven ranking factors.",
    icon: MdAutoGraph,
  },
  {
    title: "Transparent delivery",
    desc: "You get clear progress updates, measurable goals, and a partner who cares about your bottom line.",
    icon: FaShieldAlt,
  },
];

const steps = [
  { title: "Audit", text: "Identify the biggest growth opportunities from technical SEO to conversion flow.", step: "01" },
  { title: "Authority", text: "Build credibility through content, local signals, and trusted brand positioning.", step: "02" },
  { title: "Execution", text: "Launch campaigns that deliver leads, traffic, and measurable business impact.", step: "03" },
  { title: "Scale", text: "Optimize continuously with data-driven insights and AI-assisted growth.", step: "04" },
];

export default function AboutUs() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto space-y-4">

        {/* ── HERO ── */}
        <section className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.85fr] items-start">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 text-blue-400 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-[5px] mb-5">
                About San Innovation
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white leading-tight">
                Digital marketing for Jharkhand brands that need{" "}
                <span className="text-blue-500">measurable growth</span> and local strategy.
              </h1>
              <p className="text-base text-gray-400 leading-relaxed max-w-3xl">
                We partner with businesses in Ranchi to turn digital presence into real revenue. Our work combines local insight, transparent reporting, and AI-enhanced performance systems.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {statItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-[5px] border border-white/8 bg-[#111] p-4 hover:border-blue-600/30 transition-all">
                    <div className="w-8 h-8 rounded-[5px] bg-blue-600/10 flex items-center justify-center mb-3">
                      <Icon size={14} className="text-blue-500" />
                    </div>
                    <p className="text-2xl md:text-3xl font-bold text-white mb-1">{item.label}</p>
                    <p className="text-[12px] text-gray-500">{item.value}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── STORY + DIFFERENTIATORS ── */}
        <section className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6">
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-white">Our story in brief</h2>
            <p className="text-[13px] text-gray-400 leading-relaxed mb-5">
              San Innovation began because we saw too many local businesses in Jharkhand investing in digital marketing with little proof of return. We built a team that values measurable progress over empty promises.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[5px] border border-white/8 bg-[#111] p-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gray-600 mb-2">Our mission</p>
                <p className="text-gray-300 text-[12px]">Deliver digital growth that is accountable, predictable, and built to scale.</p>
              </div>
              <div className="rounded-[5px] border border-white/8 bg-[#111] p-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gray-600 mb-2">Our promise</p>
                <p className="text-gray-300 text-[12px]">Provide clear reporting, direct communication, and results that matter.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6">
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-white">What makes us different</h2>
            <div className="space-y-3">
              {differentiators.map((d) => {
                const Icon = d.icon;
                return (
                  <div key={d.title} className="rounded-[5px] border border-white/8 bg-[#111] p-4 flex gap-3 hover:border-blue-600/30 transition-all">
                    <div className="w-8 h-8 rounded-[5px] bg-blue-600/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={13} className="text-blue-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-white text-[13px] mb-1">{d.title}</p>
                      <p className="text-[12px] text-gray-500">{d.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── PROCESS STEPS ── */}
        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((item) => (
            <div key={item.step} className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-5 hover:border-blue-600/30 transition-all group">
              <div className="text-[11px] uppercase tracking-[0.3em] text-blue-500 mb-3 font-bold">Step {item.step}</div>
              <h3 className="text-[15px] font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-[12px] leading-relaxed text-gray-500">{item.text}</p>
            </div>
          ))}
        </section>

        {/* ── CTA ── */}
        <section className="rounded-[5px] border border-blue-600/30 bg-blue-600/5 p-8 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-3 text-white">A compact partner for modern growth</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-6 text-[13px] leading-relaxed">
            We work with brands that want efficient, data-driven digital marketing without the noise. If you want clarity, predictability, and local expertise, we're built to deliver.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center gap-2 rounded-[5px] bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_28px_rgba(37,99,235,0.5)] transition-all"
          >
            Work with us <FaArrowRight size={11} />
          </Link>
        </section>

      </div>
    </div>
  );
}
