import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 glass top-0 left-0 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold tracking-tighter">
              San <span className="text-gradient">Innovation</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link
                href="/"
                className="hover:text-accent transition-colors px-3 py-2 rounded-md text-sm font-medium"
              >
                Home
              </Link>
              <Link
                href="/about-us"
                className="hover:text-accent transition-colors px-3 py-2 rounded-md text-sm font-medium"
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="hover:text-accent transition-colors px-3 py-2 rounded-md text-sm font-medium"
              >
                Services
              </Link>
              <Link
                href="/ranchi"
                className="hover:text-accent transition-colors px-3 py-2 rounded-md text-sm font-medium"
              >
                Ranchi
              </Link>
              <Link
                href="/faq"
                className="hover:text-accent transition-colors px-3 py-2 rounded-md text-sm font-medium"
              >
                FAQ
              </Link>
            </div>
          </div>
          <div>
            <Link
              href="/services"
              className="bg-accent hover:bg-blue-600 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-[0_0_15px_rgba(59,130,246,0.5)]"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
