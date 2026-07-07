import Link from "next/link";
import Script from "next/script";
import {
  FaGoogle,
  FaFacebook,
  FaChartLine,
  FaRocket,
  FaSearch,
  FaBullseye,
  FaVideo,
  FaCheckCircle,
  FaArrowRight,
  FaPhone,
  FaStar,
  FaUsers,
  FaTrophy,
  FaShieldAlt,
  FaBrain,
  FaLightbulb,
  FaHandshake,
  FaChartBar,
  FaGlobe,
  FaMobileAlt,
  FaRegClock,
  FaMapMarkerAlt,
} from "react-icons/fa";
import {
  MdOutlineVerified,
  MdAutoGraph,
  MdTrendingUp,
} from "react-icons/md";
import { BiTargetLock } from "react-icons/bi";
import { HiLightningBolt, HiSparkles } from "react-icons/hi";

const services = [
  {
    icon: FaSearch,
    iconClass: "text-blue-400",
    title: "SEO Services",
    desc: "Dominate Google SERPs with technical SEO, on-page optimization, and authoritative link building tailored for the Jharkhand market.",
    href: "/services/seo-services",
  },
  {
    icon: FaBullseye,
    iconClass: "text-blue-400",
    title: "Google Ads & PPC",
    desc: "Precision-targeted paid campaigns with maximum ROI. Every rupee works harder with our data-backed bidding strategies.",
    href: "/services/google-ads-ppc",
  },
  {
    icon: FaVideo,
    iconClass: "text-blue-400",
    title: "UGC Video Services",
    desc: "Authentic user-generated content that converts. Viral-ready videos built around real stories and social proof.",
    href: "/services/ugc-video-services",
  },
  {
    icon: FaFacebook,
    iconClass: "text-blue-400",
    title: "Social Media Marketing",
    desc: "Build loyal brand communities across Facebook, Instagram & LinkedIn with consistent, engaging content calendars.",
    href: "/services",
  },
  {
    icon: FaGlobe,
    iconClass: "text-blue-400",
    title: "Website Development",
    desc: "Fast, conversion-optimised websites built for performance, SEO-readiness, and stunning user experience.",
    href: "/services",
  },
  {
    icon: MdAutoGraph,
    iconClass: "text-blue-400",
    title: "Performance Analytics",
    desc: "Real-time dashboards and transparent reporting so you always know exactly where your budget is going.",
    href: "/services",
  },
];

const stats = [
  { value: "150+", label: "Clients Served", icon: FaUsers },
  { value: "5+", label: "Years in Jharkhand", icon: FaRegClock },
  { value: "3×", label: "Avg. ROI Delivered", icon: FaChartLine },
  { value: "98%", label: "Client Retention", icon: FaStar },
];

const trustCards = [
  {
    icon: FaGoogle,
    badge: "Certified",
    title: "Google Partner",
    desc: "Elite-level Google certifications ensuring your campaigns meet the highest industry standards for performance and compliance.",
  },
  {
    icon: FaFacebook,
    badge: "Certified",
    title: "Meta Blueprint",
    desc: "Expert strategy and execution across Facebook & Instagram to drive high-intent conversions and massive brand awareness.",
  },
  {
    icon: FaMapMarkerAlt,
    badge: "5+ Years",
    title: "Local Jharkhand Experts",
    desc: "Deep local expertise combined with national execution. We understand the Jharkhand consumer better than anyone.",
  },
  {
    icon: FaTrophy,
    badge: "Proven",
    title: "Results-Driven",
    desc: "Every campaign is anchored in data. We measure what matters and optimise relentlessly until we exceed your targets.",
  },
];

const processSteps = [
  {
    num: "01",
    icon: FaLightbulb,
    title: "Discovery & Audit",
    desc: "Deep-dive audit of your brand, competitors, and target audience. We map every opportunity before writing a single ad.",
  },
  {
    num: "02",
    icon: BiTargetLock,
    title: "Strategy & Planning",
    desc: "A bespoke 90-day roadmap with clear KPIs, channel mix, budget allocation, and content pillars tailored to your goals.",
  },
  {
    num: "03",
    icon: FaRocket,
    title: "Execution & Launch",
    desc: "Our certified specialists execute with precision—campaigns live, content published, pixels firing, funnels converting.",
  },
  {
    num: "04",
    icon: MdTrendingUp,
    title: "Optimise & Scale",
    desc: "Weekly reporting, continuous A/B testing, and smart budget scaling to compound your results month over month.",
  },
];

const cities = [
  { name: "Ranchi", desc: "Capital & HQ Market" },
  { name: "Jamshedpur", desc: "Industrial Hub" },
  { name: "Dhanbad", desc: "Mining Belt" },
  { name: "Bokaro", desc: "Steel City" },
  { name: "Hazaribagh", desc: "Education Hub" },
  { name: "Deoghar", desc: "Spiritual Capital" },
];

const aiFeatures = [
  { icon: FaBrain, text: "AI Overview & SGE Optimisation" },
  { icon: HiSparkles, text: "Zero-Click Answer Capture" },
  { icon: FaShieldAlt, text: "Entity & Knowledge Graph Presence" },
  { icon: HiLightningBolt, text: "Generative Engine Optimisation (GEO)" },
  { icon: MdOutlineVerified, text: "E-E-A-T Authority Building" },
  { icon: FaChartBar, text: "Predictive Analytics & Reporting" },
];

export default function Home() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://saninnovation.in/#organization",
        name: "San Innovation Eservice Pvt. Ltd.",
        url: "https://saninnovation.in/",
        description:
          "The leading Digital Marketing Agency in Ranchi and Jharkhand, specializing in performance-based SEO, PPC, and Website Development.",
        telephone: "9470352144",
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://saninnovation.in/#localbusiness",
        name: "San Innovation Eservice Pvt. Ltd.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ranchi",
          addressRegion: "Jharkhand",
          postalCode: "834001",
          addressCountry: "IN",
        },
        telephone: "9470352144",
      },
    ],
  };

  return (
    <>
      <Script id="schema-markup" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(schemaMarkup)}
      </Script>

      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <section className="w-full min-h-[88vh] flex items-center px-4 relative overflow-hidden py-16 border-b border-white/5">
        {/* Background accent */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-blue-800/8 rounded-full blur-[100px] -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-12 xl:gap-20 items-center">
          {/* Left */}
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 text-blue-400 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-[5px] mb-6">
              <FaMapMarkerAlt size={10} />
              Ranchi's #1 Digital Marketing Agency
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.2rem] xl:text-[3.6rem] font-extrabold tracking-tight leading-[1.07] mb-5 text-white">
              Digital Marketing That{" "}
              <span className="text-blue-500">Drives Real Growth</span>{" "}
              for Jharkhand Businesses
            </h1>

            <p className="text-gray-400 text-[15px] leading-relaxed max-w-lg mb-8">
              San Innovation is your performance-first partner for SEO, Google
              Ads, social media, and AI-ready content — built specifically for
              the Ranchi & Jharkhand market.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-[5px] text-sm font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]"
              >
                Get a Free Quote <FaArrowRight size={11} />
              </Link>
              <a
                href="tel:9470352144"
                className="inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-[5px] text-sm font-semibold transition-all"
              >
                <FaPhone size={11} className="text-blue-500" /> Call Now
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 pt-6 border-t border-white/8 w-full">
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="flex flex-col">
                    <span className="text-[22px] font-black text-white leading-none">{s.value}</span>
                    <span className="text-[11px] text-gray-500 mt-1 flex items-center gap-1.5">
                      <Icon size={10} className="text-blue-500" />
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right — Visual Panel */}
          <div className="hidden lg:flex flex-col gap-3">
            {/* Main metric card */}
            <div className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-[5px] bg-blue-600/15 border border-blue-600/20 flex items-center justify-center flex-shrink-0">
                <FaChartLine size={18} className="text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-gray-500 uppercase tracking-widest font-semibold mb-0.5">Organic Traffic Growth</div>
                <div className="text-2xl font-black text-white">+340%</div>
                <div className="text-[11px] text-blue-400 font-semibold mt-0.5 flex items-center gap-1">
                  <MdTrendingUp size={12} /> Average across clients · 6 months
                </div>
              </div>
            </div>

            {/* 4 metric cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: FaBullseye, label: "Leads Generated", val: "+180%", sub: "Avg. increase" },
                { icon: FaRocket, label: "Ad ROAS", val: "4.2×", sub: "Return on spend" },
                { icon: FaUsers, label: "Clients Served", val: "150+", sub: "Active clients" },
                { icon: FaStar, label: "Retention Rate", val: "98%", sub: "Annual retention" },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.label} className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-4 flex flex-col gap-1">
                    <Icon size={15} className="text-blue-500" />
                    <div className="text-xl font-black text-white mt-1">{c.val}</div>
                    <div className="text-[11px] text-gray-400 font-medium">{c.label}</div>
                    <div className="text-[10px] text-gray-600">{c.sub}</div>
                  </div>
                );
              })}
            </div>

            {/* Certified strip */}
            <div className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-4 flex items-center gap-5 flex-wrap">
              <span className="text-[10px] text-gray-600 uppercase tracking-widest font-bold whitespace-nowrap">Certified by</span>
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-gray-300">
                <FaGoogle size={13} className="text-blue-400" /> Google Partner
              </div>
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-gray-300">
                <FaFacebook size={13} className="text-blue-400" /> Meta Blueprint
              </div>
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-gray-300">
                <MdOutlineVerified size={14} className="text-blue-400" /> Verified Agency
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          SERVICES
      ══════════════════════════════ */}
      <section className="w-full py-20 px-4 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-3">Our Services</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-white">
              Everything Your Brand Needs to{" "}
              <span className="text-blue-500">Win Online</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              Full-stack digital marketing solutions designed to drive measurable growth for businesses across Jharkhand and beyond.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  href={svc.href}
                  key={svc.title}
                  className="group relative p-6 rounded-[5px] bg-[#0f0f0f] border border-white/8 hover:border-blue-600/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#111]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center">
                      <Icon size={18} className="text-blue-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[14px] font-bold text-white mb-1.5 group-hover:text-blue-400 transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-gray-500 text-[12px] leading-relaxed">
                        {svc.desc}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-gray-600 group-hover:text-blue-500 transition-colors">
                    Learn more <FaArrowRight size={9} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white px-6 py-2.5 rounded-[5px] text-sm font-semibold transition-all"
            >
              View All Services <FaArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          TRUST / EEAT
      ══════════════════════════════ */}
      <section className="w-full py-20 px-4 border-b border-white/5 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/3 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-3">Why Trust Us</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-white">
              Proven Expertise.{" "}
              <span className="text-blue-500">Local Impact.</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              We don't just claim results — we prove them. Here's why 150+ businesses across Jharkhand trust San Innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {trustCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="group p-6 rounded-[5px] bg-[#0f0f0f] border border-white/8 hover:border-blue-600/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-[5px] bg-blue-600/10 flex items-center justify-center">
                      <Icon size={20} className="text-blue-500" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-600/10 rounded-[5px] px-2.5 py-1 text-blue-400 border border-blue-600/20">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="text-[14px] font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-gray-500 text-[12px] leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          HOW WE WORK
      ══════════════════════════════ */}
      <section className="w-full py-20 px-4 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-3">Our Process</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3 text-white">
              From Strategy to{" "}
              <span className="text-blue-500">Scalable Results</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              A transparent, battle-tested 4-step framework that takes your brand from discovery to compounding digital growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="relative">
                  {i < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-7 left-[calc(100%-1px)] w-full h-px bg-gradient-to-r from-white/10 to-transparent z-10" />
                  )}
                  <div className="p-6 rounded-[5px] bg-[#0f0f0f] border border-white/8 hover:border-blue-600/30 hover:bg-[#111] transition-all duration-300 hover:-translate-y-0.5 h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl font-black text-white/10 leading-none">{step.num}</span>
                      <div className="w-8 h-8 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center">
                        <Icon size={15} className="text-blue-500" />
                      </div>
                    </div>
                    <h3 className="text-[14px] font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-gray-500 text-[12px] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          AI / GEO SECTION
      ══════════════════════════════ */}
      <section className="w-full py-20 px-4 border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-800/8 rounded-full blur-[100px] -z-10" />
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-3">Future-Proof SEO</p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-white">
                We Don't Just Rank on Google.{" "}
                <span className="text-blue-500">We Rank in AI Overviews Too.</span>
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Search is evolving. Generative AI is reshaping how people discover brands. We build strategies that capture both traditional search AND AI-generated answers — so your business stays visible no matter how the algorithm changes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {aiFeatures.map((f) => {
                  const Icon = f.icon;
                  return (
                    <div key={f.text} className="flex items-center gap-2.5 text-[13px] text-gray-300">
                      <div className="flex-shrink-0 w-6 h-6 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center">
                        <Icon size={12} className="text-blue-500" />
                      </div>
                      {f.text}
                    </div>
                  );
                })}
              </div>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-[5px] text-sm font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]"
              >
                Start Future-Proofing Now <FaArrowRight size={11} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: FaChartBar, label: "Organic Visibility", value: "+340%", sub: "Average increase" },
                { icon: FaRocket, label: "Lead Volume", value: "+180%", sub: "Average increase" },
                { icon: MdTrendingUp, label: "Conversion Rate", value: "+65%", sub: "Average lift" },
                { icon: FaMobileAlt, label: "Ad Spend Efficiency", value: "4.2×", sub: "ROAS average" },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="p-5 rounded-[5px] bg-[#0f0f0f] border border-white/8 hover:border-blue-600/30 transition-all">
                    <div className="w-8 h-8 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center mb-3">
                      <Icon size={15} className="text-blue-500" />
                    </div>
                    <div className="text-2xl font-black text-white">{card.value}</div>
                    <div className="text-[12px] font-semibold text-gray-300 mt-0.5">{card.label}</div>
                    <div className="text-[11px] text-gray-600 mt-0.5">{card.sub}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          LOCAL PRESENCE
      ══════════════════════════════ */}
      <section className="w-full py-20 px-4 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-3">Local Presence</p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-white">
                Deep Roots Across{" "}
                <span className="text-blue-500">All of Jharkhand</span>
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                We're not a remote agency guessing at your market. We live and work in Jharkhand — understanding local dialects, consumer behaviours, seasonal trends, and competitive landscapes across every major city.
              </p>
              {[
                "Local campaigns that resonate with real Jharkhand audiences",
                "On-ground understanding of regional competitor strategies",
                "National-level execution with hyperlocal targeting precision",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 mb-3">
                  <FaCheckCircle className="text-blue-500 flex-shrink-0 mt-0.5" size={13} />
                  <span className="text-[13px] text-gray-300">{item}</span>
                </div>
              ))}
              <div className="mt-7">
                <Link
                  href="/ranchi"
                  className="inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white px-5 py-2.5 rounded-[5px] text-sm font-semibold transition-all"
                >
                  Our Ranchi Office <FaArrowRight size={11} />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {cities.map((city) => (
                <div
                  key={city.name}
                  className="flex items-center gap-3 p-4 rounded-[5px] bg-[#0f0f0f] border border-white/8 hover:border-blue-600/30 hover:bg-[#111] transition-all duration-300 group cursor-default"
                >
                  <div className="w-7 h-7 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center text-blue-500 flex-shrink-0">
                    <FaMapMarkerAlt size={12} />
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-white group-hover:text-blue-400 transition-colors">{city.name}</div>
                    <div className="text-[10px] text-gray-600">{city.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          FINAL CTA
      ══════════════════════════════ */}
      <section className="w-full py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <div className="rounded-[5px] border border-white/10 bg-[#0f0f0f] p-10 md:p-14 text-center">
            <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 text-blue-400 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-[5px] mb-6">
              <FaHandshake size={11} />
              Free Strategy Session
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-white">
              Let's Build Your Brand's{" "}
              <span className="text-blue-500">Digital Future Together</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto mb-8 leading-relaxed">
              Book a free 30-minute strategy session with our team. No obligation — just clear, actionable insights on how to grow your business online in Jharkhand and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-[5px] text-sm font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]"
              >
                Book a Free Consultation <FaArrowRight size={11} />
              </Link>
              <a
                href="tel:9470352144"
                className="inline-flex items-center justify-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white px-8 py-3.5 rounded-[5px] text-sm font-semibold transition-all"
              >
                <FaPhone size={12} className="text-blue-500" /> Call 9470352144
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-white/8">
              {["No long-term lock-in", "Transparent pricing", "Dedicated account manager", "Monthly performance reports"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-[11px] text-gray-500">
                  <FaCheckCircle className="text-blue-500" size={11} /> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
