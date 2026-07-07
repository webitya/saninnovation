import Script from "next/script";
import { FaQuestionCircle } from "react-icons/fa";

export const metadata = {
  title: "FAQ | San Innovation Digital Marketing",
  description: "Frequently Asked Questions about our Digital Marketing Services, EEAT standards, SEO, and more.",
};

const faqs = [
  {
    q: "What are the primary advantages of hiring a Digital Marketing Agency in Ranchi versus a large national firm?",
    a: "The primary advantage is localized expertise. San Innovation understands the specific consumer behavior, regional competitive landscape, and language nuances of Ranchi and Jharkhand, ensuring your campaigns are hyper-targeted and highly relevant, resulting in lower CPCs and higher conversion rates.",
  },
  {
    q: "How does San Innovation ensure my website meets Google's new EEAT standards?",
    a: "We implement a comprehensive EEAT audit focusing on transparency and authority. This involves structuring your About Us and Team pages with expert credentials, ensuring content is signed by certified authors, providing clear citation sources, and maintaining exceptional site security and privacy controls.",
  },
  {
    q: "Is SEO still necessary with the rise of Google's Search Generative Experience (SGE)?",
    a: "Yes, SEO is more critical than ever, but it has evolved into GEO (Generative Engine Optimization). SGE relies entirely on the most authoritative, trusted, and well-structured organic results. If your site doesn't rank organically, it won't appear in the AI Overview. We optimize for SGE structure and direct answers.",
  },
  {
    q: "What is the fastest way to acquire customers: Meta Ads or Google Ads?",
    a: "The fastest way to acquire customers depends on intent. Google Ads captures high-intent users actively searching for your service right now. Meta Ads (Facebook/Instagram) excel at generating demand and capturing passive users through highly visual, cost-effective campaigns.",
  },
  {
    q: "What are San Innovation's Core Web Vitals targets for new website development projects?",
    a: "For all new web development projects, San Innovation strictly targets an LCP (Largest Contentful Paint) below 2.0 seconds, a near-zero CLS (Cumulative Layout Shift), and a pristine mobile-first experience, ensuring compliance with Google's highest performance standards.",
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
  return (
    <>
      <Script id="faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema)}
      </Script>

      <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-5xl mx-auto space-y-4">

          {/* ── Header ── */}
          <section className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6 md:p-8">
            <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] items-start">
              <div>
                <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 text-blue-400 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-[5px] mb-4">
                  FAQ
                </div>
                <h1 className="text-2xl md:text-4xl font-bold text-white leading-tight">
                  Frequently asked questions about our{" "}
                  <span className="text-blue-500">Ranchi marketing services.</span>
                </h1>
              </div>
              <p className="text-[13px] leading-relaxed text-gray-400 md:mt-4">
                Answers written in plain language so you can understand how our local SEO, PPC, UGC, and performance systems work.
              </p>
            </div>
          </section>

          {/* ── FAQ Cards ── */}
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-5 md:p-7 hover:border-blue-600/30 transition-all duration-200 hover:bg-[#111]"
              >
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center shrink-0 mt-0.5">
                    <FaQuestionCircle size={14} className="text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-[14px] md:text-[15px] font-semibold text-white leading-snug mb-3">
                      {faq.q}
                    </h2>
                    <p className="text-[13px] md:text-[13px] leading-7 text-gray-400">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Still have questions ── */}
          <div className="rounded-[5px] border border-blue-600/30 bg-blue-600/5 p-6 text-center">
            <h2 className="text-[16px] font-bold text-white mb-2">Still have questions?</h2>
            <p className="text-[13px] text-gray-400 mb-4">Our team is happy to answer any questions about our services and approach.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a href="mailto:info@saninnovation.in" className="inline-flex items-center justify-center gap-2 rounded-[5px] bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-[13px] font-semibold text-white transition-all">
                Email Us
              </a>
              <a href="tel:9470352144" className="inline-flex items-center justify-center gap-2 rounded-[5px] border border-white/10 bg-white/5 hover:bg-white/10 px-5 py-2.5 text-[13px] font-semibold text-white transition-all">
                Call 9470352144
              </a>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
