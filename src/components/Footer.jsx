import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20 pt-10 pb-8 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-tighter mb-4 block">
              San <span className="text-gradient">Innovation</span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-6 text-sm">
              The leading Digital Marketing Agency in Ranchi and Jharkhand, specializing in performance-based SEO, PPC, and Website Development.
            </p>
            <div className="text-gray-400 space-y-2 text-sm">
              <p>
                <span className="font-semibold text-white">Phone:</span>{" "}
                <a href="tel:9470352144" className="hover:text-accent transition-colors">9470352144</a>
              </p>
              <p>
                <span className="font-semibold text-white">Email:</span>{" "}
                <a href="mailto:info@saninnovation.in" className="hover:text-accent transition-colors">info@saninnovation.in</a>{" "}
                |{" "}
                <a href="mailto:support@saninnovation.in" className="hover:text-accent transition-colors">support@saninnovation.in</a>
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-4 text-white uppercase tracking-wider">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/seo-services" className="text-gray-400 hover:text-accent transition-colors">
                  SEO Services
                </Link>
              </li>
              <li>
                <Link href="/services/google-ads-ppc" className="text-gray-400 hover:text-accent transition-colors">
                  Google Ads & PPC
                </Link>
              </li>
              <li>
                <Link href="/services/ugc-video-services" className="text-gray-400 hover:text-accent transition-colors">
                  UGC Video Services
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-4 text-white uppercase tracking-wider">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about-us" className="text-gray-400 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/about-us/our-team" className="text-gray-400 hover:text-accent transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/ranchi" className="text-gray-400 hover:text-accent transition-colors">
                  Local Agency in Ranchi
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="text-gray-400 hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-4 text-white uppercase tracking-wider">Policy</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shipping-policy" className="text-gray-400 hover:text-accent transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="text-gray-400 hover:text-accent transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/cancellation-returns" className="text-gray-400 hover:text-accent transition-colors">
                  Cancellation & Returns
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-4 text-white uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy" className="text-gray-400 hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-gray-400 hover:text-accent transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} San Innovation Eservice Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
