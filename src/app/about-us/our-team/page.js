export const metadata = {
  title: "Our Team | San Innovation Eservice Pvt. Ltd.",
  description: "Meet the Certified Experts Behind Your Success at San Innovation.",
};

export default function OurTeam() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
          Meet the <span className="text-gradient">Certified Experts</span>
        </h1>
        <p className="text-xl text-gray-300 mb-16 max-w-2xl mx-auto">
          All our services are executed by certified specialists who are masters of their craft. 
          Our team is built on proven expertise and local impact.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass p-8 rounded-3xl border border-white/10 text-center">
             <div className="w-32 h-32 bg-blue-900/50 rounded-full mx-auto mb-6 flex items-center justify-center border border-accent">
                <span className="text-4xl text-accent">S</span>
             </div>
             <h2 className="text-2xl font-bold text-white mb-2">San Innovation Leader</h2>
             <p className="text-accent mb-4">Google Partner Certified</p>
             <p className="text-gray-400">Expert in Technical SEO and driving High-ROI Digital Transformation.</p>
          </div>
          <div className="glass p-8 rounded-3xl border border-white/10 text-center">
             <div className="w-32 h-32 bg-purple-900/50 rounded-full mx-auto mb-6 flex items-center justify-center border border-purple-500">
                <span className="text-4xl text-purple-500">E</span>
             </div>
             <h2 className="text-2xl font-bold text-white mb-2">PPC & Meta Expert</h2>
             <p className="text-purple-400 mb-4">Meta Blueprint Certified</p>
             <p className="text-gray-400">Master of high-intent customer acquisition and highly visual social campaigns.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
