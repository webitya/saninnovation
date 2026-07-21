export const metadata = {
  title: "Refund Policy | San Innovation",
  description: "Refund Policy for San Innovation Eservice Pvt. Ltd.",
};

import { FaFileAlt } from "react-icons/fa";

const sections = [
  {
    title: "Overview",
    content: "At San Innovation Eservice Pvt. Ltd., we strive to provide the highest quality digital marketing and web development services. Due to the nature of digital services and the resources immediately allocated upon commencement of a project, our refund policy is strictly structured.",
  },
  {
    title: "1. Non-Refundable Services",
    content: "Once a project has commenced, strategy has been delivered, or ad campaigns have been launched, the fees paid are non-refundable. This includes:",
    list: [
      "SEO monthly retainers once work has begun for the month.",
      "Ad spend budgets transferred to platforms (Google, Meta).",
      "Completed web development milestones.",
      "Delivered UGC Video content.",
    ],
  },
  {
    title: "2. Eligible Refunds",
    content: "Refunds may only be considered in the following rare circumstances:",
    list: [
      "A duplicate payment was accidentally processed.",
      "You wish to cancel a service before any preliminary work, onboarding, or strategy development has commenced (typically within 24 hours of payment).",
    ],
  },
  {
    title: "3. Requesting a Refund",
    content: "To request a refund under the eligible conditions, please email our support team with your transaction details and reason for the request. We will review the request and respond within 3-5 business days. Approved refunds will be credited into your original payment methods within 5-7 days.",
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

export default function RefundPolicy() {
  return (
    <div className="w-full bg-[#fafafa] min-h-[80vh] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto space-y-4">
        
        {/* Title Header Card */}
        <div className="rounded-sm border border-gray-200 bg-white p-6 md:p-8 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center shadow-sm">
              <FaFileAlt size={15} className="text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl md:text-3xl font-extrabold text-gray-900">Refund Policy</h1>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-3">
          {sections.map((sec) => (
            <div key={sec.title} className="rounded-sm border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-3">{sec.title}</h2>
              {sec.content && <p className="text-[13px] text-gray-600 leading-relaxed mb-3">{sec.content}</p>}
              {sec.list && (
                <ul className="space-y-2">
                  {sec.list.map((item, i) => (
                    <li key={i} className="flex gap-2.5 text-[13px] text-gray-600">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {sec.contactList && (
                <ul className="space-y-2">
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
