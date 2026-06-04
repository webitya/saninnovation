export const metadata = {
  title: "Terms of Service | San Innovation",
  description: "Terms of Service and conditions for using San Innovation services.",
};

export default function TermsOfService() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-12 text-center">
          <span className="text-gradient">Terms of Service</span>
        </h1>
        
        <div className="glass p-8 md:p-12 rounded-3xl border border-white/10 space-y-8 text-gray-300">
          <p><strong>Last Updated:</strong> January 1, 2024</p>
          <p>
            Welcome to San Innovation Eservice Pvt. Ltd. By accessing our website and using our digital marketing services, you agree to be bound by these Terms of Service.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Services Provided</h2>
          <p>
            San Innovation Eservice Pvt. Ltd. provides digital marketing services including but not limited to SEO, Google Ads, Meta Ads, and UGC Video production. The scope of services will be explicitly detailed in a separate agreement or proposal provided to the client.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Client Responsibilities</h2>
          <p>
            Clients are expected to provide timely access to necessary assets, websites, and accounts required to perform the agreed-upon services. Delays in providing access may result in project timeline extensions.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Payment Terms</h2>
          <p>
            Payments are due as outlined in the invoice or agreement. We utilize third-party payment gateways for processing transactions securely. All fees are non-refundable unless explicitly stated in our Refund Policy.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Governing Law</h2>
          <p>
            These Terms shall be governed and construed in accordance with the laws of India, specifically within the jurisdiction of Ranchi, Jharkhand.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">5. Contact Information</h2>
          <ul className="list-disc pl-6 mt-4 space-y-2 text-gray-400">
            <li><strong>Company Name:</strong> San Innovation Eservice Pvt. Ltd.</li>
            <li><strong>Email:</strong> support@saninnovation.in</li>
            <li><strong>Phone:</strong> 9470352144</li>
            <li><strong>Address:</strong> Ranchi, Jharkhand 834001, India</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
