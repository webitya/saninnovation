export const metadata = {
  title: "Digital Marketing Services in Ranchi | Pricing + 18% GST",
  description:
    "Explore our SEO + AEO + GEO + Google Maps Packages, Google Ads & PPC, UGC Videos, and Website Development managed live via MongoDB.",
};

export const dynamic = "force-dynamic";

import Link from "next/link";
import { getCatalogFromMongo } from "@/lib/catalog";
import {
  FaSearch,
  FaBullseye,
  FaVideo,
  FaDesktop,
  FaShareAlt,
  FaBrain,
  FaGlobe,
  FaArrowRight,
  FaCheckCircle,
  FaPhone,
  FaCreditCard,
} from "react-icons/fa";

const SERVICE_ICONS = {
  search: FaSearch,
  desktop: FaDesktop,
  bullseye: FaBullseye,
  video: FaVideo,
  share: FaShareAlt,
  brain: FaBrain,
  globe: FaGlobe,
};

export default async function ServicesHub() {
  const { services, pricingPlans } = await getCatalogFromMongo({ includeInactive: false });
  const hubServices = services.filter((s) => s.showOnServicesHub !== false);
  const annualPlans = pricingPlans.filter((p) => p.category === "seo-annual");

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
          {hubServices.map((s) => {
            const Icon = SERVICE_ICONS[s.iconKey] || FaSearch;
            const gstRate = s.gstRate ?? 18;
            return (
              <div
                key={s._id || s.title}
                className="group bg-white rounded-lg p-6 flex flex-col justify-between shadow-[0_14px_30px_rgba(6,26,44,0.25)] hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center mb-4">
                    <Icon size={17} />
                  </div>
                  <h2 className="text-[17px] font-bold text-[#0A2E4D] mb-2">
                    {s.title}
                  </h2>
                  <p className="text-[13.5px] leading-relaxed text-[#475569] mb-4">
                    {s.description || s.shortDesc}
                  </p>
                  <ul className="space-y-1.5 text-[12.5px] text-[#334155] mb-5">
                    {(s.points || []).map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <FaCheckCircle size={11} className="text-[#1463B8] mt-1 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3.5 border-t border-[#E2E8F0] space-y-3">
                  <div className="bg-[#F7F9FC] border border-[#E2E8F0] rounded-md px-3 py-2 space-y-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#64748B]">Base price</span>
                      <span className="text-[16px] font-extrabold text-[#0A2E4D] tabular-nums">
                        ₹{Number(s.startingBasePrice).toLocaleString("en-IN")}{" "}
                        <span className="text-[11px] font-semibold text-[#1463B8]">
                          + {gstRate}% GST
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#475569] tabular-nums">
                      <span>GST: ₹{Number(s.gstAmount).toLocaleString("en-IN")}</span>
                      <span className="font-semibold text-[#0A2E4D]">
                        Total ₹{Number(s.totalPrice).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Link
                      href={s.href || "/services"}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0A2E4D] hover:bg-[#1463B8] text-white px-4 py-2.5 text-[13px] font-semibold transition-colors shadow-xs"
                    >
                      View Plan &amp; Details <FaArrowRight size={10} />
                    </Link>
                    <Link
                      href={`/pay-online?purpose=${encodeURIComponent(s.title)}&base=${
                        s.startingBasePrice
                      }`}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white hover:bg-[#FFF3EE] hover:border-[#F16336] text-[#0A2E4D] hover:text-[#D94E24] px-4 py-2 text-[12.5px] font-semibold transition-colors tabular-nums"
                    >
                      <FaCreditCard size={11} className="text-[#F16336]" /> Pay ₹
                      {Number(s.totalPrice).toLocaleString("en-IN")} Now
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. DIRECT 1-YEAR PROPOSAL CHECKOUT STRIP */}
      {annualPlans.length > 0 && (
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
              {annualPlans.map((plan) => (
                <div
                  key={plan._id || plan.name}
                  className={`rounded-lg p-5 flex flex-col justify-between gap-4 ${
                    plan.recommended
                      ? "bg-[#0A2E4D] text-white"
                      : "border border-[#E2E8F0] bg-[#FDF8F2]"
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3
                        className={`text-[17px] font-bold ${
                          plan.recommended ? "text-white" : "text-[#0A2E4D]"
                        }`}
                      >
                        {plan.name} ({plan.subtitle})
                      </h3>
                      {plan.recommended && (
                        <span className="text-[12px] font-bold text-[#F16336] shrink-0">
                          {plan.badgeText || "Best Value"}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-[13px] mt-1 ${
                        plan.recommended ? "text-[#CBD5E1]" : "text-[#475569]"
                      }`}
                    >
                      {plan.ideal}
                    </p>
                    <div
                      className={`mt-3 text-[13.5px] tabular-nums ${
                        plan.recommended ? "text-[#E2E8F0]" : "text-[#0A2E4D]"
                      }`}
                    >
                      <span
                        className={`text-2xl font-extrabold ${
                          plan.recommended ? "text-white" : "text-[#0A2E4D]"
                        }`}
                      >
                        ₹{Number(plan.basePrice).toLocaleString("en-IN")}
                      </span>{" "}
                      + {plan.gstRate ?? 18}% GST (₹
                      {Number(plan.gstAmount).toLocaleString("en-IN")}) ={" "}
                      <strong className="text-[#F16336]">
                        ₹{Number(plan.totalPrice).toLocaleString("en-IN")} Total
                      </strong>
                    </div>
                  </div>
                  <Link
                    href={`/pay-online?purpose=${encodeURIComponent(
                      plan.purposeParam || plan.name
                    )}&base=${plan.basePrice}`}
                    className={`inline-flex items-center justify-center gap-2 font-semibold py-2.5 px-4 rounded-md text-[13.5px] transition-colors ${
                      plan.recommended
                        ? "bg-[#F16336] hover:bg-[#D94E24] text-white"
                        : "bg-[#0A2E4D] hover:bg-[#1463B8] text-white"
                    }`}
                  >
                    <FaCreditCard size={12} /> Pay ₹
                    {Number(plan.totalPrice).toLocaleString("en-IN")} via Razorpay
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. WHY PARTNER WITH US */}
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
