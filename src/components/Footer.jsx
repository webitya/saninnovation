import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200/60 mt-20 pt-16 pb-12 text-slate-600 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contrast Banner Card */}
        <div className="p-8 md:p-10 rounded-3xl mb-12 bg-slate-950 text-white shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400 mb-2.5 font-semibold">Ready for measurable growth?</p>
              <h2 className="text-2xl md:text-3.5xl font-extrabold text-white leading-tight">Start your next digital campaign with clarity and confidence.</h2>
              <p className="text-slate-400 mt-3 text-sm max-w-2xl leading-relaxed">
                Local expertise. Transparent reporting. A performance-driven team that helps your brand win online in Jharkhand and beyond.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Link href="/contact-us" className="inline-flex items-center justify-center rounded-full bg-white hover:bg-slate-100 px-6 py-3 text-[13px] font-bold text-slate-950 shadow-md hover:shadow-lg transition-all duration-300">
                Book a Free Consultation
              </Link>
              <a href="tel:9470352144" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3 text-[13px] font-bold text-white transition-all duration-300">
                Call 9470352144
              </a>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4">
            <Link href="/" className="text-xl font-extrabold tracking-tight block text-slate-900 hover:opacity-90 transition-opacity">
              San <span className="text-gradient font-black">Innovation</span>
            </Link>
            <p className="text-slate-500 text-[13px] leading-relaxed max-w-sm">
              Performance-driven digital marketing for businesses in Ranchi and Jharkhand, built around measurable growth and local expertise.
            </p>
            <div className="space-y-2 text-[13px] text-slate-500">
              <p>
                <span className="font-semibold text-slate-800">Phone:</span>{" "}
                <a href="tel:9470352144" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">9470352144</a>
              </p>
              <p>
                <span className="font-semibold text-slate-800">Email:</span>{" "}
                <a href="mailto:info@saninnovation.in" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">info@saninnovation.in</a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold mb-4 uppercase tracking-[0.2em] text-slate-800">Services</h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link href="/services/seo-services" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">SEO Services</Link>
              </li>
              <li>
                <Link href="/services/google-ads-ppc" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Google Ads & PPC</Link>
              </li>
              <li>
                <Link href="/services/ugc-video-services" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">UGC Video Services</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold mb-4 uppercase tracking-[0.2em] text-slate-800">Company</h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link href="/about-us" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">About Us</Link>
              </li>
              <li>
                <Link href="/about-us/our-team" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Our Team</Link>
              </li>
              <li>
                <Link href="/ranchi" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Local Agency in Ranchi</Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">FAQ</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold mb-4 uppercase tracking-[0.2em] text-slate-800">Policies</h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link href="/shipping-policy" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Shipping Policy</Link>
              </li>
              <li>
                <Link href="/refund-policy" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Refund Policy</Link>
              </li>
              <li>
                <Link href="/cancellation-returns" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Cancellation & Returns</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold mb-4 uppercase tracking-[0.2em] text-slate-800">Legal</h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link href="/privacy-policy" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-slate-500 hover:text-blue-600 transition-colors font-medium">Terms of Service</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100 text-center text-slate-400 text-xs">
          &copy; {new Date().getFullYear()} San Innovation Eservice Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
