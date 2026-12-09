import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata = {
  title: "Privacy Policy | San Innovation",
  description: "Privacy Policy for San Innovation Eservice Pvt. Ltd.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "We collect information you provide directly to us when you request a quote, fill out a contact form, or communicate with us. This may include your name, email address, phone number, and business details.",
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
    content:
      "We implement a variety of security measures to maintain the safety of your personal information. However, no electronic transmission over the internet or information storage technology can be guaranteed to be 100% secure.",
  },
  {
    title: "4. Contact Us",
    contactList: [
      "Email: info@saninnovation.in | support@saninnovation.in",
      "Phone: +91 9470352144",
      "Address: Ranchi, Jharkhand 834001, India",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      currentPath="/privacy-policy"
      title="Privacy Policy"
      subtitle="How San Innovation Eservice Pvt. Ltd. collects, protects, and uses your contact and business information."
      effectiveLabel="Effective Date"
      effectiveDate="January 1, 2024"
      intro='San Innovation Eservice Pvt. Ltd. ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by San Innovation Eservice Pvt. Ltd.'
      sections={sections}
    />
  );
}
