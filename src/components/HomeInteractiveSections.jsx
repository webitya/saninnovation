"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaChevronLeft,
  FaChevronRight,
  FaPlus,
  FaMinus,
  FaArrowRight,
  FaCheckCircle,
  FaQuoteLeft,
} from "react-icons/fa";

const testimonials = [
  {
    quote:
      "San Innovation transformed our online enquiries in Ranchi. Within four months of technical SEO and Google Business Profile optimization, our clinic calls tripled without increasing ad spend.",
    name: "Dr. Anurag Sinha",
    role: "Director, MedCare Diagnostics · Ranchi",
  },
  {
    quote:
      "Unlike outside agencies that send confusing PDF reports, their team sits with us, tracks real cost-per-lead, and continuously improves our Google Ads ROAS. Truly transparent partners.",
    name: "Vikramaditya Mehta",
    role: "Founder, Horizon Coaching Institute · Bokaro",
  },
  {
    quote:
      "Their UGC video scripts and Meta campaigns helped our retail brand reach younger buyers across Jamshedpur and Dhanbad. Our cost per acquisition dropped by 38% in sixty days.",
    name: "Priya Kumari",
    role: "Co-Founder, Veda Home Living · Jamshedpur",
  },
  {
    quote:
      "From rebuilding our slow website to ranking on page one for regional industrial keywords, San Innovation delivered every milestone on time with zero lock-in pressure.",
    name: "Rajeshwar Prasad",
    role: "Managing Partner, Chotanagpur BuildTech · Ranchi",
  },
];

const homeFaqs = [
  {
    q: "What digital marketing services does San Innovation provide?",
    a: "We deliver full-stack performance marketing including Technical & Local SEO, Google Ads & PPC management, UGC Video production for Meta, high-speed Website Development, Social Media Marketing, and Generative Engine Optimization (GEO).",
  },
  {
    q: "Is there any long-term contract lock-in period?",
    a: "No. We operate on flexible month-to-month retainers for recurring campaigns. You stay with us because of measurable results—never because of restrictive paperwork.",
  },
  {
    q: "How long does it take to see measurable results from SEO?",
    a: "Technical fixes and Google Business Profile improvements typically show early movement within 45–60 days, while competitive page-one rankings compound strongly between 90 and 120 days.",
  },
  {
    q: "Do you work with startups and local businesses in Jharkhand?",
    a: "Yes. Our starter SEO packages begin at ₹8,000/month and PPC management starts at ₹10,000/month—specifically structured for growing businesses in Ranchi, Jamshedpur, Dhanbad, Bokaro, and across India.",
  },
  {
    q: "What is GEO (Generative Engine Optimization)?",
    a: "GEO structures your brand entities, schema, and authoritative content so Google AI Overviews, ChatGPT, and modern answer engines cite your business accurately alongside traditional search results.",
  },
  {
    q: "How do I track campaign performance and ROI?",
    a: "Every client gets direct access to a dedicated account coordinator, clear monthly ROI reports covering impressions, clicks, cost-per-lead, and conversion tracking, plus regular sync calls.",
  },
];

export function TestimonialsSection() {
  const [startIdx, setStartIdx] = useState(0);

  const handlePrev = () => {
    setStartIdx((prev) => (prev === 0 ? testimonials.length - 2 : prev - 1));
  };

  const handleNext = () => {
    setStartIdx((prev) => (prev >= testimonials.length - 2 ? 0 : prev + 1));
  };

  const visiblePair = [
    testimonials[startIdx % testimonials.length],
    testimonials[(startIdx + 1) % testimonials.length],
  ];

  return (
    <section className="w-full bg-grid-slate py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tracking-tight">
              What Our Clients Say
            </h2>
            <p className="text-[#475569] text-[14.5px] mt-1.5 max-w-xl">
              Real feedback from business owners across Ranchi and Jharkhand who trust us with their growth.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="w-9 h-9 rounded-md bg-[#F16336] hover:bg-[#D94E24] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <FaChevronLeft size={12} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="w-9 h-9 rounded-md bg-[#F16336] hover:bg-[#D94E24] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <FaChevronRight size={12} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visiblePair.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-lg border border-[#E2E8F0] p-6 flex flex-col justify-between shadow-xs"
            >
              <div>
                <FaQuoteLeft size={16} className="text-[#F16336]/75 mb-3" />
                <p className="text-[#334155] text-[14.5px] leading-relaxed mb-5">
                  {item.quote}
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-[#E2E8F0]">
                <div className="w-9 h-9 rounded-full bg-[#EEF5FC] text-[#0A2E4D] font-bold text-sm flex items-center justify-center shrink-0">
                  {item.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="text-[14px] font-bold text-[#0A2E4D] truncate">{item.name}</div>
                  <div className="text-[12px] text-[#64748B] truncate">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SplitFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-grid-light py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left White Intro */}
        <div className="lg:col-span-5 lg:pt-2 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tracking-tight leading-[1.15]">
            Frequently Asked Questions
          </h2>
          <p className="text-[#475569] text-[14.5px] leading-relaxed max-w-md">
            Clear, direct answers on how we structure SEO, paid media, reporting, and month-to-month partnerships at San Innovation.
          </p>
          <div className="pt-1">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1463B8] hover:text-[#0A2E4D] transition-colors"
            >
              Explore all 20 FAQs <FaArrowRight size={11} />
            </Link>
          </div>
        </div>

        {/* Right Deep Navy Accordion Panel */}
        <div className="lg:col-span-7 bg-[#0A2E4D] rounded-lg p-5 sm:p-7 shadow-[0_14px_34px_rgba(6,26,44,0.16)]">
          <div className="divide-y divide-white/12">
            {homeFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.q} className="py-3 first:pt-0.5 last:pb-0.5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer focus:outline-none"
                  >
                    <span className="text-[14.5px] sm:text-[15px] font-semibold text-white leading-snug">
                      {faq.q}
                    </span>
                    <span className="w-7 h-7 rounded bg-white/10 text-white flex items-center justify-center shrink-0">
                      {isOpen ? <FaMinus size={10} /> : <FaPlus size={10} />}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-56 pt-2.5 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed pr-4">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeConsultationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Could not send your enquiry. Please try again or call 9470352144.");
      }
    } catch {
      setError("Network error. Please try again or call 9470352144.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-grid-navy relative overflow-hidden py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
      {/* Subtle architectural corner shapes matching reference layout */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full bg-[#F16336]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-14 w-56 h-56 rounded-full bg-[#1463B8]/25"
      />

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Get in Touch With Our Ranchi Team
          </h2>
          <p className="text-[#CBD5E1] text-[14.5px] mt-2 max-w-xl mx-auto leading-relaxed">
            Book a free 30-minute strategy session. Share your goals below and we will reply within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-lg p-8 sm:p-10 text-center shadow-[0_20px_50px_rgba(6,26,44,0.3)]">
            <div className="w-12 h-12 rounded-full bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center mx-auto mb-4">
              <FaCheckCircle size={22} />
            </div>
            <h3 className="text-xl font-bold text-[#0A2E4D] mb-2">Enquiry Received</h3>
            <p className="text-[#475569] text-[14.5px] max-w-md mx-auto">
              Thank you for reaching out to San Innovation. A dedicated coordinator from our Ranchi office will contact you within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-md bg-red-500/15 border border-red-400/40 text-white px-4 py-3 text-[13.5px]">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                required
                placeholder="Your Full Name *"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-white rounded-md px-4 py-3 text-[14px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#F16336]"
              />
              <input
                type="tel"
                name="phone"
                required
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-white rounded-md px-4 py-3 text-[14px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#F16336]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="email"
                name="email"
                required
                placeholder="Work Email Address *"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-white rounded-md px-4 py-3 text-[14px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#F16336]"
              />
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-white rounded-md px-4 py-3 text-[14px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F16336]"
              >
                <option value="">Select Service Needed</option>
                <option value="SEO Services">SEO Services</option>
                <option value="Google Ads / PPC">Google Ads &amp; PPC</option>
                <option value="UGC Video Services">UGC Video Services</option>
                <option value="Website Development">Website Development</option>
                <option value="Social Media Marketing">Social Media Marketing</option>
                <option value="Custom Package">Custom Growth Package</option>
              </select>
            </div>

            <textarea
              name="message"
              rows={3}
              placeholder="Tell us briefly about your business and growth goals..."
              value={formData.message}
              onChange={handleChange}
              className="w-full bg-white rounded-md px-4 py-3 text-[14px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#F16336] resize-none"
            />

            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold px-8 py-3.5 rounded-md text-[14.5px] transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading ? "Sending Request..." : "Request Free Strategy Call"}
                {!loading && <FaArrowRight size={12} />}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
