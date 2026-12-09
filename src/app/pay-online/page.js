import { Suspense } from "react";
import PayOnlineClient from "./PayOnlineClient";

export const metadata = {
  title: "Secure Online Payment Gateway - San Innovation",
  description:
    "Make safe, secure online payments for SEO Package, SEO + Website, Google Ads, UGC Video, and Website Development services with 18% GST billing via Razorpay.",
};

export default function PayOnlinePage() {
  return (
    <div className="min-h-[80vh] bg-grid-slate text-[#0F172A] py-7 sm:py-10">
      <Suspense
        fallback={
          <div className="max-w-6xl mx-auto px-4 py-10 text-center text-sm text-[#64748B]">
            Loading secure payment checkout...
          </div>
        }
      >
        <PayOnlineClient />
      </Suspense>
    </div>
  );
}
