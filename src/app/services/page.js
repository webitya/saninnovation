export const metadata = {
  title: "Digital Marketing Services in Ranchi | Pricing + 18% GST",
  description:
    "Explore our SEO + AEO + GEO + Google Maps Packages (₹24,000 + GST & ₹28,000 + GST), Google Ads & PPC, UGC Videos, and Website Development.",
};

import Link from "next/link";
import {
  FaSearch,
  FaBullseye,
  FaVideo,
  FaDesktop,
  FaArrowRight,
  FaCheckCircle,
  FaPhone,
  FaCreditCard,
} from "react-icons/fa";

const services = [
  {
    href: "/services/seo-services",
    icon: FaSearch,
    title: "SEO, AEO, GEO & Google Maps",
    desc: "1-Year Complete SEO, GEO, AEO, Google Maps ranking, 1000+ backlinks, and AI-Powered Google Review QR system.",
    startingBase: "₹24,000",
    gstNote: "Total ₹28,320 incl. 18% GST (1-Yr) · Monthly from ₹8,000 + GST",
    points: [
      "AEO, GEO & AI Search Optimization",
      "Google Business Profile & Map Posts",
      "AI-Powered Google Review QR included",
    ],
  },
  {
    href: "/services/seo-services",
    icon: FaDesktop,
    title: "SEO + Informative Website",
    desc: "Everything in our 1-Year SEO Package plus a mobile-friendly, fast-loading informative website built to rank.",
    startingBase: "₹28,000",
    gstNote: "GST @18%: ₹5,040 · Total ₹33,040 incl. GST",
    points: [
      "Complete 1-Year SEO + Maps + Review QR",
      "SEO-ready page & contact structure",
      "Fast-loading mobile-first design",
    ],
  },
  {
    href: "/services/google-ads-ppc",
    icon: FaBullseye,
    title: "Google Ads & PPC",
    desc: "Immediate customer acquisition capturing high-intent buyers actively searching for your products and services right now.",
    startingBase: "₹10,000",
    gstNote: "GST @18%: ₹1,800 · Total ₹11,800/mo incl. GST",
    points: [
      "Search, Display & Remarketing setup",
      "Conversion tracking & landing page alignment",
      "Bid & negative keyword optimization for ROAS",
    ],
  },
  {
    href: "/services/ugc-video-services",
    icon: FaVideo,
    title: "UGC Video Services",
    desc: "Authentic, creator-led vertical videos for Meta and Instagram Reels designed to build instant human trust and convert.",
    startingBase: "₹12,000",
    gstNote: "GST @18%: ₹2,160 · Total ₹14,160 incl. GST",
    points: [
      "Vetted creator sourcing & direction",
      "Hook-optimized vertical Meta ad edits",
      "A/B testing variations, captions & thumbnails",
    ],
  },
];

export default function ServicesHub() {
  return (
    <div className="w-full bg-white">
      {/* 1. HEADER */}
      <section className="w-full bg-grid-light py-9 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0A2E4D] tracking-tight leading-[1.1]">
            Performance-Driven{" "}
            <span className="text-[#1463B8]">Digital Services</span>
          </h1>
          <p className="text-[#475569] text-[15.5px] leading-[1.6] max-w-2xl mx-auto">
            Simple, transparent INR pricing. GST charged extra at 18% with instant Razorpay checkout and GST-ready receipts.
          </p>
        </div>
      </section>

      {/* 2. SERVICES SHOWCASE — Deep Navy Band */}
      <section className="w-full bg-grid-navy py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.title}
                href={s.href}
                className="group bg-white rounded-lg p-6 flex flex-col justify-between shadow-[0_14px_30px_rgba(6,26,44,0.25)] hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center mb-4">
                    <Icon size={17} />
                  </div>
                  <h2 className="text-[17px] font-bold text-[#0A2E4D] group-hover:text-[#1463B8] transition-colors mb-2">
                    {s.title}
                  </h2>
                  <p className="text-[13.5px] leading-relaxed text-[#475569] mb-4">{s.desc}</p>
                  <ul className="space-y-1.5 text-[12.5px] text-[#334155] mb-5">
                    {s.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <FaCheckCircle size={11} className="text-[#1463B8] mt-1 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3.5 border-t border-[#E2E8F0] space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#64748B]">Base price</span>
                    <span className="text-[16px] font-extrabold text-[#0A2E4D] tabular-nums">
                      {s.startingBase} <span className="text-[11.5px] font-semibold text-[#1463B8]">+ GST</span>
                    </span>
                  </div>
                  <div className="text-[11.5px] text-[#475569] tabular-nums">{s.gstNote}</div>
                  <div className="pt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1463B8] group-hover:text-[#F16336] transition-colors">
                    View Plan &amp; Details <FaArrowRight size={10} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. DIRECT 1-YEAR PROPOSAL CHECKOUT STRIP */}
      <section className="w-full bg-grid-slate py-11 sm:py-13 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 shadow-xs">
          <div className="text-center mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A2E4D]">
              Popular 1-Year Growth Packages (18% GST Included at Checkout)
            </h2>
            <p className="text-[14px] text-[#475569] mt-1.5">
              Choose a package to pay securely online via Razorpay UPI, Cards, or Net Banking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-lg border border-[#E2E8F0] bg-[#FDF8F2] p-5 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-[17px] font-bold text-[#0A2E4D]">
                  SEO Package (Complete 1-Year Service)
                </h3>
                <p className="text-[13px] text-[#475569] mt-1">
                  SEO + GEO + AEO + Google Maps Ranking + 1000+ Backlinks + AI Review QR
                </p>
                <div className="mt-3 text-[13.5px] text-[#0A2E4D] tabular-nums">
                  <span className="text-2xl font-extrabold">₹24,000</span> + 18% GST (₹4,320) ={" "}
                  <strong className="text-[#F16336]">₹28,320 Total</strong>
                </div>
              </div>
              <Link
                href="/pay-online?purpose=SEO%20Package%20(1-Year)&base=24000"
                className="inline-flex items-center justify-center gap-2 bg-[#0A2E4D] hover:bg-[#1463B8] text-white font-semibold py-2.5 px-4 rounded-md text-[13.5px] transition-colors"
              >
                <FaCreditCard size={12} /> Pay ₹28,320 via Razorpay
              </Link>
            </div>

            <div className="rounded-lg bg-[#0A2E4D] text-white p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[17px] font-bold text-white">
                    SEO + Website (Package + Informative Website)
                  </h3>
                  <span className="text-[12px] font-bold text-[#F16336] shrink-0">Best Value</span>
                </div>
                <p className="text-[13px] text-[#CBD5E1] mt-1">
                  Everything in SEO Package + Mobile-friendly, SEO-ready informative business website
                </p>
                <div className="mt-3 text-[13.5px] text-[#E2E8F0] tabular-nums">
                  <span className="text-2xl font-extrabold text-white">₹28,000</span> + 18% GST (₹5,040) ={" "}
                  <strong className="text-[#F16336]">₹33,040 Total</strong>
                </div>
              </div>
              <Link
                href="/pay-online?purpose=SEO%20%2B%20Website%20Package&base=28000"
                className="inline-flex items-center justify-center gap-2 bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold py-2.5 px-4 rounded-md text-[13.5px] transition-colors"
              >
                <FaCreditCard size={12} /> Pay ₹33,040 via Razorpay
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY PARTNER WITH US — Open Editorial Grid */}
      <section className="w-full bg-grid-light py-11 sm:py-13 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] mb-7 text-center">
            Why Partner With San Innovation
          </h2>
          <div className="grid md:grid-cols-3 border-t border-l border-[#E2E8F0] bg-white/95">
            <div className="p-6 border-r border-b border-[#E2E8F0]">
              <h3 className="text-[16px] font-bold text-[#0A2E4D] mb-1.5">
                Local Expertise, National Systems
              </h3>
              <p className="text-[13.5px] text-[#475569] leading-relaxed">
                We combine deep Jharkhand market insights with national-standard search optimization and paid acquisition workflows so campaigns launch fast and cleanly.
              </p>
            </div>
            <div className="p-6 border-r border-b border-[#E2E8F0]">
              <h3 className="text-[16px] font-bold text-[#0A2E4D] mb-1.5">Clear ROI Focus</h3>
              <p className="text-[13.5px] text-[#475569] leading-relaxed">
                Every campaign milestone is anchored directly to customer enquiries, phone calls, and conversion actions—never vanity metrics.
              </p>
            </div>
            <div className="p-6 border-r border-b border-[#E2E8F0]">
              <h3 className="text-[16px] font-bold text-[#0A2E4D] mb-1.5">
                Direct Specialist Access
              </h3>
              <p className="text-[13.5px] text-[#475569] leading-relaxed">
                Collaborate directly with the SEO strategists, media buyers, and engineers executing your campaigns for rapid turnarounds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="w-full bg-dots-sand py-11 sm:py-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D]">
            Need a Custom Digital Growth Roadmap?
          </h2>
          <p className="text-[#475569] text-[14.5px] leading-relaxed">
            Share your monthly marketing budget and target goals—we will craft a transparent plan built around measurable returns.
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
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] px-6 py-3 text-[14px] font-semibold text-[#0A2E4D] transition-colors tabular-nums"
            >
              <FaPhone size={12} className="text-[#1463B8]" /> Call 9470352144
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
