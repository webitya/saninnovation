import Head from "next/head";
import Link from "next/link";
import Script from "next/script";

export default function Home() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://saninnovation.in/#organization",
        "name": "San Innovation Eservice Pvt. Ltd.",
        "url": "https://saninnovation.in/",
        "logo": "https://saninnovation.in/images/san-innovation-logo.svg",
        "description": "The leading Digital Marketing Agency in Ranchi and Jharkhand, specializing in performance-based SEO, PPC, and Website Development.",
        "sameAs": [
          "https://www.facebook.com/[YourPageHandle]",
          "https://www.linkedin.com/company/san-innovation-eservice-pvt-ltd",
          "https://twitter.com/[YourHandle]"
        ]
      },
      {
        "@type": "WebSite",
        "url": "https://saninnovation.in/",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://saninnovation.in/search?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://saninnovation.in/#localbusiness",
        "name": "San Innovation Eservice Pvt. Ltd.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "[Insert Full Street Address Here]",
          "addressLocality": "Ranchi",
          "addressRegion": "Jharkhand",
          "postalCode": "[834001]",
          "addressCountry": "IN"
        },
        "telephone": "9470352144",
        "priceRange": "$$",
        "serviceType": "Digital Marketing Agency",
        "areaServed": [
          { "@type": "State", "name": "Jharkhand" },
          { "@type": "Country", "name": "India" }
        ]
      }
    ]
  };

  return (
    <>
      <Script id="schema-markup" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(schemaMarkup)}
      </Script>
      <div className="flex flex-col flex-1 items-center justify-center w-full">
        {/* Hero Section */}
        <section className="w-full min-h-[80vh] flex flex-col justify-center items-center text-center px-4 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
          
          <h1 className="max-w-5xl text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            The Leading Digital Marketing Agency in Ranchi & Jharkhand: <span className="text-gradient">Driving Measurable Business Growth</span>
          </h1>
          
          <p className="max-w-3xl text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed">
            San Innovation Eservice Pvt. Ltd. is your strategic partner for high-ROI digital transformation. We specialize in cutting-edge SEO, targeted paid media, and AI-driven content designed for the future of search (SGE).
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact-us" className="bg-accent hover:bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]">
              Get a Free Quote
            </Link>
            <Link href="/about-us" className="glass hover:bg-white/5 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all">
              Learn More About Us
            </Link>
          </div>
        </section>

        {/* EEAT Focus Section */}
        <section className="w-full py-20 px-4 border-t border-white/10 glass relative z-10">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
              Why Trust San Innovation? <span className="text-gradient">Proven Expertise, Local Impact.</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glass p-8 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors">
                <div className="text-4xl mb-4">🥇</div>
                <h3 className="text-xl font-bold mb-4">Certified Google Partner</h3>
                <p className="text-gray-400">Our team holds elite certifications, ensuring your campaigns meet the highest industry standards for performance and compliance.</p>
              </div>
              <div className="glass p-8 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold mb-4">Meta Blueprint Certified</h3>
                <p className="text-gray-400">Expert-level strategy and execution across Facebook and Instagram to drive high-intent conversions and massive brand awareness.</p>
              </div>
              <div className="glass p-8 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors">
                <div className="text-4xl mb-4">📍</div>
                <h3 className="text-xl font-bold mb-4">5+ Years in Jharkhand Market</h3>
                <h3 className="text-lg font-semibold text-accent mt-2">Igniting Success Across Ranchi, Jamshedpur, and Dhanbad.</h3>
                <p className="text-gray-400 mt-2">Deep local expertise combined with national-level execution. We understand the Jharkhand consumer better than anyone.</p>
              </div>
            </div>
          </div>
        </section>

        {/* AIO/GEO Block Section */}
        <section className="w-full py-24 px-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] -z-10" />
          <div className="max-w-4xl mx-auto text-center glass p-12 rounded-3xl border border-purple-500/20">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Future-Proof Marketing</h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              We don't just optimize for search; we optimize for <strong className="text-white">Generative AI</strong>. Our strategies ensure your brand captures Zero-Click answers and features prominently in Google’s AI Overviews.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
