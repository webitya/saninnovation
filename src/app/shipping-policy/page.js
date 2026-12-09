import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata = {
  title: "Shipping & Delivery Policy | San Innovation",
  description: "Shipping and Delivery policy for our digital marketing services.",
};

const sections = [
  {
    title: "Overview",
    content:
      "San Innovation Eservice Pvt. Ltd. provides digital marketing and website development services. Therefore, this Shipping & Delivery Policy pertains to the delivery of digital assets, reports, and service activations rather than physical goods.",
  },
  {
    title: "1. Delivery of Digital Services",
    content:
      "All our services, including SEO audits, digital ad campaign setups, web development code, and UGC videos, are delivered digitally via email, cloud storage links (e.g., Google Drive), or directly uploaded to your web servers and advertising accounts.",
  },
  {
    title: "2. Delivery Timelines",
    content:
      "The timeline for the delivery of specific services will be clearly outlined in your custom proposal or statement of work.",
    list: [
      "Initial Audits: Typically delivered within 3-5 business days from onboarding.",
      "Campaign Launches: Typically executed within 7-14 business days, depending on asset approval.",
      "Monthly Reporting: Delivered within the first 5 business days of each new month.",
    ],
  },
  {
    title: "3. Physical Shipping",
    content:
      "We do not ship any physical products. No shipping fees will be applied to your invoice. If any physical documents or contracts need to be mailed, San Innovation will bear standard postage costs unless expedited courier is requested by the client.",
  },
  {
    title: "4. Contact Information",
    contactList: [
      "Company Name: San Innovation Eservice Pvt. Ltd.",
      "Email: support@saninnovation.in",
      "Phone: +91 9470352144",
      "Address: Ranchi, Jharkhand 834001, India",
    ],
  },
];

export default function ShippingPolicy() {
  return (
    <LegalPageLayout
      currentPath="/shipping-policy"
      title="Shipping & Delivery Policy"
      subtitle="Delivery channels and standard turnaround timelines for digital deliverables, audits, and reporting."
      sections={sections}
    />
  );
}
