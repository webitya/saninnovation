import Link from "next/link";
import Script from "next/script";
import {
  FaGoogle,
  FaFacebook,
  FaMapMarkerAlt,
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
  FaCog,
  FaGlobe,
  FaMobileAlt,
  FaRegClock,
  FaCity,
} from "react-icons/fa";
import {
  HiSparkles,
  HiOutlineLightningBolt,
  HiOutlineChartBar,
} from "react-icons/hi";
import { BiTargetLock, BiTrendingUp } from "react-icons/bi";
import { MdOutlineVerified, MdAutoGraph } from "react-icons/md";

const services = [
  {
    icon: <FaSearch className="text-blue-400" size={22} />,
    title: "SEO Services",
    desc: "Dominate Google SERPs with technical SEO, on-page optimization, and authoritative link building tailored for the Jharkhand market.",
    href: "/services/seo-services",
    color: "from-blue-500/10 to-blue-600/5",
    border: "border-blue-500/20 hover:border-blue-500/50",
  },
  {
    icon: <FaBullseye className="text-purple-400" size={22} />,
    title: "Google Ads & PPC",
    desc: "Precision-targeted paid campaigns with maximum ROI. Every rupee works harder with our data-backed bidding strategies.",
    href: "/services/google-ads-ppc",
    color: "from-purple-500/10 to-purple-600/5",
    border: "border-purple-500/20 hover:border-purple-500/50",
  },
  {
    icon: <FaVideo className="text-pink-400" size={22} />,
    title: "UGC Video Services",
    desc: "Authentic user-generated content that converts. Viral-ready videos built around real stories and social proof.",
    href: "/services/ugc-video-services",
    color: "from-pink-500/10 to-pink-600/5",
    border: "border-pink-500/20 hover:border-pink-500/50",
  },
  {
    icon: <FaFacebook className="text-sky-400" size={22} />,
    title: "Social Media Marketing",
    desc: "Build loyal brand communities across Facebook, Instagram & LinkedIn with consistent, engaging content calendars.",
    href: "/services",
    color: "from-sky-500/10 to-sky-600/5",
    border: "border-sky-500/20 hover:border-sky-500/50",
  },
  {
    icon: <FaGlobe className="text-emerald-400" size={22} />,
    title: "Website Development",
    desc: "Fast, conversion-optimised websites built for performance, SEO-readiness, and stunning user experience.",
    href: "/services",
    color: "from-emerald-500/10 to-emerald-600/5",
    border: "border-emerald-500/20 hover:border-emerald-500/50",
  },
  {
    icon: <MdAutoGraph className="text-amber-400" size={24} />,
    title: "Performance Analytics",
    desc: "Real-time dashboards and transparent reporting so you always know exactly where your budget is going and what's working.",
    href: "/services",
    color: "from-amber-500/10 to-amber-600/5",
    border: "border-amber-500/20 hover:border-amber-500/50",
  },
];

const stats = [
  { value: "150+", label: "Clients Served", icon: <FaUsers size={16} /> },
  { value: "5+", label: "Years in Jharkhand", icon: <FaRegClock size={16} /> },
  { value: "3×", label: "Avg. ROI Delivered", icon: <FaChartLine size={16} /> },
  { value: "98%", label: "Client Retention", icon: <FaStar size={16} /> },
];

const trustCards = [
  {
    icon: <FaGoogle size={28} className="text-blue-400" />,
    badge: "Certified",
    title: "Google Partner",
    desc: "Elite-level Google certifications ensuring your campaigns meet the highest industry standards for performance and compliance.",
    highlight: "bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: <FaFacebook size={28} className="text-sky-400" />,
    badge: "Certified",
    title: "Meta Blueprint",
    desc: "Expert strategy and execution across Facebook & Instagram to drive high-intent conversions and massive brand awareness.",
    highlight: "bg-sky-500/10 border-sky-500/20",
  },
  {
    icon: <FaMapMarkerAlt size={28} className="text-emerald-400" />,
    badge: "5+ Years",
    title: "Local Jharkhand Experts",
    desc: "Deep local expertise combined with national execution. We understand the Jharkhand consumer better than anyone.",
    highlight: "bg-emerald-500/10 border-emerald-500/20",
  },
  {
    icon: <FaTrophy size={28} className="text-amber-400" />,
    badge: "Proven",
    title: "Results-Driven",
    desc: "Every campaign is anchored in data. We measure what matters and optimise relentlessly until we exceed your targets.",
    highlight: "bg-amber-500/10 border-amber-500/20",
  },
];

const processSteps = [
  {
    num: "01",
    icon: <FaLightbulb size={18} className="text-blue-400" />,
    title: "Discovery & Audit",
    desc: "Deep-dive audit of your brand, competitors, and target audience. We map every opportunity before writing a single ad.",
  },
  {
    num: "02",
    icon: <BiTargetLock size={18} className="text-purple-400" />,
    title: "Strategy & Planning",
    desc: "A bespoke 90-day roadmap with clear KPIs, channel mix, budget allocation, and content pillars tailored to your goals.",
  },
  {
    num: "03",
    icon: <FaRocket size={18} className="text-pink-400" />,
    title: "Execution & Launch",
    desc: "Our certified specialists execute with precision—campaigns live, content published, pixels firing, funnels converting.",
  },
  {
    num: "04",
    icon: <BiTrendingUp size={18} className="text-emerald-400" />,
    title: "Optimise & Scale",
    desc: "Weekly reporting, continuous A/B testing, and smart budget scaling to compound your results month over month.",
  },
];

const cities = [
  { name: "Ranchi", icon: <FaCity size={14} />, desc: "Capital & HQ Market" },
  { name: "Jamshedpur", icon: <FaCity size={14} />, desc: "Industrial Hub" },
  { name: "Dhanbad", icon: <FaCity size={14} />, desc: "Mining Belt" },
  { name: "Bokaro", icon: <FaCity size={14} />, desc: "Steel City" },
  { name: "Hazaribagh", icon: <FaCity size={14} />, desc: "Education Hub" },
  { name: "Deoghar", icon: <FaCity size={14} />, desc: "Spiritual Capital" },
];

const aiFeatures = [
  {
    icon: <FaBrain size={16} className="text-purple-400" />,
    text: "AI Overview & SGE Optimisation",
  },
  {
    icon: <HiSparkles size={16} className="text-blue-400" />,
    text: "Zero-Click Answer Capture",
  },
  {
    icon: <FaShieldAlt size={16} className="text-emerald-400" />,
    text: "Entity & Knowledge Graph Presence",
  },
  {
    icon: <HiOutlineLightningBolt size={16} className="text-amber-400" />,
    text: "Generative Engine Optimisation (GEO)",
  },
  {
    icon: <MdOutlineVerified size={16} className="text-pink-400" />,
    text: "E-E-A-T Authority Building",
  },
  {
    icon: <HiOutlineChartBar size={16} className="text-sky-400" />,
    text: "Predictive Analytics & Reporting",
  },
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
        logo: "https://saninnovation.in/images/san-innovation-logo.svg",
        description:
          "The leading Digital Marketing Agency in Ranchi and Jharkhand, specializing in performance-based SEO, PPC, and Website Development.",
        sameAs: [
          "https://www.facebook.com/[YourPageHandle]",
          "https://www.linkedin.com/company/san-innovation-eservice-pvt-ltd",
          "https://twitter.com/[YourHandle]",
        ],
      },
      {
        "@type": "WebSite",
        url: "https://saninnovation.in/",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://saninnovation.in/search?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://saninnovation.in/#localbusiness",
        name: "San Innovation Eservice Pvt. Ltd.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "[Insert Full Street Address Here]",
          addressLocality: "Ranchi",
          addressRegion: "Jharkhand",
          postalCode: "834001",
          addressCountry: "IN",
        },
        telephone: "9470352144",
        priceRange: "$$",
        serviceType: "Digital Marketing Agency",
        areaServed: [
          { "@type": "State", name: "Jharkhand" },
          { "@type": "Country", name: "India" },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="schema-markup"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schemaMarkup)}
      </Script>

      {/* ═══════════════════════════════════════
          HERO SECTION — Compact Two-Column
      ═══════════════════════════════════════ */}
      <section className="w-full min-h-[80vh] flex items-center px-4 relative overflow-hidden py-12">
        {/* Background glows */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[500px] bg-blue-600/12 rounded-full blur-[130px] -z-10 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[110px] -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-10 xl:gap-16 items-center">

          {/* ── Left Column ── */}
          <div className="flex flex-col items-start">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.2rem] xl:text-[3.6rem] font-extrabold tracking-tight leading-[1.07] mb-5">
              Digital Marketing That{" "}
              <span className="text-gradient">Drives Real Growth</span>{" "}
              for Jharkhand Businesses
            </h1>

            <p className="text-gray-400 text-[15px] leading-relaxed max-w-lg mb-7">
              San Innovation is your performance-first partner for SEO, Google
              Ads, social media, and AI-ready content — built specifically for
              the Ranchi &amp; Jharkhand market.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 mb-8">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-accent hover:bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-bold transition-all shadow-[0_0_20px_rgba(59,130,246,0.35)] hover:shadow-[0_0_30px_rgba(59,130,246,0.55)]"
              >
                Get a Free Quote <FaArrowRight size={11} />
              </Link>
              <a
                href="tel:9470352144"
                className="inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-full text-sm font-semibold transition-all"
              >
                <FaPhone size={11} /> Call Now
              </a>
            </div>

            {/* Mini stats row */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-white/8">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-[22px] font-black text-white leading-none">{s.value}</span>
                  <span className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
                    <span className="text-white/30">{s.icon}</span>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right Column — Visual Panel ── */}
          <div className="hidden lg:flex flex-col gap-3">
            {/* Main metric card */}
            <div className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-sm p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                <FaChartLine size={18} className="text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-gray-500 uppercase tracking-widest font-semibold mb-0.5">Organic Traffic Growth</div>
                <div className="text-2xl font-black text-white">+340%</div>
                <div className="text-[11px] text-emerald-400 font-semibold mt-0.5 flex items-center gap-1">
                  <BiTrendingUp size={12} /> Average across clients · 6 months
                </div>
              </div>
            </div>

            {/* Two-col small cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: <FaBullseye size={16} className="text-purple-400" />, label: "Leads Generated", val: "+180%", color: "bg-purple-500/10 border-purple-500/20" },
                { icon: <FaRocket size={16} className="text-pink-400" />, label: "Ad ROAS", val: "4.2×", color: "bg-pink-500/10 border-pink-500/20" },
                { icon: <FaUsers size={16} className="text-sky-400" />, label: "Clients Served", val: "150+", color: "bg-sky-500/10 border-sky-500/20" },
                { icon: <FaStar size={16} className="text-amber-400" />, label: "Retention Rate", val: "98%", color: "bg-amber-500/10 border-amber-500/20" },
              ].map((c) => (
                <div key={c.label} className={`rounded-xl border ${c.color} p-4 flex flex-col gap-2`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${c.color}`}>
                    {c.icon}
                  </div>
                  <div className="text-xl font-black text-white">{c.val}</div>
                  <div className="text-[11px] text-gray-500 font-medium">{c.label}</div>
                </div>
              ))}
            </div>

            {/* Trust logos strip */}
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4 flex items-center gap-5">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold whitespace-nowrap">Certified by</span>
              <div className="flex items-center gap-5 flex-wrap">
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-gray-300">
                  <FaGoogle size={14} className="text-blue-400" /> Google Partner
                </div>
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-gray-300">
                  <FaFacebook size={14} className="text-sky-400" /> Meta Blueprint
                </div>
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-gray-300">
                  <MdOutlineVerified size={15} className="text-emerald-400" /> Verified Agency
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════
          SERVICES SECTION
      ═══════════════════════════════════════ */}
      <section className="w-full py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
              Everything Your Brand Needs to{" "}
              <span className="text-gradient">Win Online</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              Full-stack digital marketing solutions designed to drive
              measurable growth for businesses across Jharkhand and beyond.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((svc) => (
              <Link
                href={svc.href}
                key={svc.title}
                className={`group relative p-6 rounded-2xl bg-gradient-to-br ${svc.color} border ${svc.border} transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.3)]`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {svc.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-bold text-white mb-1.5 group-hover:text-blue-300 transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-gray-400 text-[13px] leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-white/40 group-hover:text-blue-400 transition-colors">
                  Learn more <FaArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all"
            >
              View All Services <FaArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          WHY TRUST US — EEAT SECTION
      ═══════════════════════════════════════ */}
      <section className="w-full py-20 px-4 border-t border-white/10 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/3 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
              Proven Expertise.{" "}
              <span className="text-gradient">Local Impact.</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              We don't just claim results — we prove them. Here's why 150+
              businesses across Jharkhand trust San Innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {trustCards.map((card) => (
              <div
                key={card.title}
                className={`group p-6 rounded-2xl bg-gradient-to-br ${card.highlight} border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.25)]`}
              >
                <div className="flex items-center justify-between mb-4">
                  {card.icon}
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-white/10 rounded-full px-2.5 py-1 text-white/60">
                    {card.badge}
                  </span>
                </div>
                <h3 className="text-[15px] font-bold text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-gray-400 text-[13px] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          HOW WE WORK — PROCESS SECTION
      ═══════════════════════════════════════ */}
      <section className="w-full py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
              From Strategy to{" "}
              <span className="text-gradient">Scalable Results</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              A transparent, battle-tested 4-step framework that takes your
              brand from discovery to compounding digital growth.
            </p>
          </div>

          {/* Steps grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.map((step, i) => (
              <div key={step.num} className="relative">
                {/* Connector line */}
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-7 left-[calc(100%-1px)] w-full h-px bg-gradient-to-r from-white/10 to-transparent z-10" />
                )}
                <div className="p-6 rounded-2xl bg-white/3 border border-white/8 hover:border-white/15 hover:bg-white/5 transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl font-black text-white/10 leading-none">
                      {step.num}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                      {step.icon}
                    </div>
                  </div>
                  <h3 className="text-[15px] font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-[13px] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FUTURE-PROOF — AI / GEO SECTION
      ═══════════════════════════════════════ */}
      <section className="w-full py-20 px-4 relative overflow-hidden border-t border-white/10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/8 rounded-full blur-[100px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/8 rounded-full blur-[100px] -z-10" />
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left copy */}
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                We Don't Just Rank on Google.{" "}
                <span className="text-gradient">
                  We Rank in AI Overviews Too.
                </span>
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Search is evolving. Generative AI is reshaping how people
                discover brands. We build strategies that capture both
                traditional search AND AI-generated answers — so your business
                stays visible no matter how the algorithm changes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {aiFeatures.map((f) => (
                  <div
                    key={f.text}
                    className="flex items-center gap-2.5 text-[13px] text-gray-300"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center">
                      {f.icon}
                    </div>
                    {f.text}
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 bg-accent hover:bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-bold transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                >
                  Start Future-Proofing Now <FaArrowRight size={11} />
                </Link>
              </div>
            </div>

            {/* Right info cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  icon: <FaChartBar size={20} className="text-blue-400" />,
                  label: "Organic Visibility",
                  value: "+340%",
                  sub: "Average increase",
                  bg: "from-blue-500/10 to-blue-600/5 border-blue-500/20",
                },
                {
                  icon: <FaRocket size={20} className="text-purple-400" />,
                  label: "Lead Volume",
                  value: "+180%",
                  sub: "Average increase",
                  bg: "from-purple-500/10 to-purple-600/5 border-purple-500/20",
                },
                {
                  icon: <BiTrendingUp size={20} className="text-emerald-400" />,
                  label: "Conversion Rate",
                  value: "+65%",
                  sub: "Average lift",
                  bg: "from-emerald-500/10 to-emerald-600/5 border-emerald-500/20",
                },
                {
                  icon: <FaMobileAlt size={20} className="text-pink-400" />,
                  label: "Ad Spend Efficiency",
                  value: "4.2×",
                  sub: "ROAS average",
                  bg: "from-pink-500/10 to-pink-600/5 border-pink-500/20",
                },
              ].map((card) => (
                <div
                  key={card.label}
                  className={`p-5 rounded-2xl bg-gradient-to-br ${card.bg} border`}
                >
                  {card.icon}
                  <div className="mt-3 text-2xl font-black text-white">
                    {card.value}
                  </div>
                  <div className="text-[12px] font-semibold text-white/80 mt-0.5">
                    {card.label}
                  </div>
                  <div className="text-[11px] text-gray-500 mt-0.5">
                    {card.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          LOCAL PRESENCE — CITIES SECTION
      ═══════════════════════════════════════ */}
      <section className="w-full py-20 px-4 border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                Deep Roots Across{" "}
                <span className="text-gradient">All of Jharkhand</span>
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                We're not a remote agency guessing at your market. We live and
                work in Jharkhand — understanding local dialects, consumer
                behaviours, seasonal trends, and competitive landscapes across
                every major city.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <FaCheckCircle className="text-emerald-400 flex-shrink-0" size={14} />
                <span className="text-[13px] text-gray-300">
                  Local campaigns that resonate with real Jharkhand audiences
                </span>
              </div>
              <div className="flex items-center gap-3 mt-2.5">
                <FaCheckCircle className="text-emerald-400 flex-shrink-0" size={14} />
                <span className="text-[13px] text-gray-300">
                  On-ground understanding of regional competitor strategies
                </span>
              </div>
              <div className="flex items-center gap-3 mt-2.5">
                <FaCheckCircle className="text-emerald-400 flex-shrink-0" size={14} />
                <span className="text-[13px] text-gray-300">
                  National-level execution with hyperlocal targeting precision
                </span>
              </div>
              <div className="mt-7">
                <Link
                  href="/ranchi"
                  className="inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
                >
                  Our Ranchi Office <FaArrowRight size={11} />
                </Link>
              </div>
            </div>

            {/* Cities grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {cities.map((city) => (
                <div
                  key={city.name}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/3 border border-white/8 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all duration-300 group cursor-default"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    {city.icon}
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {city.name}
                    </div>
                    <div className="text-[11px] text-gray-500">{city.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FINAL CTA SECTION
      ═══════════════════════════════════════ */}
      <section className="w-full py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/8 via-purple-600/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <div className="rounded-3xl border border-white/10 bg-white/3 p-10 md:p-14 text-center backdrop-blur-sm">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
              Let's Build Your Brand's{" "}
              <span className="text-gradient">Digital Future Together</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto mb-8 leading-relaxed">
              Book a free 30-minute strategy session with our team. No
              obligation — just clear, actionable insights on how to grow your
              business online in Jharkhand and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-blue-600 text-white px-8 py-3.5 rounded-full text-sm font-bold transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]"
              >
                Book a Free Consultation <FaArrowRight size={11} />
              </Link>
              <a
                href="tel:9470352144"
                className="inline-flex items-center justify-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-all"
              >
                <FaPhone size={12} /> Call 9470352144
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 pt-8 border-t border-white/8">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <FaCheckCircle className="text-emerald-400" size={12} />
                No long-term lock-in
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <FaCheckCircle className="text-emerald-400" size={12} />
                Transparent pricing
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <FaCheckCircle className="text-emerald-400" size={12} />
                Dedicated account manager
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <FaCheckCircle className="text-emerald-400" size={12} />
                Monthly performance reports
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
