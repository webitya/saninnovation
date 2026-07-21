export const metadata = {
  title: "Cancellation & Returns | San Innovation",
  description: "Cancellation and Returns policy for San Innovation Eservice Pvt. Ltd.",
};

import { FaTimesCircle } from "react-icons/fa";

const sections = [
  {
    title: "Overview",
    content: "This policy outlines the procedures for cancelling services with San Innovation Eservice Pvt. Ltd. As a provider of digital marketing services, we do not deal with physical returns.",
  },
  {
    title: "1. Cancelling Monthly Retainers",
    paragraphs: [
      "For ongoing services such as Monthly SEO or Ad Management, you may cancel your subscription by providing a written notice of cancellation to our support email at least 15 days prior to your next billing cycle.",
      "If cancellation notice is given less than 15 days before the next billing cycle, you may be billed for the subsequent month as resources and planning have already been allocated.",
    ],
  },
  {
    title: "2. Cancelling Fixed-Price Projects",
    content: "For fixed-price projects (e.g., website development), cancellation must be communicated in writing. If the project is cancelled mid-development, San Innovation reserves the right to retain all payments made up to the point of cancellation to cover labor and resources expended.",
  },
  {
    title: "3. Returns",
    content: "Because our products are digital services, time, and intellectual property, we cannot accept 'returns' in the traditional sense. Once a service is rendered, it cannot be returned. Please refer to our Refund Policy for financial disputes.",
  },
  {
    title: "4. Contact Information",
    contactList: [
      "Company Name: San Innovation Eservice Pvt. Ltd.",
      "Email: support@saninnovation.in",
      "Phone: 9470352144",
      "Address: Ranchi, Jharkhand 834001, India",
    ],
  },
];

export default function CancellationReturns() {
  return (
    <div className="w-full bg-[#fafafa] min-h-[80vh] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto space-y-4">
        
        {/* Title Header Card */}
        <div className="rounded-sm border border-gray-200 bg-white p-6 md:p-8 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center shadow-sm">
              <FaTimesCircle size={15} className="text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl md:text-3xl font-extrabold text-gray-900">Cancellation & Returns</h1>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-3">
          {sections.map((sec) => (
            <div key={sec.title} className="rounded-sm border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-3">{sec.title}</h2>
              {sec.content && <p className="text-[13px] text-gray-600 leading-relaxed">{sec.content}</p>}
              {sec.paragraphs && (
                <div className="space-y-3">
                  {sec.paragraphs.map((p, i) => (
                    <p key={i} className="text-[13px] text-gray-600 leading-relaxed">{p}</p>
                  ))}
                </div>
              )}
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
