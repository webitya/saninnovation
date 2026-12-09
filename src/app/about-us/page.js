export const metadata = {
  title: "About San Innovation Eservice Pvt. Ltd. | Ranchi Digital Agency",
  description:
    "Our agency story, philosophy, and mission. Performance-driven digital marketing built in Ranchi, Jharkhand.",
};

import Link from "next/link";
import {
  FaArrowRight,
  FaChartLine,
  FaGoogle,
  FaBullseye,
  FaRocket,
  FaSearch,
  FaShieldAlt,
  FaHandshake,
  FaPhone,
} from "react-icons/fa";
import { MdAutoGraph } from "react-icons/md";

const statItems = [
  { value: "5+ Years", label: "On-ground Jharkhand market expertise", icon: FaChartLine },
  { value: "250+", label: "Digital campaigns delivered", icon: FaRocket },
  { value: "150+", label: "Active & retained business partners", icon: FaGoogle },
  { value: "98%", label: "Annual client retention rate", icon: FaBullseye },
];

const differentiators = [
  {
    title: "Local Expertise With National Systems",
    desc: "We combine deep intuition for Ranchi and Jharkhand buyers with technical execution standards trusted across India.",
    icon: FaSearch,
  },
  {
    title: "Built for AI-First Search & GEO",
    desc: "Every content and site architecture plan is engineered for Google SERPs, AI Overviews, and E-E-A-T authority.",
    icon: MdAutoGraph,
  },
  {
    title: "Transparent, Direct Delivery",
    desc: "You work directly with your campaign coordinators—no hidden agency layers, clear ROI reporting, and zero lock-in traps.",
    icon: FaShieldAlt,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Audit & Discovery",
    text: "Identify your highest-leverage opportunities from technical SEO health and local GBP signals to ad funnel leaks.",
  },
  {
    step: "02",
    title: "Authority & Architecture",
    text: "Build lasting credibility through entity-rich content, regional citations, and trustworthy brand positioning.",
  },
  {
    step: "03",
    title: "Focused Execution",
    text: "Launch precision search, Meta, and UGC campaigns calibrated to generate qualified enquiries and sales.",
  },
  {
    step: "04",
    title: "Compound & Scale",
    text: "Review transparent monthly metrics, refine winning creatives, and scale budgets strictly on proven ROI.",
  },
];

export default function AboutUs() {
  return (
    <div className="w-full bg-white">
      {/* 1. EDITORIAL HEADER */}
      <section className="w-full bg-grid-light py-9 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto text-center space-y-3.5">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0A2E4D] tracking-tight leading-[1.1]">
            A Digital Partner Built on{" "}
            <span className="text-[#1463B8]">Accountability &amp; Trust</span>
          </h1>
          <p className="text-[#475569] text-[15.5px] sm:text-[16px] leading-[1.6] max-w-2xl mx-auto">
            We partner with ambitious businesses in Ranchi and across India to turn search, paid ads, and digital experiences into measurable revenue.
          </p>
        </div>
      </section>

      {/* 2. ORIGIN STORY & ILLUSTRATION */}
      <section className="w-full bg-white py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid gap-8 lg:gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] leading-tight">
              Why We Started San Innovation in Ranchi
            </h2>
            <p className="text-[14.5px] text-[#475569] leading-[1.65]">
              San Innovation Eservice Pvt. Ltd. began with a clear observation: too many local businesses across Jharkhand were investing in digital marketing without ever seeing honest, verifiable returns. Outside agencies rarely understood local buyer trust, regional search habits, or seasonal demand across Ranchi, Jamshedpur, Dhanbad, and Bokaro.
            </p>
            <p className="text-[14.5px] text-[#475569] leading-[1.65]">
              We built our team around one principle—measurable progress over vanity clicks. Today, our specialists manage technical SEO, Google Ads, Meta UGC campaigns, and fast web engineering with direct coordinator access and zero long-term lock-in contracts.
            </p>

            <div className="grid gap-5 sm:grid-cols-2 pt-3">
              <div className="border-l-2 border-[#F16336] pl-4 space-y-1">
                <h3 className="font-bold text-[#0A2E4D] text-[14.5px]">Our Mission</h3>
                <p className="text-[13.5px] text-[#475569] leading-relaxed">
                  Deliver digital growth that is transparent, accountable, and built to compound over time.
                </p>
              </div>
              <div className="border-l-2 border-[#1463B8] pl-4 space-y-1">
                <h3 className="font-bold text-[#0A2E4D] text-[14.5px]">Our Promise</h3>
                <p className="text-[13.5px] text-[#475569] leading-relaxed">
                  Provide direct specialist access, clear monthly ROI metrics, and zero confusing jargon.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 w-24 h-24 rounded-full bg-[#F16336]/15"
              />
              <div className="relative bg-[#F7F9FC] border border-[#E2E8F0] rounded-lg p-4 shadow-xs">
                <img
                  src="/about_us_illustration.png"
                  alt="San Innovation Digital Marketing Consultation"
                  className="w-full h-44 sm:h-52 object-contain rounded"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. KPI STRIP */}
      <section className="w-full bg-dots-sand py-9 px-4 sm:px-6 lg:px-8 border-t border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto grid gap-6 grid-cols-2 lg:grid-cols-4">
          {statItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.value} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-white border border-[#E2E8F0] text-[#F16336] flex items-center justify-center shrink-0">
                  <Icon size={16} />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-[#0A2E4D] tabular-nums leading-none">
                    {item.value}
                  </div>
                  <p className="text-[12.5px] text-[#475569] mt-1 leading-snug">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. WHAT SETS US APART — Deep Navy Band */}
      <section className="w-full bg-grid-navy py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              How We Work Differently
            </h2>
            <p className="text-[#CBD5E1] text-[14.5px] mt-2 max-w-2xl mx-auto">
              Every engagement combines local market clarity with disciplined technical systems.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {differentiators.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="bg-white rounded-lg p-6 shadow-[0_14px_30px_rgba(6,26,44,0.25)]"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center mb-4">
                    <Icon size={17} />
                  </div>
                  <h3 className="text-[16.5px] font-bold text-[#0A2E4D] mb-2">{d.title}</h3>
                  <p className="text-[13.5px] text-[#475569] leading-relaxed">{d.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 4-STEP OPERATIONAL PROCESS */}
      <section className="w-full bg-grid-light py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-9">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tracking-tight">
              Our Operational Process
            </h2>
            <p className="text-[#475569] text-[14.5px] mt-2 max-w-xl mx-auto">
              A clear four-stage rhythm from initial audit to compounding digital growth.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="bg-white/95 border border-[#E2E8F0] rounded-lg p-5 hover:border-[#F16336] transition-colors"
              >
                <div className="text-2xl font-extrabold text-[#1463B8]/30 tabular-nums mb-2">
                  {item.step}
                </div>
                <h3 className="text-[15.5px] font-bold text-[#0A2E4D] mb-1.5">{item.title}</h3>
                <p className="text-[13.5px] text-[#475569] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-9 pt-7 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center shrink-0">
                <FaHandshake size={15} />
              </div>
              <div>
                <div className="text-[14.5px] font-bold text-[#0A2E4D]">
                  Want to meet the specialists executing your campaigns?
                </div>
                <div className="text-[13px] text-[#64748B]">
                  Get to know our certified SEO, PPC, and creative leads.
                </div>
              </div>
            </div>
            <Link
              href="/about-us/our-team"
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#1463B8] hover:text-[#0A2E4D] transition-colors shrink-0"
            >
              Meet Our Team <FaArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA BAND */}
      <section className="w-full bg-grid-navy py-11 sm:py-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Ready to Partner With San Innovation?
          </h2>
          <p className="text-[#CBD5E1] text-[14.5px] leading-relaxed">
            Book a free consultation with our Ranchi team for clear, honest recommendations tailored to your business goals.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-1">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] px-6 py-3 text-[14px] font-semibold text-white transition-colors"
            >
              Book a Consultation <FaArrowRight size={11} />
            </Link>
            <a
              href="tel:9470352144"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 hover:bg-white/10 px-6 py-3 text-[14px] font-semibold text-white transition-colors tabular-nums"
            >
              <FaPhone size={12} /> Call 9470352144
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
