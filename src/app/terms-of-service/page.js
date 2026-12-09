import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata = {
  title: "Terms of Service | San Innovation",
  description: "Terms of Service and conditions for using San Innovation services.",
};

const sections = [
  {
    title: "Introduction",
    content:
      "Welcome to San Innovation Eservice Pvt. Ltd. By accessing our website and using our digital marketing services, you agree to be bound by these Terms of Service.",
  },
  {
    title: "1. Services Provided",
    content:
      "San Innovation Eservice Pvt. Ltd. provides digital marketing services including but not limited to SEO, Google Ads, Meta Ads, and UGC Video production. The scope of services will be explicitly detailed in a separate agreement or proposal provided to the client.",
  },
  {
    title: "2. Client Responsibilities",
    content:
      "Clients are expected to provide timely access to necessary assets, websites, and accounts required to perform the agreed-upon services. Delays in providing access may result in project timeline extensions.",
  },
  {
    title: "3. Payment Terms",
    content:
      "Payments are due as outlined in the invoice or agreement. We utilize third-party payment gateways for processing transactions securely. All fees are non-refundable unless explicitly stated in our Refund Policy.",
  },
  {
    title: "4. Governing Law",
    content:
      "These Terms shall be governed and construed in accordance with the laws of India, specifically within the jurisdiction of Ranchi, Jharkhand.",
  },
  {
    title: "5. Contact Information",
    contactList: [
      "Company Name: San Innovation Eservice Pvt. Ltd.",
      "Email: support@saninnovation.in",
      "Phone: +91 9470352144",
      "Address: Ranchi, Jharkhand 834001, India",
    ],
  },
];

export default function TermsOfService() {
  return (
    <LegalPageLayout
      currentPath="/terms-of-service"
      title="Terms of Service"
      subtitle="Terms governing access to our website and engagement of our digital marketing and engineering services."
      effectiveLabel="Last Updated"
      effectiveDate="January 1, 2024"
      sections={sections}
    />
  );
}
