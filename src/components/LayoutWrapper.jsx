"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyContact from "@/components/StickyContact";

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  // Exclude navbar/footer on any path starting with /admin (e.g. /admin, /admin-login)
  const isAdminRoute = pathname?.startsWith("/admin") || pathname?.startsWith("/admin-login");

  if (isAdminRoute) {
    return <main className="w-full min-h-screen">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="grow pt-16">{children}</main>
      <Footer />
      <StickyContact />
    </>
  );
}
