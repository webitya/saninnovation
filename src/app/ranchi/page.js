export const metadata = {
  title: "Digital Marketing Agency Ranchi | Hyperlocal Focus",
  description: "San Innovation is the premier Digital Marketing Agency in Ranchi. We understand the local market to deliver hyper-targeted, high-ROI campaigns.",
};

import Link from "next/link";
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaSearch,
  FaBullseye,
  FaVideo,
  FaUsers,
  FaChartLine,
  FaLightbulb,
  FaShieldAlt,
  FaPhone,
} from "react-icons/fa";

const advantages = [
  {
    title: "Local audience insight",
    content: "We use Jharkhand-specific search intent and local buying habits to make campaigns more relevant.",
    icon: FaUsers,
  },
  {
    title: "Faster campaign rhythm",
    content: "A small, responsive team means quicker launch cycles and faster optimisation.",
    icon: FaChartLine,
  },
  {
    title: "Cost-efficient targeting",
    content: "Lower CPCs and better ad relevancy help Ranchi clients stretch digital budgets further.",
    icon: FaLightbulb,
  },
  {
    title: "Stronger community trust",
    content: "Your brand speaks in local language and values across search, maps, and social content.",
    icon: FaShieldAlt,
  },
];

const localServices = [
  {
    href: "/services/seo-services",
    icon: FaSearch,
    title: "SEO Services in Ranchi",
    desc: "Local SEO focus, GBP optimisation, and content for your area.",
  },
  {
    href: "/services/google-ads-ppc",
    icon: FaBullseye,
    title: "PPC Management Ranchi",
    desc: "High-intent search campaigns built for fast local conversion.",
  },
  {
    href: "/services/ugc-video-services",
    icon: FaVideo,
    title: "UGC Video for Local Brands",
    desc: "Creator-led stories and social ads tailored for Ranchi audiences.",
  },
];

const stats = [
  { value: "5+", label: "Years in Ranchi" },
  { value: "150+", label: "Local clients" },
  { value: "3×", label: "Avg ROI delivered" },
  { value: "98%", label: "Client retention" },
];

export default function Ranchi() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto space-y-4">

        {/* ── HERO ── */}
        <section className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6 md:p-10 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 text-blue-400 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-[5px] mb-5">
            <FaMapMarkerAlt size={10} />
            Ranchi Digital Marketing
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4 max-w-4xl mx-auto">
            Local marketing for Ranchi brands that need{" "}
            <span className="text-blue-500">fast, measurable growth.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-[13px] text-gray-400 leading-relaxed mb-8">
            San Innovation blends local market insight with performance-first SEO, PPC, and UGC campaigns to help Ranchi businesses win more customers online.
          </p>
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-black text-white">{s.value}</div>
                <div className="text-[11px] text-gray-600 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── WHY RANCHI FIRST ── */}
        <section className="grid gap-4 lg:grid-cols-[1.3fr_0.9fr] items-start">
          <div className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6">
            <div className="flex items-center justify-between gap-4 flex-col sm:flex-row mb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-2">Why Ranchi First Matters</p>
                <h2 className="text-xl md:text-2xl font-bold text-white">A hyperlocal advantage that moves faster.</h2>
              </div>
              <div className="rounded-[5px] bg-[#111] border border-white/8 px-4 py-2 text-[12px] font-semibold text-gray-300 whitespace-nowrap">
                Full-width local focus
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {advantages.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-[5px] border border-white/8 bg-[#111] p-4 hover:border-blue-600/30 transition-all flex gap-3">
                    <div className="w-8 h-8 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={13} className="text-blue-500" />
                    </div>
                    <div>
                      <h3 className="text-[13px] font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-[12px] leading-relaxed text-gray-500">{item.content}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6">
            <h2 className="text-[16px] font-bold text-white mb-4">Compact Ranchi services</h2>
            <div className="space-y-3">
              {localServices.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.href}
                    href={s.href}
                    className="group flex gap-3 rounded-[5px] border border-white/8 bg-[#111] px-4 py-4 text-white transition-all hover:border-blue-600/40 hover:bg-[#0f0f0f]"
                  >
                    <div className="w-9 h-9 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center shrink-0">
                      <Icon size={14} className="text-blue-500" />
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold group-hover:text-blue-400 transition-colors">{s.title}</div>
                      <p className="text-[12px] text-gray-500 mt-1">{s.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="rounded-[5px] border border-blue-600/30 bg-blue-600/5 p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">Ready to grow with a Ranchi-first marketing partner?</h2>
          <p className="mx-auto max-w-2xl text-gray-400 mb-6 text-[13px] leading-relaxed">
            Get a compact, high-impact marketing plan built around your local audience, customer journey, and revenue goals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-[5px] bg-blue-600 hover:bg-blue-700 px-8 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all"
            >
              Book a strategy call <FaArrowRight size={11} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-[5px] border border-white/10 bg-white/5 hover:bg-white/10 px-8 py-3 text-sm font-semibold text-white transition-all"
            >
              View service packages
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
