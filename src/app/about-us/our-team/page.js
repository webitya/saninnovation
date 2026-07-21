export const metadata = {
  title: "Our Team | San Innovation Eservice Pvt. Ltd.",
  description: "Meet the Certified Experts Behind Your Success at San Innovation.",
};

export default function OurTeam() {
  return (
    <div className="w-full bg-[#fafafa] min-h-[80vh] px-4 py-16 flex items-center justify-center">
      <div className="max-w-4xl w-full text-center">
        
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-gray-900">
          Meet the <span className="text-blue-600">Certified Experts</span>
        </h1>
        
        <p className="text-base text-gray-600 mb-12 max-w-2xl mx-auto">
          All our services are executed by certified specialists who are masters of their craft. 
          Our team is built on proven expertise and local impact.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          
          {/* Leader Card */}
          <div className="bg-white p-8 rounded-sm border border-gray-200 shadow-md text-center">
             <div className="w-32 h-32 bg-blue-50 rounded-full mx-auto mb-6 flex items-center justify-center border border-blue-100 shadow-sm">
                <span className="text-4xl font-extrabold text-blue-600">S</span>
             </div>
             <h2 className="text-2xl font-bold text-gray-900 mb-2">San Innovation Leader</h2>
             <p className="text-blue-600 font-semibold mb-4 text-sm uppercase tracking-wider">Google Partner Certified</p>
             <p className="text-gray-600 text-sm leading-relaxed">Expert in Technical SEO and driving High-ROI Digital Transformation.</p>
          </div>

          {/* Expert Card */}
          <div className="bg-white p-8 rounded-sm border border-gray-200 shadow-md text-center">
             <div className="w-32 h-32 bg-blue-50 rounded-full mx-auto mb-6 flex items-center justify-center border border-blue-100 shadow-sm">
                <span className="text-4xl font-extrabold text-blue-600">E</span>
             </div>
             <h2 className="text-2xl font-bold text-gray-900 mb-2">PPC & Meta Expert</h2>
             <p className="text-blue-600 font-semibold mb-4 text-sm uppercase tracking-wider">Meta Blueprint Certified</p>
             <p className="text-gray-600 text-sm leading-relaxed">Master of high-intent customer acquisition and highly visual social campaigns.</p>
          </div>

        </div>
      </div>
    </div>
  );
}
