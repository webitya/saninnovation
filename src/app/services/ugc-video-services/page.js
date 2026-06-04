export const metadata = {
  title: "UGC Video Services: Authentic Content for High Conversions",
  description: "High-Converting UGC Video Services for Meta & TikTok by San Innovation. Authenticity drives sales.",
};

export default function UgcVideoServices() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-12 text-center leading-tight">
          Authenticity Drives Sales: <br className="hidden md:block"/>
          <span className="text-gradient">High-Converting UGC Video Services for Meta & TikTok</span>
        </h1>
        
        <div className="glass p-8 rounded-3xl mb-16 border-l-4 border-purple-500 bg-purple-900/10">
          <h2 className="text-2xl font-bold mb-4 text-white">What are UGC Videos?</h2>
          <p className="text-xl text-gray-300 leading-relaxed font-medium">
            UGC (User Generated Content) Videos are authentic, unscripted videos created by real people to promote a product or service, delivering social proof that drastically outperforms polished studio ads on platforms like Meta, Instagram Reels, and TikTok.
          </p>
        </div>

        <div className="mb-16 glass p-10 rounded-3xl border border-white/10">
          <h2 className="text-3xl font-bold mb-6 text-white">Why UGC is Critical in the AI Era</h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            The market demands authenticity. AI-generated content struggles to replicate human trust and emotion. UGC provides the crucial human element required to build T-E-A-T (Trustworthiness).
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-8 text-center">Key Service Offerings</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass p-8 rounded-2xl border border-white/10 text-center hover:border-accent/50 transition-colors">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-white mb-2">1. Creator Sourcing and Vetting</h3>
            </div>
            <div className="glass p-8 rounded-2xl border border-white/10 text-center hover:border-accent/50 transition-colors">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold text-white mb-2">2. Performance Scripting (Hook Optimization)</h3>
            </div>
            <div className="glass p-8 rounded-2xl border border-white/10 text-center hover:border-accent/50 transition-colors">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-xl font-bold text-white mb-2">3. Ad Placement and Iterative Testing</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
