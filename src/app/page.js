import Link from "next/link";
import Script from "next/script";
import clientPromise from "@/lib/mongodb";
import { getCatalogFromMongo, getSiteContentFromMongo } from "@/lib/catalog";
import {
  FaSearch,
  FaBullseye,
  FaVideo,
  FaGlobe,
  FaShareAlt,
  FaBrain,
  FaDesktop,
  FaArrowRight,
  FaPhone,
  FaGoogle,
  FaFacebook,
  FaShieldAlt,
  FaChartLine,
  FaUsers,
  FaRegClock,
  FaStar,
  FaMapMarkerAlt,
  FaHandshake,
  FaFileInvoiceDollar,
  FaBolt,
  FaLaptopCode,
  FaCheckCircle,
  FaStethoscope,
  FaGraduationCap,
  FaBuilding,
  FaStore,
  FaUtensils,
  FaShoppingBag,
  FaIndustry,
  FaCar,
  FaBalanceScale,
  FaTools,
  FaHeartbeat,
  FaRocket,
  FaBookOpen,
  FaUserTie,
} from "react-icons/fa";
import { MdOutlineVerified, MdTrendingUp, MdAutoGraph } from "react-icons/md";
import {
  TestimonialsSection,
  SplitFaqSection,
  HomeConsultationForm,
} from "@/components/HomeInteractiveSections";

export const dynamic = "force-dynamic";

const ICON_MAP = {
  search: FaSearch,
  desktop: FaDesktop,
  bullseye: FaBullseye,
  video: FaVideo,
  share: FaShareAlt,
  brain: FaBrain,
  globe: FaGlobe,
  user: FaUserTie,
  code: FaLaptopCode,
};

const whyChooseItems = [
  {
    icon: FaHandshake,
    title: "Direct Coordinator Access",
    desc: "Speak directly with the specialists running your campaigns—no account-manager runaround.",
  },
  {
    icon: FaCheckCircle,
    title: "Zero Lock-In Contracts",
    desc: "Flexible month-to-month retainers. Stay with us because the numbers work, not because of paperwork.",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Hyperlocal Jharkhand Insight",
    desc: "We live and work in Ranchi, understanding local buying behavior, language, and seasonal demand.",
  },
  {
    icon: FaChartLine,
    title: "ROI-First Reporting",
    desc: "Monthly reports centered on calls, leads, ROAS, and organic rankings—never vanity impressions.",
  },
  {
    icon: FaBrain,
    title: "Built for AI & Search",
    desc: "Strategies structured for both classic Google SERPs and Generative Engine Optimization (GEO).",
  },
  {
    icon: FaFileInvoiceDollar,
    title: "Transparent INR Pricing",
    desc: "Clear package scopes starting from ₹8,000/month with zero hidden platform markups.",
  },
  {
    icon: FaBolt,
    title: "Fast Campaign Turnaround",
    desc: "Audits delivered in 3–5 business days and full campaign launches within 7–14 days.",
  },
  {
    icon: FaLaptopCode,
    title: "Speed & UX Engineering",
    desc: "Landing pages and custom sites built around mobile speed, accessibility, and clear conversion paths.",
  },
  {
    icon: FaStar,
    title: "98% Client Retention",
    desc: "Long-term partnerships across 150+ businesses built on honest execution and consistent growth.",
  },
];

const cities = [
  { name: "Ranchi", focus: "Headquarters & Capital Market" },
  { name: "Jamshedpur", focus: "Industrial & Retail Hub" },
  { name: "Dhanbad", focus: "Commerce & Mining Belt" },
  { name: "Bokaro", focus: "Steel City & Education" },
  { name: "Hazaribagh", focus: "Growing Regional Hub" },
  { name: "Deoghar", focus: "Hospitality & Services" },
];

const industries = [
  { icon: FaStethoscope, label: "Healthcare & Clinics" },
  { icon: FaGraduationCap, label: "Education & Coaching" },
  { icon: FaBuilding, label: "Real Estate & Builders" },
  { icon: FaStore, label: "Retail & Showrooms" },
  { icon: FaUtensils, label: "Hospitality & Dining" },
  { icon: FaShoppingBag, label: "E-Commerce & D2C" },
  { icon: FaIndustry, label: "Manufacturing" },
  { icon: FaCar, label: "Automotive Dealers" },
  { icon: FaBalanceScale, label: "Legal & Financial" },
  { icon: FaTools, label: "Home Services" },
  { icon: FaHeartbeat, label: "Fitness & Wellness" },
  { icon: FaRocket, label: "Startups & SaaS" },
];

const kpiMetrics = [
  { value: "150+", label: "Clients Served", icon: FaUsers },
  { value: "5+", label: "Years in Jharkhand", icon: FaRegClock },
  { value: "3×", label: "Average Client ROI", icon: MdTrendingUp },
  { value: "98%", label: "Annual Retention", icon: FaStar },
];

export default async function Home() {
  const [{ services, pricingPlans }, { faqs, testimonials, teamMembers }] = await Promise.all([
    getCatalogFromMongo({ includeInactive: false }),
    getSiteContentFromMongo({ includeInactive: false }),
  ]);

  const coreServices = services.filter((s) => s.showOnHome !== false);
  const flagshipPlans = pricingPlans.filter((p) => p.category === "seo-annual").slice(0, 2);
  const teamPreview = teamMembers.filter((m) => m.showOnHome !== false);
  const homeFaqs = faqs.filter((f) => f.showOnHome);

  let latestBlogs = [];
  try {
    const client = await clientPromise;
    const db = client.db();
    const docs = await db
      .collection("blogs")
      .find({})
      .sort({ createdAt: -1 })
      .limit(3)
      .toArray();

    latestBlogs = docs.map((b) => ({
      slug: b.slug,
      href: `/blog/${b.slug}`,
      date: b.createdAt
        ? new Date(b.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "Recent Article",
      title: b.title,
      excerpt: b.excerpt || "Read the full guide from our Ranchi digital marketing team.",
      thumbnailUrl: b.thumbnailUrl || null,
    }));
  } catch {
    latestBlogs = [];
  }

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://saninnovation.in/#organization",
        name: "San Innovation Eservice Pvt. Ltd.",
        url: "https://saninnovation.in/",
        description:
          "The leading Digital Marketing Agency in Ranchi and Jharkhand, specializing in performance-based SEO, PPC, UGC Video, and Website Development.",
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

      {/* 1. HERO SECTION — Grid Texture + Subtle Architectural Orbit */}
      <section className="w-full bg-grid-light py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.2rem] font-extrabold text-[#0A2E4D] tracking-[-0.025em] leading-[1.08]">
              5+ Years of{" "}
              <span className="text-[#1463B8]">Digital Excellence</span>{" "}
              for Jharkhand Brands
            </h1>

            <p className="text-[#475569] text-[15.5px] sm:text-[16.5px] leading-[1.6] max-w-xl">
              San Innovation Eservice Pvt. Ltd. is your Ranchi-based performance partner for SEO, Google Ads, UGC video, and fast web engineering—focused on measurable leads and revenue, never vanity clicks.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 bg-[#F16336] hover:bg-[#D94E24] text-white px-6 py-3 rounded-md text-[14px] font-semibold transition-colors shadow-xs"
              >
                Get a Free Quote <FaArrowRight size={11} />
              </Link>
              <a
                href="tel:9470352144"
                className="inline-flex items-center justify-center gap-2 border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] text-[#0A2E4D] px-5 py-3 rounded-md text-[14px] font-semibold transition-colors tabular-nums"
              >
                <FaPhone size={12} className="text-[#1463B8]" /> Call 9470352144
              </a>
            </div>
          </div>

          {/* Right Concentric Orbit Brand Mark */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
              {/* Outer Orbit Ring + Search Icon */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#CBD5E1] border-t-[#1463B8]/50 animate-orbit-slow">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-center text-[#F16336]">
                  <span className="inline-flex animate-orbit-slow-counter">
                    <FaSearch size={12} />
                  </span>
                </div>
              </div>

              {/* Middle Orbit Ring + Target / PPC Icon */}
              <div className="absolute inset-6 rounded-full border border-dashed border-[#CBD5E1] border-r-[#F16336]/50 animate-orbit-reverse">
                <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-center text-[#1463B8]">
                  <span className="inline-flex animate-orbit-reverse-counter">
                    <FaBullseye size={12} />
                  </span>
                </div>
              </div>

              {/* Inner Orbit Ring + Analytics / Growth Icon */}
              <div className="absolute inset-12 rounded-full border border-dashed border-[#1463B8]/40 border-b-[#0A2E4D]/40 animate-orbit-inner">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-8 h-8 rounded-full bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-center text-[#0A2E4D]">
                  <span className="inline-flex animate-orbit-inner-counter">
                    <FaChartLine size={12} />
                  </span>
                </div>
              </div>

              <div className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white border border-[#E2E8F0] shadow-[0_12px_30px_rgba(10,46,77,0.10)] flex flex-col items-center justify-center p-4 text-center">
                <img
                  src="/saninnovationlogo.jpeg"
                  alt="San Innovation Ranchi"
                  className="h-10 sm:h-11 w-auto object-contain mb-1"
                />
                <span className="text-[10.5px] font-semibold text-[#64748B] tracking-wide">
                  Ranchi · India
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AGENCY INTRO & CREDIBILITY SPLIT */}
      <section className="w-full bg-grid-slate py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-[#F16336]/15"
              />
              <div className="relative bg-white border border-[#E2E8F0] rounded-lg p-4 shadow-[0_10px_26px_rgba(10,46,77,0.06)]">
                <img
                  src="/about_us_illustration.png"
                  alt="San Innovation Strategy & Analytics"
                  className="w-full h-44 sm:h-52 object-contain rounded"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tracking-tight leading-[1.15]">
              Built in Ranchi to Make Digital Growth Accountable
            </h2>
            <p className="text-[#475569] text-[14.5px] leading-[1.65] max-w-2xl">
              Too many businesses across Jharkhand invest in online ads without knowing what actually converts into phone calls and sales. San Innovation began to close that gap—pairing local consumer understanding with disciplined technical SEO, paid search, and conversion engineering.
            </p>
            <p className="text-[#475569] text-[14.5px] leading-[1.65] max-w-2xl">
              Whether you operate in Ranchi, Jamshedpur, Dhanbad, or pan-India, our team works directly with you on month-to-month flexibility and transparent ROI reporting.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#E2E8F0]">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0A2E4D]">
                <FaGoogle className="text-[#1463B8] shrink-0" size={15} />
                Google Partner
              </div>
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0A2E4D]">
                <FaFacebook className="text-[#1463B8] shrink-0" size={15} />
                Meta Blueprint
              </div>
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0A2E4D]">
                <MdAutoGraph className="text-[#F16336] shrink-0" size={17} />
                GEO Ready
              </div>
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0A2E4D]">
                <MdOutlineVerified className="text-[#1463B8] shrink-0" size={16} />
                PCI-DSS Safe
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STANDARDS & CREDENTIALS ROW */}
      <section className="w-full bg-white py-9 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-base sm:text-lg font-bold text-[#0A2E4D] mb-6">
            Certified Standards &amp; Agency Benchmarks
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 items-center">
            {[
              { icon: FaGoogle, title: "Google Partner", sub: "Search & Display" },
              { icon: FaFacebook, title: "Meta Blueprint", sub: "Paid Social Ads" },
              { icon: FaShieldAlt, title: "E-E-A-T Framework", sub: "Authority Signals" },
              { icon: FaBolt, title: "Core Web Vitals", sub: "LCP Under 2.5s" },
              { icon: MdOutlineVerified, title: "Razorpay Verified", sub: "256-Bit SSL Pay" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col items-center text-center gap-1.5">
                  <div className="w-10 h-10 rounded-full bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center">
                    <Icon size={16} />
                  </div>
                  <div className="text-[13px] font-bold text-[#0A2E4D]">{item.title}</div>
                  <div className="text-[11.5px] text-[#64748B]">{item.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CORE DIGITAL SOLUTIONS — Deep Navy Grid */}
      <section className="w-full bg-grid-navy py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Discover Our Digital Solutions
            </h2>
            <p className="text-[#CBD5E1] text-[14.5px] mt-2 max-w-2xl mx-auto leading-relaxed">
              Full-stack search, paid acquisition, video, and web systems tailored to scale businesses across Jharkhand and India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreServices.map((svc) => {
              const Icon = ICON_MAP[svc.iconKey] || FaSearch;
              return (
                <div
                  key={svc._id || svc.title}
                  className="group bg-white rounded-lg p-6 flex flex-col justify-between text-center shadow-[0_14px_30px_rgba(6,26,44,0.25)] hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <div>
                    <div className="w-11 h-11 rounded-lg bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center mx-auto mb-4">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-[17px] font-bold text-[#0A2E4D] mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-[#475569] text-[13.5px] leading-relaxed">
                      {svc.shortDesc || svc.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E2E8F0] space-y-2.5">
                    {svc.startingBasePrice > 0 && (
                      <div className="text-[12px] text-[#475569] tabular-nums">
                        Starting at{" "}
                        <span className="font-bold text-[#0A2E4D]">
                          ₹{Number(svc.startingBasePrice).toLocaleString("en-IN")}
                        </span>{" "}
                        + {svc.gstRate ?? 18}% GST
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Link
                        href={svc.href || "/services"}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0A2E4D] hover:bg-[#1463B8] text-white px-3.5 py-2.5 text-[12.5px] font-semibold transition-colors"
                      >
                        Explore Service <FaArrowRight size={10} />
                      </Link>
                      {svc.startingBasePrice > 0 && (
                        <Link
                          href={`/pay-online?purpose=${encodeURIComponent(
                            svc.title
                          )}&base=${svc.startingBasePrice}`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#CBD5E1] bg-[#F7F9FC] hover:bg-[#FFF3EE] hover:border-[#F16336] text-[#0A2E4D] hover:text-[#D94E24] px-3.5 py-2.5 text-[12.5px] font-semibold transition-colors"
                        >
                          Pay Now
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#F16336] hover:bg-[#D94E24] text-white px-6 py-3 rounded-md text-[14px] font-semibold transition-colors"
            >
              View All Services &amp; Pricing <FaArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE SAN INNOVATION — Open Architectural 3x3 Grid */}
      <section className="w-full bg-grid-light py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-9">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tracking-tight">
              Why Businesses Choose San Innovation
            </h2>
            <p className="text-[#475569] text-[14.5px] mt-2 max-w-2xl mx-auto">
              Simple workflows, transparent accountability, and direct access to the people building your growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E8F0] bg-white/90">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 border-r border-b border-[#E2E8F0] flex flex-col items-start gap-2.5"
                >
                  <div className="w-9 h-9 rounded-md bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center">
                    <Icon size={16} />
                  </div>
                  <h3 className="text-[15.5px] font-bold text-[#0A2E4D]">{item.title}</h3>
                  <p className="text-[13.5px] text-[#475569] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. WARM SAND JHARKHAND MARKETS + SPLIT CORAL/BLUE HIGHLIGHTS */}
      <section className="w-full bg-dots-sand py-11 sm:py-13 px-4 sm:px-6 lg:px-8 border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tracking-tight">
              Deep Roots Across Jharkhand
            </h2>
            <p className="text-[#475569] text-[14.5px] mt-2 max-w-2xl mx-auto">
              We partner closely with businesses in every major city across the state.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {cities.map((city) => (
              <Link
                key={city.name}
                href="/ranchi"
                className="bg-white rounded-lg border border-[#E2E8F0] p-4 text-center hover:border-[#1463B8] transition-colors shadow-xs"
              >
                <div className="w-8 h-8 rounded-full bg-[#FFF3EE] text-[#F16336] flex items-center justify-center mx-auto mb-2.5">
                  <FaMapMarkerAlt size={13} />
                </div>
                <div className="text-[14.5px] font-bold text-[#0A2E4D]">{city.name}</div>
                <div className="text-[11.5px] text-[#64748B] mt-0.5">{city.focus}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Split Dual Highlight Strip (Coral-Orange + Deep Cerulean) */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2">
        <div className="bg-[#F16336] bg-texture-diagonal text-white px-6 sm:px-10 lg:px-14 py-9 flex flex-col justify-between">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold mb-2">
              Hyperlocal Advantage in Ranchi
            </h3>
            <p className="text-white/95 text-[14px] leading-relaxed max-w-lg">
              Lower cost-per-click, stronger Google Business Profile visibility, and creative messaging crafted in the cultural context of real Jharkhand buyers.
            </p>
          </div>
          <div className="mt-4">
            <Link
              href="/ranchi"
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-white hover:underline"
            >
              Explore Our Ranchi Focus <FaArrowRight size={11} />
            </Link>
          </div>
        </div>

        <div className="bg-[#0E4D82] bg-texture-diagonal text-white px-6 sm:px-10 lg:px-14 py-9 flex flex-col justify-between">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold mb-2">
              Engineered for AI Search &amp; Scale
            </h3>
            <p className="text-[#CBD5E1] text-[14px] leading-relaxed max-w-lg">
              Structured schema, Core Web Vitals performance, and Generative Engine Optimization (GEO) so your brand ranks on Google SERPs and inside AI Overviews.
            </p>
          </div>
          <div className="mt-4">
            <Link
              href="/services/seo-services"
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-white hover:underline"
            >
              See Technical SEO Approach <FaArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* Deep Navy Investment & Tailored Roadmap Banner */}
      <section className="w-full bg-grid-navy py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Simple, Transparent Investment
            </h2>
            <p className="text-[#CBD5E1] text-[14.5px] mt-2 max-w-xl mx-auto leading-relaxed">
              1-Year AEO + GEO + SEO + Google Maps + AI Review QR packages. GST charged extra at 18%.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7">
            {flagshipPlans.map((plan) => (
              <div
                key={plan._id || plan.name}
                className={`rounded-lg p-6 flex flex-col justify-between shadow-[0_14px_30px_rgba(6,26,44,0.28)] ${
                  plan.recommended
                    ? "bg-[#0E4D82] border border-white/20 text-white"
                    : "bg-white text-[#0A2E4D]"
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3
                      className={`text-lg font-bold ${
                        plan.recommended ? "text-white" : "text-[#0A2E4D]"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {plan.recommended && (
                      <span className="text-[12px] font-bold text-[#F16336]">
                        {plan.badgeText || "Best Value"}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[13px] mt-1 ${
                      plan.recommended ? "text-[#CBD5E1]" : "text-[#64748B]"
                    }`}
                  >
                    {plan.subtitle} {plan.ideal ? `(${plan.ideal})` : ""}
                  </p>
                  <div className="mt-3.5">
                    <span
                      className={`text-3xl font-extrabold tabular-nums ${
                        plan.recommended ? "text-white" : "text-[#0A2E4D]"
                      }`}
                    >
                      ₹{Number(plan.basePrice).toLocaleString("en-IN")}
                    </span>{" "}
                    <span
                      className={`text-[13px] font-semibold ${
                        plan.recommended ? "text-[#F16336]" : "text-[#1463B8]"
                      }`}
                    >
                      + {plan.gstRate ?? 18}% GST
                    </span>
                    <div
                      className={`text-[12.5px] mt-1 tabular-nums ${
                        plan.recommended ? "text-[#E2E8F0]" : "text-[#475569]"
                      }`}
                    >
                      GST @{plan.gstRate ?? 18}%: ₹
                      {Number(plan.gstAmount).toLocaleString("en-IN")} |{" "}
                      <strong className={plan.recommended ? "text-white" : "text-[#0A2E4D]"}>
                        Total: ₹{Number(plan.totalPrice).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
                  <Link
                    href={`/pay-online?purpose=${encodeURIComponent(
                      plan.purposeParam || plan.name
                    )}&base=${plan.basePrice}`}
                    className={`flex-1 text-center font-semibold py-2.5 px-4 rounded-md text-[13.5px] transition-colors ${
                      plan.recommended
                        ? "bg-[#F16336] hover:bg-[#D94E24] text-white"
                        : "bg-[#0A2E4D] hover:bg-[#1463B8] text-white"
                    }`}
                  >
                    Pay ₹{Number(plan.totalPrice).toLocaleString("en-IN")} Online
                  </Link>
                  <Link
                    href="/services/seo-services"
                    className={`text-center px-4 py-2.5 rounded-md border text-[13.5px] font-semibold transition-colors ${
                      plan.recommended
                        ? "border-white/25 text-white hover:bg-white/10"
                        : "border-[#CBD5E1] text-[#0A2E4D] hover:bg-[#F7F9FC]"
                    }`}
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 text-white/90 hover:text-white text-[14px] font-semibold transition-colors"
            >
              Not sure which plan fits? Book a Free Strategy Call <FaArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. INDUSTRIES WE SERVE + KPI BAR */}
      <section className="w-full bg-grid-light py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tracking-tight">
              The Industries We Serve
            </h2>
            <p className="text-[#475569] text-[14.5px] mt-2 max-w-xl mx-auto">
              Sector-tested acquisition playbooks across healthcare, education, commerce, real estate, and regional enterprises.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border-t border-l border-[#E2E8F0] bg-white/90 max-w-5xl mx-auto">
            {industries.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.label}
                  className="flex items-center gap-3 p-3.5 sm:p-4 border-r border-b border-[#E2E8F0]"
                >
                  <div className="w-8 h-8 rounded-md bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center shrink-0">
                    <Icon size={14} />
                  </div>
                  <span className="text-[13px] sm:text-[13.5px] font-semibold text-[#0A2E4D] leading-tight">
                    {ind.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 4-KPI Strip */}
          <div className="mt-10 pt-8 border-t border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {kpiMetrics.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-lg bg-[#FFF3EE] text-[#F16336] flex items-center justify-center shrink-0">
                    <Icon size={17} />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-[#0A2E4D] tabular-nums leading-none">
                      {kpi.value}
                    </div>
                    <div className="text-[12.5px] text-[#64748B] font-medium mt-1">
                      {kpi.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. MEET OUR TEAM */}
      <section className="w-full bg-white py-12 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tracking-tight">
              Meet the Certified Team Behind Your Growth
            </h2>
            <p className="text-[#475569] text-[14.5px] mt-2 max-w-2xl mx-auto">
              Every campaign is handled by certified specialists in SEO, Google Ads, Meta Blueprint, and conversion web engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {teamPreview.map((member) => {
              const Icon = ICON_MAP[member.iconKey] || FaUserTie;
              return (
                <div
                  key={member._id || member.name}
                  className="rounded-lg border border-[#E2E8F0] overflow-hidden bg-white flex flex-col justify-between shadow-xs"
                >
                  <div className="p-6 text-center flex-1 flex flex-col items-center justify-center bg-grid-slate">
                    <div className="w-16 h-16 rounded-full bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-center text-[#1463B8] mb-3">
                      <Icon size={22} />
                    </div>
                    <p className="text-[13px] text-[#475569] leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                  <div className="bg-[#F16336] text-white px-4 py-3.5 text-center">
                    <div className="text-[14.5px] font-bold">{member.name}</div>
                    <div className="text-[12px] text-white/90 mt-0.5">{member.role}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-6">
            <Link
              href="/about-us/our-team"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1463B8] hover:text-[#0A2E4D] transition-colors"
            >
              Meet Our Full Team <FaArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS CAROUSEL (FROM MONGODB) */}
      <TestimonialsSection testimonials={testimonials} />

      {/* 10. INTERACTIVE SPLIT FAQ ACCORDION (FROM MONGODB) */}
      <SplitFaqSection faqs={homeFaqs} />

      {/* 11. LATEST BLOG INSIGHTS (FROM MONGODB) */}
      <section className="w-full bg-grid-slate py-12 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tracking-tight">
                Latest Insights From Our Blog
              </h2>
              <p className="text-[#475569] text-[14.5px] mt-1.5 max-w-xl">
                Practical guides on local SEO, paid search, and creator-led content written by our Ranchi practitioners.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1463B8] hover:text-[#0A2E4D] transition-colors shrink-0"
            >
              View All Articles <FaArrowRight size={11} />
            </Link>
          </div>

          {latestBlogs.length === 0 ? (
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-8 text-center">
              <FaBookOpen size={22} className="text-[#1463B8]/60 mx-auto mb-2.5" />
              <p className="text-[14px] text-[#475569]">
                New articles are being published from our editorial desk. Visit our blog page for updates.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {latestBlogs.map((post) => (
                <Link
                  key={post.slug}
                  href={post.href}
                  className="group rounded-lg border border-[#E2E8F0] bg-white overflow-hidden hover:border-[#1463B8] transition-colors flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="aspect-video w-full bg-[#EEF5FC] border-b border-[#E2E8F0] overflow-hidden flex items-center justify-center">
                      {post.thumbnailUrl ? (
                        <img
                          src={post.thumbnailUrl}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-[#94A3B8] gap-2">
                          <FaBookOpen size={22} className="text-[#1463B8]/50" />
                          <span className="text-[12px] font-medium text-[#64748B]">
                            San Innovation Insights
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="text-[12px] font-medium text-[#64748B]">
                        {post.date}
                      </div>
                      <h3 className="text-[16px] font-bold text-[#0A2E4D] group-hover:text-[#1463B8] transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-[13.5px] text-[#475569] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1463B8] group-hover:text-[#F16336] transition-colors">
                    Read More <FaArrowRight size={10} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 12. PRE-FOOTER CONSULTATION FORM (#0A2E4D) */}
      <HomeConsultationForm serviceOptions={services.map((s) => s.title)} />
    </>
  );
}
