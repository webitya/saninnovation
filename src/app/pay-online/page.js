import PayOnlineClient from "./PayOnlineClient";

export const metadata = {
  title: "Secure Online Payment Gateway - San Innovation",
  description:
    "Make safe, secure online payments for SEO, PPC, Google Ads, UGC video creation, and custom website development services with San Innovation. SSL-encrypted and PCI-DSS compliant.",
};

export default function PayOnlinePage() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-[#fafafa] text-gray-900 relative overflow-hidden py-8">
      <div className="w-full relative z-10">
        <PayOnlineClient />
      </div>
    </div>
  );
}
