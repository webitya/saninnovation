export const metadata = {
  title: "Digital Marketing Agency Ranchi | Hyperlocal Focus",
  description: "San Innovation is the premier Digital Marketing Agency in Ranchi. We understand the local market to deliver hyper-targeted, high-ROI campaigns.",
};

import Link from "next/link";

export default function Ranchi() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
          Your Premier <span className="text-gradient">Digital Marketing Agency Ranchi</span>
        </h1>
        <p className="text-xl text-gray-300 mb-16 max-w-2xl mx-auto">
          We bring national-level expertise with a hyperlocal focus, igniting success across Ranchi, Jamshedpur, and Dhanbad.
        </p>

        <div className="glass p-10 rounded-3xl border border-white/10 text-left mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Why Choose a Ranchi-Based Agency?</h2>
          <p className="text-lg text-gray-300 mb-6">
            The primary advantage is localized expertise. San Innovation understands the specific consumer behavior, regional competitive landscape, and language nuances of Ranchi and Jharkhand.
          </p>
          <p className="text-lg text-gray-300">
            This ensures your campaigns are hyper-targeted and highly relevant, resulting in lower CPCs and significantly higher conversion rates compared to large national firms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <Link href="/services/seo-services" className="glass p-6 rounded-2xl border border-white/10 hover:bg-white/5 transition-all text-white font-semibold">
              SEO Services in Ranchi
           </Link>
           <Link href="/services/google-ads-ppc" className="glass p-6 rounded-2xl border border-white/10 hover:bg-white/5 transition-all text-white font-semibold">
              PPC Management Ranchi
           </Link>
        </div>
      </div>
    </div>
  );
}
