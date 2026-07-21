export const metadata = {
  title: "Privacy Policy | San Innovation",
  description: "Privacy Policy for San Innovation Eservice Pvt. Ltd.",
};

import { FaShieldAlt } from "react-icons/fa";

const sections = [
  {
    title: "1. Information We Collect",
    content: "We collect information you provide directly to us when you request a quote, fill out a contact form, or communicate with us. This may include your name, email address, phone number, and business details.",
  },
  {
    title: "2. How We Use Your Information",
    list: [
      "To provide, maintain, and improve our digital marketing services.",
      "To process transactions and send related information, including confirmations and invoices.",
      "To respond to your comments, questions, and requests for customer service.",
      "To communicate with you about products, services, offers, and promotions.",
    ],
  },
  {
    title: "3. Data Security",
    content: "We implement a variety of security measures to maintain the safety of your personal information. However, no electronic transmission over the internet or information storage technology can be guaranteed to be 100% secure.",
  },
  {
    title: "4. Contact Us",
    contactList: [
      "Email: info@saninnovation.in | support@saninnovation.in",
      "Phone: 9470352144",
      "Address: Ranchi, Jharkhand 834001, India",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="w-full bg-[#fafafa] min-h-[80vh] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto space-y-4">
        
        {/* Title Header Card */}
        <div className="rounded-sm border border-gray-200 bg-white p-6 md:p-8 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center shadow-sm">
              <FaShieldAlt size={16} className="text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl md:text-3xl font-extrabold text-gray-900">Privacy Policy</h1>
            </div>
          </div>
          <p className="text-[12px] text-gray-500">
            <strong className="text-gray-700">Effective Date:</strong> January 1, 2024
          </p>
          <p className="mt-3 text-[13px] text-gray-600 leading-relaxed">
            San Innovation Eservice Pvt. Ltd. ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by San Innovation Eservice Pvt. Ltd.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-3">
          {sections.map((sec) => (
            <div key={sec.title} className="rounded-sm border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-[15px] font-bold text-gray-900 mb-3">{sec.title}</h2>
              {sec.content && <p className="text-[13px] text-gray-600 leading-relaxed">{sec.content}</p>}
              {sec.list && (
                <ul className="space-y-2 mt-3">
                  {sec.list.map((item, i) => (
                    <li key={i} className="flex gap-2.5 text-[13px] text-gray-600">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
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
