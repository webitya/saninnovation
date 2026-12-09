import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata = {
  title: "Refund Policy | San Innovation",
  description: "Refund Policy for San Innovation Eservice Pvt. Ltd.",
};

const sections = [
  {
    title: "Overview",
    content:
      "At San Innovation Eservice Pvt. Ltd., we strive to provide the highest quality digital marketing and web development services. Due to the nature of digital services and the resources immediately allocated upon commencement of a project, our refund policy is strictly structured.",
  },
  {
    title: "1. Non-Refundable Services",
    content:
      "Once a project has commenced, strategy has been delivered, or ad campaigns have been launched, the fees paid are non-refundable. This includes:",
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
    content:
      "To request a refund under the eligible conditions, please email our support team with your transaction details and reason for the request. We will review the request and respond within 3-5 business days. Approved refunds will be credited into your original payment methods within 5-7 days.",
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

export default function RefundPolicy() {
  return (
    <LegalPageLayout
      currentPath="/refund-policy"
      title="Refund Policy"
      subtitle="Clear guidelines on service eligibility, duplicate payments, and refund timelines."
      sections={sections}
    />
  );
}
