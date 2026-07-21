"use client";

import { useState } from "react";
import Script from "next/script";
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from "react-icons/fa";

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
    a: "User-Generated Content (UGC) videos are highly engaging, authentic video reviews/ads created by real users to showcase your brand on Instagram Reels, TikTok, and YouTube.",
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
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <>
      <Script id="faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema)}
      </Script>

      <div className="w-full bg-[#fafafa] min-h-[85vh] px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto space-y-6">

          {/* ── Header ── */}
          <div className="pb-4 border-b border-gray-200 text-center">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight font-bold">
              FAQs <span className="text-gray-500 font-medium text-sm sm:text-base ml-1.5">(Frequently asked questions)</span>
            </h1>
          </div>

          {/* ── FAQ Accordions (Compact closed by default) ── */}
          <div className="space-y-2.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-sm border border-gray-200 bg-white overflow-hidden shadow-sm transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between text-left p-4 sm:p-5 hover:bg-gray-50/50 transition-colors focus:outline-none cursor-pointer"
                  >
                    <div className="flex gap-3.5 items-center pr-4">
                      <div className="w-6 h-6 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 shadow-sm">
                        <FaQuestionCircle size={11} className="text-blue-600" />
                      </div>
                      <span className="text-xs sm:text-[13px] font-bold text-gray-900 leading-snug">
                        {faq.q}
                      </span>
                    </div>
                    <span className="text-gray-400 shrink-0">
                      {isOpen ? <FaChevronUp size={11} /> : <FaChevronDown size={11} />}
                    </span>
                  </button>

                  {/* Expandable Panel */}
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-52 border-t border-gray-100" : "max-h-0"
                    }`}
                  >
                    <div className="p-4 sm:p-5 bg-gray-50/50 text-[11px] sm:text-xs leading-relaxed text-gray-600">
                      {faq.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Still have questions ── */}
          <div className="rounded-sm border border-gray-200 bg-white p-6 text-center shadow-lg">
            <h2 className="text-sm sm:text-[15px] font-bold text-gray-900 mb-1.5 font-bold">Still have questions?</h2>
            <p className="text-xs text-gray-500 mb-4 max-w-md mx-auto">Our team is happy to answer any questions about our services and approach.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a href="mailto:info@saninnovation.in" className="inline-flex items-center justify-center gap-2 rounded-sm bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:shadow-md cursor-pointer">
                Email Us
              </a>
              <a href="tel:9470352144" className="inline-flex items-center justify-center gap-2 rounded-sm border border-gray-200 bg-white hover:bg-gray-50 px-5 py-2.5 text-xs font-bold text-gray-700 shadow-sm transition cursor-pointer">
                Call us at 9470352144
              </a>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
