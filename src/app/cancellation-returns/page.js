export const metadata = {
  title: "Cancellation & Returns | San Innovation",
  description: "Cancellation and Returns policy for San Innovation Eservice Pvt. Ltd.",
};

export default function CancellationReturns() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-12 text-center">
          <span className="text-gradient">Cancellation & Returns</span>
        </h1>
        
        <div className="glass p-8 md:p-12 rounded-3xl border border-white/10 space-y-8 text-gray-300">
          <p>
            This policy outlines the procedures for cancelling services with San Innovation Eservice Pvt. Ltd. As a provider of digital marketing services, we do not deal with physical returns.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Cancelling Monthly Retainers</h2>
          <p>
            For ongoing services such as Monthly SEO or Ad Management, you may cancel your subscription by providing a written notice of cancellation to our support email at least 15 days prior to your next billing cycle. 
          </p>
          <p>
            If cancellation notice is given less than 15 days before the next billing cycle, you may be billed for the subsequent month as resources and planning have already been allocated.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Cancelling Fixed-Price Projects</h2>
          <p>
            For fixed-price projects (e.g., website development), cancellation must be communicated in writing. If the project is cancelled mid-development, San Innovation reserves the right to retain all payments made up to the point of cancellation to cover labor and resources expended.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Returns</h2>
          <p>
            Because our products are digital services, time, and intellectual property, we cannot accept "returns" in the traditional sense. Once a service is rendered, it cannot be returned. Please refer to our Refund Policy for financial disputes.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Contact Information</h2>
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
