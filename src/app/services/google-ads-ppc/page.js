export const metadata = {
  title: "Google Ads & PPC Services | Best PPC Company India",
  description: "Drive immediate, high-intent traffic with our expert Google Ads & PPC Services. We are the Best PPC Company in India.",
};

import Link from "next/link";

export default function GoogleAdsPpc() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
          Targeted Growth with <br className="hidden md:block"/>
          <span className="text-gradient">Google Ads & PPC Services</span>
        </h1>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Capture high-intent users actively searching for your services. As a leading PPC company in India, we deliver campaigns engineered for maximum ROI.
        </p>
        
        <div className="glass p-12 rounded-3xl border border-white/10 mb-16">
          <h2 className="text-3xl font-bold mb-6">Immediate Lead Generation</h2>
          <p className="text-gray-400 text-lg mb-8">
            The fastest way to generate leads depends on intent. Google Ads captures high-intent users actively searching for your service right now. Our certified experts ensure every click counts.
          </p>
          <div className="flex justify-center gap-4">
             <Link href="/services" className="bg-accent hover:bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all">
              Get a Custom Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
