"use client";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { FaPlus, FaMinus, FaSearch, FaArrowRight, FaPhone } from "react-icons/fa";

const faqs = [
  {
    q: "What services does San Innovation provide?",
    a: "We offer comprehensive digital services including Local SEO, Google Ads & PPC, UGC Video Creation, Website Development, Social Media Management, and Custom Digital Campaigns.",
  },
  {
    q: "Where is San Innovation located?",
    a: "Our office is located in Ranchi, Jharkhand, India. We specialize in growing businesses both locally in Jharkhand and across national markets.",
  },
  {
    q: "How do I pay for services online?",
    a: "You can securely pay online using our Razorpay payment gateway on the Pay Online page. We accept UPI, Credit/Debit cards, Net Banking, and Wallet transfers.",
  },
  {
    q: "Is there any contract lock-in period?",
    a: "No, we offer flexible month-to-month contracts for our recurring campaigns. You can pause or modify your service package at any time with a 30-day notice.",
  },
  {
    q: "How long does it take to see results from SEO?",
    a: "Typically, SEO campaigns start showing search ranking improvement within 90 to 120 days. However, highly competitive keywords can take 6 months or more to achieve page-one placement.",
  },
  {
    q: "Are monthly campaign reports provided?",
    a: "Yes, we provide transparent, comprehensive monthly performance reports detailing click metrics, impressions, search positioning, conversions, and ROI analysis.",
  },
  {
    q: "Do you manage Google Ads and Meta Ads campaigns?",
    a: "Yes, our certified experts manage search ads, display networks, YouTube video ads, and Instagram/Facebook social media marketing.",
  },
  {
    q: "Can you design and optimize Google Business Profiles (GBP)?",
    a: "Yes, local search optimization (GBP setup, weekly posts, citation building, review strategy) is a core component of our Ranchi-first marketing.",
  },
  {
    q: "What is UGC Video Service?",
    a: "User-Generated Content (UGC) videos are highly engaging, authentic video reviews and ads created by real users to showcase your brand on Instagram Reels and YouTube.",
  },
  {
    q: "Do you build responsive websites?",
    a: "Yes, we build secure, speed-optimized, and responsive custom websites complying with the latest Google Core Web Vitals and SEO best practices.",
  },
  {
    q: "Do you work with startups and small businesses?",
    a: "Absolutely. We offer tailored, compact starter packages starting from ₹8,000/month specifically budgeted for small businesses and new startups.",
  },
  {
    q: "How does San Innovation align websites with Google's EEAT guidelines?",
    a: "We structure pages with clear credentials, add expert bios, cite reliable references, and ensure secure data transmission (SSL/PCI compliance).",
  },
  {
    q: "Are your services compliant with Razorpay's merchant regulations?",
    a: "Yes, our checkout system is SSL-encrypted and PCI-DSS compliant, adhering strictly to Razorpay's regulatory frameworks.",
  },
  {
    q: "How do you handle project communications?",
    a: "Every client is assigned a dedicated account coordinator. We hold weekly or bi-weekly sync calls and communicate regularly via Email and WhatsApp.",
  },
  {
    q: "What is GEO (Generative Engine Optimization)?",
    a: "GEO is the process of optimizing site structure and authority to be referenced in AI search tools like Google's Search Generative Experience (SGE) and ChatGPT.",
  },
  {
    q: "Can I request custom digital campaigns?",
    a: "Yes, we formulate tailor-made digital strategies matching your business milestones, target audience, and ad budgets.",
  },
  {
    q: "What happens if a payment fails?",
    a: "If your checkout fails, you will be notified on the screen. Our system logs failed events so we can help you retry, or you can verify with your bank.",
  },
  {
    q: "Do you provide copywriting services?",
    a: "Yes, we write engaging, SEO-optimized copy for blogs, social media ads, landing pages, and email campaigns.",
  },
  {
    q: "What metrics do you track for PPC?",
    a: "We track Click-Through-Rate (CTR), Cost-Per-Click (CPC), conversion rate, Quality Score, and overall return on ad spend (ROAS).",
  },
  {
    q: "How do I get started with San Innovation?",
    a: "You can fill out the contact form on our Contact Us page or reach out directly via info@saninnovation.in.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState("");

  const filteredFaqs = faqs.filter(
    (item) =>
      item.q.toLowerCase().includes(query.toLowerCase()) ||
      item.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Script id="faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema)}
      </Script>

      <div className="w-full bg-white">
        {/* 1. COMPACT HEADER + SEARCH */}
        <section className="w-full bg-grid-light py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
          <div className="max-w-3xl mx-auto text-center space-y-3.5">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2E4D] tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-[15px] text-[#475569] leading-relaxed">
              Everything you need to know about our SEO, Google Ads, UGC video, 18% GST billing, and campaign timelines.
            </p>
            <div className="relative max-w-md mx-auto pt-1">
              <FaSearch
                size={13}
                className="absolute left-4 top-1/2 translate-y-[-4px] text-[#64748B]"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpenIndex(0);
                }}
                placeholder="Search questions (e.g. SEO, Razorpay, lock-in)..."
                className="w-full bg-white border border-[#CBD5E1] rounded-md pl-10 pr-4 py-2.5 text-[14px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#1463B8]"
              />
            </div>
          </div>
        </section>

        {/* 2. DEEP NAVY ACCORDION PANEL */}
        <section className="w-full bg-grid-slate py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
          <div className="max-w-4xl mx-auto bg-grid-navy rounded-lg p-5 sm:p-8 shadow-[0_16px_38px_rgba(6,26,44,0.18)]">
            {filteredFaqs.length === 0 ? (
              <div className="text-center py-8 text-[#CBD5E1] text-[14.5px]">
                No questions matched &ldquo;{query}&rdquo;. Try clearing your search or contact us directly.
              </div>
            ) : (
              <div className="divide-y divide-white/12">
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div key={faq.q} className="py-3.5 first:pt-0.5 last:pb-0.5">
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer focus:outline-none"
                      >
                        <span className="text-[14.5px] sm:text-[15.5px] font-semibold text-white leading-snug">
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
            )}
          </div>
        </section>

        {/* 3. STILL HAVE QUESTIONS */}
        <section className="w-full bg-grid-light py-10 sm:py-12 px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-xl mx-auto space-y-3.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A2E4D]">
              Still Have Questions?
            </h2>
            <p className="text-[14px] text-[#475569] leading-relaxed">
              Our Ranchi team is happy to walk through your exact requirements over email or a quick phone call.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-1">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors"
              >
                Ask Our Team <FaArrowRight size={11} />
              </Link>
              <a
                href="tel:9470352144"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] px-6 py-2.5 text-[14px] font-semibold text-[#0A2E4D] transition-colors tabular-nums"
              >
                <FaPhone size={12} className="text-[#1463B8]" /> Call 9470352144
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
