export const metadata = {
  title: "About San Innovation Eservice Pvt. Ltd.",
  description: "Our Expertise & Trust. Built on Performance, Driven by Trust in Ranchi, Jharkhand.",
};

import Link from "next/link";

export default function AboutUs() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-12 text-center">
          San Innovation Eservice Pvt. Ltd.: <br className="hidden md:block"/>
          <span className="text-gradient">Built on Performance, Driven by Trust</span>
        </h1>
        
        <div className="glass p-8 md:p-12 rounded-3xl mb-12 border border-white/10">
          <h2 className="text-3xl font-bold mb-6 text-white">The Origin Story</h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            San Innovation was founded with a singular mission in Ranchi: To fill the gap for performance-driven, ethical marketing in Jharkhand. We recognized that businesses needed more than just a digital presence; they needed sustainable growth built on a foundation of trust and measurable results.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            Our unwavering commitment is to Google’s Helpful Content Guidelines (HCE). We believe that the best way to win in search and social is by providing genuine value, ensuring every strategy we deploy is ethical, user-centric, and designed to stand the test of time.
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
            The San Innovation <span className="text-accent">4-Phase Growth System</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="glass p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 text-6xl opacity-10 group-hover:opacity-20 transition-opacity">1</div>
              <h3 className="text-xl font-bold mb-3 text-white">Audit</h3>
              <p className="text-gray-400">Comprehensive analysis of your current digital footprint, identifying critical bottlenecks and growth opportunities.</p>
            </div>
            <div className="glass p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 text-6xl opacity-10 group-hover:opacity-20 transition-opacity">2</div>
              <h3 className="text-xl font-bold mb-3 text-white">EEAT Strategy</h3>
              <p className="text-gray-400">Building a robust framework of Experience, Expertise, Authoritativeness, and Trustworthiness tailored to your niche.</p>
            </div>
            <div className="glass p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 text-6xl opacity-10 group-hover:opacity-20 transition-opacity">3</div>
              <h3 className="text-xl font-bold mb-3 text-white">Technical Execution</h3>
              <p className="text-gray-400">Flawless implementation of advanced SEO, high-converting PPC campaigns, and lightning-fast web development.</p>
            </div>
            <div className="glass p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 text-6xl opacity-10 group-hover:opacity-20 transition-opacity">4</div>
              <h3 className="text-xl font-bold mb-3 text-white">AI-Augmented Scaling</h3>
              <p className="text-gray-400">Leveraging cutting-edge generative AI to future-proof your marketing, dominating AI Overviews and conversational search.</p>
            </div>
          </div>
        </div>

        <div className="glass p-10 rounded-3xl border border-accent/30 text-center bg-blue-900/10">
          <h2 className="text-3xl font-bold mb-6 text-white">Meet the Certified Experts Behind Your Success</h2>
          <p className="text-xl text-gray-300 mb-8">
            All our services are executed by certified specialists who are masters of their craft. Discover the minds that will drive your digital transformation.
          </p>
          <Link href="/about-us/our-team" className="inline-block bg-accent hover:bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]">
            Meet Our Team
          </Link>
        </div>
      </div>
    </div>
  );
}
