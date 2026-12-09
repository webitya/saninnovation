export const metadata = {
  title: "Digital Marketing Agency in Ranchi | Hyperlocal Focus",
  description:
    "San Innovation is the premier Digital Marketing Agency in Ranchi. We combine Jharkhand market insight with high-ROI SEO, PPC, and UGC campaigns.",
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
    title: "Local Audience Insight",
    content:
      "We build campaigns around Jharkhand-specific search intent, regional buying habits, and seasonal demand.",
    icon: FaUsers,
  },
  {
    title: "Faster Campaign Rhythm",
    content:
      "A responsive, locally grounded team means quicker launch cycles, tighter feedback loops, and faster optimization.",
    icon: FaChartLine,
  },
  {
    title: "Cost-Efficient Targeting",
    content:
      "Smarter geo-fencing and lower wasted clicks help Ranchi businesses stretch every marketing rupee further.",
    icon: FaLightbulb,
  },
  {
    title: "Stronger Community Trust",
    content:
      "Your brand speaks naturally in local context across Google Maps, search results, and creator-led video feeds.",
    icon: FaShieldAlt,
  },
];

const localServices = [
  {
    href: "/services/seo-services",
    icon: FaSearch,
    title: "SEO Services in Ranchi",
    desc: "Local SEO, Google Business Profile optimization, regional citations, and high-E-E-A-T content.",
  },
  {
    href: "/services/google-ads-ppc",
    icon: FaBullseye,
    title: "PPC Management in Ranchi",
    desc: "High-intent search and call-focused campaigns engineered for rapid local customer acquisition.",
  },
  {
    href: "/services/ugc-video-services",
    icon: FaVideo,
    title: "UGC Video for Local Brands",
    desc: "Creator-sourced vertical video stories and Meta ads tailored for Ranchi and Jharkhand audiences.",
  },
];

const stats = [
  { value: "5+", label: "Years in Ranchi" },
  { value: "150+", label: "Local Clients" },
  { value: "3×", label: "Avg. ROI Delivered" },
  { value: "98%", label: "Client Retention" },
];

const jharkhandCities = [
  { name: "Ranchi", role: "Headquarters & Capital Market" },
  { name: "Jamshedpur", role: "Industrial & Retail Hub" },
  { name: "Dhanbad", role: "Commerce & Mining Belt" },
  { name: "Bokaro", role: "Steel City & Education" },
  { name: "Hazaribagh", role: "Education & Regional Trade" },
  { name: "Deoghar", role: "Hospitality & Tourism" },
];

export default function Ranchi() {
  return (
    <div className="w-full bg-white">
      {/* 1. HERO */}
      <section className="w-full bg-grid-light py-9 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0A2E4D] tracking-tight leading-[1.1]">
            Local Marketing for Ranchi Brands That Need{" "}
            <span className="text-[#1463B8]">Fast, Measurable Growth</span>
          </h1>
          <p className="mx-auto max-w-2xl text-[15.5px] text-[#475569] leading-[1.6]">
            San Innovation pairs on-ground Jharkhand market insight with disciplined SEO, Google Ads, and UGC video campaigns to help Ranchi businesses win high-intent customers online.
          </p>
          <div className="pt-1 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] px-6 py-3 text-[14px] font-semibold text-white transition-colors"
            >
              Book a Ranchi Strategy Call <FaArrowRight size={11} />
            </Link>
            <a
              href="tel:9470352144"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] px-5 py-3 text-[14px] font-semibold text-[#0A2E4D] transition-colors tabular-nums"
            >
              <FaPhone size={12} className="text-[#1463B8]" /> 9470352144
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-7 mt-4 border-t border-[#E2E8F0] max-w-3xl mx-auto">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-xl sm:text-2xl font-extrabold text-[#0A2E4D] tabular-nums">
                  {s.value}
                </div>
                <div className="text-[12.5px] text-[#64748B] font-medium mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. HYPERLOCAL ADVANTAGE + LOCAL SERVICES */}
      <section className="w-full bg-grid-navy py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                A Hyperlocal Advantage That Moves Faster
              </h2>
              <p className="text-[#CBD5E1] text-[14.5px] mt-1.5 leading-relaxed">
                Understanding how Ranchi customers search on Maps, evaluate reviews, and make enquiry calls saves months of wasted ad spend.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {advantages.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-white rounded-lg p-5 shadow-[0_12px_28px_rgba(6,26,44,0.22)]"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center mb-3">
                      <Icon size={15} />
                    </div>
                    <h3 className="text-[15.5px] font-bold text-[#0A2E4D] mb-1">{item.title}</h3>
                    <p className="text-[13.5px] leading-relaxed text-[#475569]">{item.content}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-lg p-6 shadow-[0_14px_34px_rgba(6,26,44,0.26)]">
            <h2 className="text-[18px] font-bold text-[#0A2E4D] mb-4">
              Core Ranchi Growth Services
            </h2>
            <div className="space-y-3.5">
              {localServices.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.href}
                    href={s.href}
                    className="group flex gap-3.5 rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] hover:bg-white hover:border-[#1463B8] p-4 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-md bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center shrink-0">
                      <Icon size={14} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[14.5px] font-bold text-[#0A2E4D] group-hover:text-[#1463B8] transition-colors">
                        {s.title}
                      </div>
                      <p className="text-[13px] text-[#475569] mt-0.5 leading-relaxed">{s.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. JHARKHAND CITIES WE SERVE */}
      <section className="w-full bg-dots-sand py-11 sm:py-13 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D]">
              Serving Businesses Across Jharkhand
            </h2>
            <p className="text-[#475569] text-[14.5px] mt-2 max-w-xl mx-auto">
              Headquartered in Ranchi with active regional campaigns across all major commercial hubs.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {jharkhandCities.map((city) => (
              <div
                key={city.name}
                className="bg-white rounded-lg border border-[#E2E8F0] p-4 text-center shadow-xs"
              >
                <div className="w-8 h-8 rounded-full bg-[#FFF3EE] text-[#F16336] flex items-center justify-center mx-auto mb-2.5">
                  <FaMapMarkerAlt size={13} />
                </div>
                <div className="text-[14.5px] font-bold text-[#0A2E4D]">{city.name}</div>
                <div className="text-[11.5px] text-[#64748B] mt-0.5">{city.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="w-full bg-grid-light py-11 sm:py-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D]">
            Ready to Grow With a Ranchi-First Partner?
          </h2>
          <p className="text-[#475569] text-[14.5px] leading-relaxed">
            Get a clear, actionable growth plan built around your local market, customer journey, and revenue targets.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-1">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] px-6 py-3 text-[14px] font-semibold text-white transition-colors"
            >
              Book a Strategy Call <FaArrowRight size={11} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] px-6 py-3 text-[14px] font-semibold text-[#0A2E4D] transition-colors"
            >
              View Service Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
