export const metadata = {
  title: "Expert SEO Services in Ranchi: Technical, On-Page & Off-Page",
  description: "Comprehensive SEO Services in Ranchi. Earn your spot at the top of Google SERPs with our Technical, On-Page, and Off-Page expertise.",
};

export default function SeoServices() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-12 text-center leading-tight">
          Comprehensive SEO Services in Ranchi: <br className="hidden md:block"/>
          <span className="text-gradient">Earning Your Spot at the Top of Google SERPs</span>
        </h1>
        
        <div className="glass p-8 rounded-3xl mb-16 border-l-4 border-accent bg-blue-900/10">
          <h2 className="text-2xl font-bold mb-4 text-white">What is Modern SEO?</h2>
          <p className="text-xl text-gray-300 leading-relaxed font-medium">
            Modern SEO is a multi-faceted discipline that combines technical excellence, user experience (UX), and high-EEAT content to secure sustainable organic growth in the age of AI search engines.
          </p>
        </div>

        <div className="space-y-12">
          {/* Pillar 1 */}
          <div className="glass p-10 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-accent/50 transition-all">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all" />
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-accent text-white text-xl">1</span>
              Pillar 1: Technical SEO Excellence
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              We focus on Core Web Vitals, targeting an LCP under 2.5s and absolute CLS Stability. By implementing Advanced Schema and ensuring a robust Mobile-First architecture, we ensure your website’s engine is flawless.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="glass p-10 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-accent/50 transition-all">
            <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all" />
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-600 text-white text-xl">2</span>
              Pillar 2: Content & Entity Optimization
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              We discuss and implement Topical Authority (not just keywords), optimizing for Conversational Search. By linking content meticulously, we build strong business Entities that Google trusts, cementing your EEAT profile.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="glass p-10 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-accent/50 transition-all">
            <div className="absolute right-1/2 top-1/2 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all" />
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500 text-white text-xl">3</span>
              Pillar 3: Off-Page Authority & Trust
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              We execute high-impact, ethical link building strategies. Our focus is squarely on generating local citations and engaging in digital PR to maximize Authority specifically within the Jharkhand region.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
