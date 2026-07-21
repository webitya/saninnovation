export const metadata = {
  title: "Terms of Service | San Innovation",
  description: "Terms of Service and conditions for using San Innovation services.",
};

import { FaGavel } from "react-icons/fa";

const sections = [
  {
    title: "Introduction",
    content: "Welcome to San Innovation Eservice Pvt. Ltd. By accessing our website and using our digital marketing services, you agree to be bound by these Terms of Service.",
  },
  {
    title: "1. Services Provided",
    content: "San Innovation Eservice Pvt. Ltd. provides digital marketing services including but not limited to SEO, Google Ads, Meta Ads, and UGC Video production. The scope of services will be explicitly detailed in a separate agreement or proposal provided to the client.",
  },
  {
    title: "2. Client Responsibilities",
    content: "Clients are expected to provide timely access to necessary assets, websites, and accounts required to perform the agreed-upon services. Delays in providing access may result in project timeline extensions.",
  },
  {
    title: "3. Payment Terms",
    content: "Payments are due as outlined in the invoice or agreement. We utilize third-party payment gateways for processing transactions securely. All fees are non-refundable unless explicitly stated in our Refund Policy.",
  },
  {
    title: "4. Governing Law",
    content: "These Terms shall be governed and construed in accordance with the laws of India, specifically within the jurisdiction of Ranchi, Jharkhand.",
  },
  {
    title: "5. Contact Information",
    contactList: [
      "Company Name: San Innovation Eservice Pvt. Ltd.",
      "Email: support@saninnovation.in",
      "Phone: 9470352144",
      "Address: Ranchi, Jharkhand 834001, India",
    ],
  },
];

export default function TermsOfService() {
  return (
    <div className="w-full bg-[#fafafa] min-h-[80vh] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto space-y-4">
        
        {/* Title Header Card */}
        <div className="rounded-sm border border-gray-200 bg-white p-6 md:p-8 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center shadow-sm">
              <FaGavel size={15} className="text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl md:text-3xl font-extrabold text-gray-900">Terms of Service</h1>
            </div>
          </div>
          <p className="text-[12px] text-gray-500">
            <strong className="text-gray-700">Last Updated:</strong> January 1, 2024
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-3">
          {sections.map((sec) => (
            <div key={sec.title} className="rounded-sm border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-3">{sec.title}</h2>
              {sec.content && <p className="text-[13px] text-gray-600 leading-relaxed">{sec.content}</p>}
              {sec.contactList && (
                <ul className="space-y-2 mt-3">
                  {sec.contactList.map((item, i) => (
                    <li key={i} className="text-[13px] text-gray-500">{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
