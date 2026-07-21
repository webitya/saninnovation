export const metadata = {
  title: "Shipping & Delivery Policy | San Innovation",
  description: "Shipping and Delivery policy for our digital marketing services.",
};

import { FaTruck } from "react-icons/fa";

const sections = [
  {
    title: "Overview",
    content: "San Innovation Eservice Pvt. Ltd. provides digital marketing and website development services. Therefore, this Shipping & Delivery Policy pertains to the delivery of digital assets, reports, and service activations rather than physical goods.",
  },
  {
    title: "1. Delivery of Digital Services",
    content: "All our services, including SEO audits, digital ad campaign setups, web development code, and UGC videos, are delivered digitally via email, cloud storage links (e.g., Google Drive), or directly uploaded to your web servers and advertising accounts.",
  },
  {
    title: "2. Delivery Timelines",
    content: "The timeline for the delivery of specific services will be clearly outlined in your custom proposal or statement of work.",
    list: [
      "Initial Audits: Typically delivered within 3-5 business days from onboarding.",
      "Campaign Launches: Typically executed within 7-14 business days, depending on asset approval.",
      "Monthly Reporting: Delivered within the first 5 business days of each new month.",
    ],
  },
  {
    title: "3. Physical Shipping",
    content: "We do not ship any physical products. No shipping fees will be applied to your invoice. If any physical documents or contracts need to be mailed, San Innovation will bear standard postage costs unless expedited courier is requested by the client.",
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

export default function ShippingPolicy() {
  return (
    <div className="w-full bg-[#fafafa] min-h-[80vh] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto space-y-4">
        
        {/* Title Header Card */}
        <div className="rounded-sm border border-gray-200 bg-white p-6 md:p-8 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center shadow-sm">
              <FaTruck size={15} className="text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl md:text-3xl font-extrabold text-gray-900">Shipping & Delivery Policy</h1>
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
