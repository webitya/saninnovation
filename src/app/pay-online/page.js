import { Suspense } from "react";
import { getCatalogFromMongo } from "@/lib/catalog";
import PayOnlineClient from "./PayOnlineClient";
import { PayOnlineSkeleton } from "@/components/PageSkeletons";

export const metadata = {
  title: "Secure Online Payment Gateway - San Innovation",
  description:
    "Make safe, secure online payments for SEO Package, SEO + Website, Google Ads, UGC Video, and Website Development services with 18% GST billing via Razorpay.",
};

export const dynamic = "force-dynamic";

export default async function PayOnlinePage() {
  const { pricingPlans } = await getCatalogFromMongo({ includeInactive: false });
  const presets = pricingPlans.slice(0, 6).map((p) => ({
    label: p.purposeParam || p.name,
    base: p.basePrice,
    total: p.totalPrice,
  }));

  return (
    <div className="min-h-[80vh] bg-grid-slate text-[#0F172A] py-7 sm:py-10">
      <Suspense fallback={<PayOnlineSkeleton />}>
        <PayOnlineClient presets={presets} />
      </Suspense>
    </div>
  );
}
