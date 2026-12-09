import { PayOnlineSkeleton } from "@/components/PageSkeletons";

export default function PayOnlineLoading() {
  return (
    <div className="min-h-[80vh] bg-grid-slate text-[#0F172A] py-7 sm:py-10">
      <PayOnlineSkeleton />
    </div>
  );
}
