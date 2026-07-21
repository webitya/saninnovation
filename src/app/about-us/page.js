export const metadata = {
  title: "About San Innovation Eservice Pvt. Ltd.",
  description: "Our Expertise & Trust. Built on Performance, Driven by Trust in Ranchi, Jharkhand.",
};

import Link from "next/link";
import {
  FaArrowRight,
  FaUsers,
  FaChartLine,
  FaGoogle,
  FaBullseye,
  FaRocket,
  FaSearch,
  FaShieldAlt,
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
    <div className="w-full bg-[#fafafa] min-h-[85vh] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto space-y-16">

        {/* ── Center Header (No cards) ── */}
        <div className="pb-6 border-b border-gray-200 text-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight font-bold">
            About Us <span className="text-gray-500 font-medium text-sm sm:text-base ml-1.5">(Our agency philosophy & values)</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl mx-auto leading-relaxed">
            We partner with businesses in Ranchi to turn digital presence into real revenue. Our work combines local insights with modern digital processes.
          </p>
        </div>

        {/* ── Split Layout: Story & Image (Different from other pages) ── */}
        <section className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Left: Content details */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
              A digital marketing partner built for Jharkhand's growing brands.
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed">
              San Innovation began because we saw too many local businesses in Ranchi investing in digital advertising with little proof of returns. We built a team that focuses strictly on measurable progress over vanity clicks.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div className="border-l-2 border-blue-600 pl-4 space-y-1">
                <p className="font-bold text-gray-900 text-xs uppercase tracking-wider">Our Mission</p>
                <p className="text-[11px] text-gray-500 leading-relaxed">Deliver growth that is accountable, transparent, and built to scale.</p>
              </div>
              <div className="border-l-2 border-blue-600 pl-4 space-y-1">
                <p className="font-bold text-gray-900 text-xs uppercase tracking-wider">Our Promise</p>
                <p className="text-[11px] text-gray-500 leading-relaxed">Provide direct coordinator access, clear metrics, and results that matter.</p>
              </div>
            </div>
          </div>

          {/* Right: Custom generated illustration */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-white border border-gray-200 rounded-sm p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
              <img
                src="/about_us_illustration.png"
                alt="About Us Digital Marketing Consultation"
                className="w-full h-auto object-contain rounded-sm"
              />
            </div>
          </div>
        </section>

        {/* ── Statistics Grid (Clean styling, no borders or backgrounds) ── */}
        <section className="grid gap-6 sm:grid-cols-4 pt-4 border-t border-gray-200">
          {statItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="text-center sm:text-left space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <Icon size={12} className="text-blue-600" />
                  <span className="text-lg font-bold text-gray-900 leading-none">{item.label}</span>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed">{item.value}</p>
              </div>
            );
          })}
        </section>

        {/* ── Differentiators List (Clean, minimal outline cards only) ── */}
        <section className="grid gap-4 sm:grid-cols-3 pt-4 border-t border-gray-200">
          {differentiators.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.title}
                className="group rounded-sm border border-gray-200 bg-white p-5 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center mb-3.5 shadow-sm">
                    <Icon size={12} className="text-blue-600" />
                  </div>
                  <h3 className="text-xs font-bold text-gray-900 mb-1.5 group-hover:text-blue-600 transition-colors">{d.title}</h3>
                  <p className="text-[11px] text-gray-500 leading-relaxed">{d.desc}</p>
                </div>
              </div>
            );
          })}
        </section>

        {/* ── Roadmap Steps (No background boxes, just text timeline layout) ── */}
        <section className="pt-8 border-t border-gray-200">
          <h2 className="text-md font-bold text-gray-900 mb-6 text-center sm:text-left">Our Operational Process</h2>
          <div className="grid gap-6 sm:grid-cols-4">
            {steps.map((item) => (
              <div key={item.step} className="space-y-1.5 relative pl-4 border-l border-gray-200">
                <span className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-blue-600" />
                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Step {item.step}</p>
                <p className="font-bold text-gray-900 text-xs">{item.title}</p>
                <p className="text-[11px] text-gray-500 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA (Text & buttons only, no box) ── */}
        <div className="text-center pt-8 border-t border-gray-150">
          <h2 className="text-md font-bold text-gray-900 mb-1 font-bold">Ready to get started?</h2>
          <p className="text-xs text-gray-500 max-w-md mx-auto mb-5 leading-relaxed">
            Partner with a performance agency that understands your local market and delivers absolute clarity.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:shadow-md cursor-pointer"
            >
              Contact Us
            </Link>
            <a
              href="tel:9470352144"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-gray-200 bg-white hover:bg-gray-50 px-5 py-2.5 text-xs font-bold text-gray-700 shadow-sm transition cursor-pointer"
            >
              Call 9470352144
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
