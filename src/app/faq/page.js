import Script from "next/script";

export const metadata = {
  title: "FAQ | San Innovation Digital Marketing",
  description: "Frequently Asked Questions about our Digital Marketing Services, EEAT standards, SEO, and more.",
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the primary advantages of hiring a Digital Marketing Agency in Ranchi versus a large national firm?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The primary advantage is localized expertise. San Innovation understands the specific consumer behavior, regional competitive landscape, and language nuances of Ranchi and Jharkhand, ensuring your campaigns are hyper-targeted and highly relevant, resulting in lower CPCs and higher conversion rates."
        }
      },
      {
        "@type": "Question",
        "name": "How does San Innovation ensure my website meets Google’s new EEAT standards?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We implement a comprehensive EEAT audit focusing on transparency and authority. This involves structuring your About Us and Team pages with expert credentials, ensuring content is signed by certified authors, providing clear citation sources, and maintaining exceptional site security and privacy controls."
        }
      },
      {
        "@type": "Question",
        "name": "Is SEO still necessary with the rise of Google’s Search Generative Experience (SGE)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, SEO is more critical than ever, but it has evolved into GEO (Generative Engine Optimization). SGE relies entirely on the most authoritative, trusted, and well-structured organic results. If your site doesn't rank organically, it won't appear in the AI Overview. We optimize for SGE structure and direct answers."
        }
      },
      {
        "@type": "Question",
        "name": "What is the fastest way to acquire customers: Meta Ads or Google Ads?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The fastest way to acquire customers depends on intent. Google Ads captures high-intent users actively searching for your service right now. Meta Ads (Facebook/Instagram) excel at generating demand and capturing passive users through highly visual, cost-effective campaigns."
        }
      },
      {
        "@type": "Question",
        "name": "What are San Innovation's Core Web Vitals targets for new website development projects?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For all new web development projects, San Innovation strictly targets an LCP (Largest Contentful Paint) below 2.0 seconds, a near-zero CLS (Cumulative Layout Shift), and a pristine mobile-first experience, ensuring compliance with Google's highest performance standards."
        }
      }
    ]
  };

  return (
    <>
      <Script id="faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema)}
      </Script>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl py-16">
          <section className="mb-10 grid gap-4 md:grid-cols-[1.1fr_0.9fr] items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-accent mb-3">FAQ</p>
              <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                Frequently asked questions about our Ranchi marketing services.
              </h1>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 md:max-w-md">
              Answers written in plain language so you can understand how our local SEO, PPC, UGC, and performance systems work.
            </p>
          </section>

          <div className="grid gap-4">
            {faqSchema.mainEntity.map((faq, idx) => (
              <div key={idx} className="glass-soft rounded-4xl border border-white/10 p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.18)] transition-all hover:-translate-y-0.5 hover:border-accent/30">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <h3 className="text-lg md:text-xl font-semibold text-white leading-snug md:max-w-2xl">Q: {faq.name}</h3>
                  <span className="text-xs uppercase tracking-[0.35em] text-slate-400">Answer</span>
                </div>
                <p className="mt-4 text-sm md:text-base leading-7 text-slate-300">
                  {faq.acceptedAnswer.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
