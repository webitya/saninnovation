import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyContact from "@/components/StickyContact";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "San Innovation: The Performance-Driven Digital Agency of India",
  description:
    "The leading Digital Marketing Agency in Ranchi and Jharkhand, specializing in performance-based SEO, PPC, and Website Development.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-black text-white overflow-x-hidden font-[family-name:var(--font-geist-sans)]">
        <Navbar />
        <main className="grow pt-16">{children}</main>
        <Footer />
        <StickyContact />
      </body>
    </html>
  );
}
