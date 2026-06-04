export const metadata = {
  title: "Privacy Policy | San Innovation",
  description: "Privacy Policy for San Innovation Eservice Pvt. Ltd.",
};

export default function PrivacyPolicy() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-12 text-center">
          <span className="text-gradient">Privacy Policy</span>
        </h1>
        
        <div className="glass p-8 md:p-12 rounded-3xl border border-white/10 space-y-8 text-gray-300">
          <p><strong>Effective Date:</strong> January 1, 2024</p>
          <p>
            San Innovation Eservice Pvt. Ltd. ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by San Innovation Eservice Pvt. Ltd.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us when you request a quote, fill out a contact form, or communicate with us. This may include your name, email address, phone number, and business details.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To provide, maintain, and improve our digital marketing services.</li>
            <li>To process transactions and send related information, including confirmations and invoices.</li>
            <li>To respond to your comments, questions, and requests for customer service.</li>
            <li>To communicate with you about products, services, offers, and promotions.</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Data Security</h2>
          <p>
            We implement a variety of security measures to maintain the safety of your personal information. However, no electronic transmission over the internet or information storage technology can be guaranteed to be 100% secure.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <ul className="list-disc pl-6 mt-4 space-y-2 text-gray-400">
            <li>Email: info@saninnovation.in | support@saninnovation.in</li>
            <li>Phone: 9470352144</li>
            <li>Address: Ranchi, Jharkhand 834001, India</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
