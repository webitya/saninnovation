export const metadata = {
  title: "Digital Marketing Services in Ranchi | Best Digital Marketing Services",
  description: "Explore our comprehensive Digital Marketing Services in Ranchi. From SEO and PPC to UGC Videos, we have the strategies to scale your business.",
};

import Link from "next/link";

export default function ServicesHub() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-6xl w-full text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
          Best Digital Marketing Services <br className="hidden md:block"/>
          <span className="text-gradient">in Ranchi & Beyond</span>
        </h1>
        <p className="text-xl text-gray-300 mb-16 max-w-3xl mx-auto">
          We offer a full suite of performance-driven marketing solutions designed to elevate your brand, capture high-intent leads, and dominate organic search.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/services/seo-services" className="block glass p-8 rounded-3xl border border-white/10 hover:border-accent transition-all hover:-translate-y-2 text-left group">
            <div className="text-4xl mb-6">📈</div>
            <h2 className="text-2xl font-bold mb-4 text-white group-hover:text-accent transition-colors">SEO Services</h2>
            <p className="text-gray-400">Technical SEO Experts providing On-Page, Off-Page, and Content Entity Optimization to secure sustainable organic growth.</p>
          </Link>
          
          <Link href="/services/google-ads-ppc" className="block glass p-8 rounded-3xl border border-white/10 hover:border-accent transition-all hover:-translate-y-2 text-left group">
            <div className="text-4xl mb-6">🎯</div>
            <h2 className="text-2xl font-bold mb-4 text-white group-hover:text-accent transition-colors">Google Ads & PPC</h2>
            <p className="text-gray-400">Immediate lead generation capturing high-intent users actively searching for your service right now.</p>
          </Link>

          <Link href="/services/ugc-video-services" className="block glass p-8 rounded-3xl border border-white/10 hover:border-accent transition-all hover:-translate-y-2 text-left group">
            <div className="text-4xl mb-6">🎥</div>
            <h2 className="text-2xl font-bold mb-4 text-white group-hover:text-accent transition-colors">UGC Video Services</h2>
            <p className="text-gray-400">Authentic, high-converting User Generated Content for Meta and TikTok. The human element required to build T-E-A-T.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
