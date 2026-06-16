export const metadata = {
  title: "Refund Policy | San Innovation",
  description: "Refund Policy for San Innovation Eservice Pvt. Ltd.",
};

export default function RefundPolicy() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-12 text-center">
          <span className="text-gradient">Refund Policy</span>
        </h1>
        
        <div className="glass p-8 md:p-12 rounded-3xl border border-white/10 space-y-8 text-gray-300">
          <p>
            At San Innovation Eservice Pvt. Ltd., we strive to provide the highest quality digital marketing and web development services. Due to the nature of digital services and the resources immediately allocated upon commencement of a project, our refund policy is strictly structured.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Non-Refundable Services</h2>
          <p>
            Once a project has commenced, strategy has been delivered, or ad campaigns have been launched, the fees paid are non-refundable. This includes:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>SEO monthly retainers once work has begun for the month.</li>
            <li>Ad spend budgets transferred to platforms (Google, Meta).</li>
            <li>Completed web development milestones.</li>
            <li>Delivered UGC Video content.</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Eligible Refunds</h2>
          <p>
            Refunds may only be considered in the following rare circumstances:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>A duplicate payment was accidentally processed.</li>
            <li>You wish to cancel a service before any preliminary work, onboarding, or strategy development has commenced (typically within 24 hours of payment).</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Requesting a Refund</h2>
          <p>
            To request a refund under the eligible conditions, please email our support team with your transaction details and reason for the request. We will review the request and respond within 3-5 business days. Approved refunds will be credited into your original payment methods within 5-7 days.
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
