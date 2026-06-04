export const metadata = {
  title: "Shipping & Delivery Policy | San Innovation",
  description: "Shipping and Delivery policy for our digital marketing services.",
};

export default function ShippingPolicy() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-20">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-12 text-center">
          <span className="text-gradient">Shipping & Delivery Policy</span>
        </h1>
        
        <div className="glass p-8 md:p-12 rounded-3xl border border-white/10 space-y-8 text-gray-300">
          <p>
            San Innovation Eservice Pvt. Ltd. provides digital marketing and website development services. Therefore, this Shipping & Delivery Policy pertains to the delivery of digital assets, reports, and service activations rather than physical goods.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Delivery of Digital Services</h2>
          <p>
            All our services, including SEO audits, digital ad campaign setups, web development code, and UGC videos, are delivered digitally via email, cloud storage links (e.g., Google Drive), or directly uploaded to your web servers and advertising accounts.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Delivery Timelines</h2>
          <p>
            The timeline for the delivery of specific services will be clearly outlined in your custom proposal or statement of work. 
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Initial Audits:</strong> Typically delivered within 3-5 business days from onboarding.</li>
            <li><strong>Campaign Launches:</strong> Typically executed within 7-14 business days, depending on asset approval.</li>
            <li><strong>Monthly Reporting:</strong> Delivered within the first 5 business days of each new month.</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Physical Shipping</h2>
          <p>
            We do not ship any physical products. No shipping fees will be applied to your invoice. If any physical documents or contracts need to be mailed, San Innovation will bear standard postage costs unless expedited courier is requested by the client.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Contact Information</h2>
          <ul className="list-disc pl-6 mt-4 space-y-2 text-gray-400">
            <li><strong>Company Name:</strong> San Innovation Eservice Pvt. Ltd.</li>
            <li><strong>Email:</strong> support@saninnovation.in</li>
            <li><strong>Phone:</strong> 9470352144</li>
            <li><strong>Address:</strong> Ranchi, Jharkhand 834001, India</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
