import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyContact from "@/components/StickyContact";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "San Innovation: The Performance-Driven Digital Agency of India",
  description: "The leading Digital Marketing Agency in Ranchi and Jharkhand, specializing in performance-based SEO, PPC, and Website Development.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#04050d] text-white relative overflow-x-hidden">
        <div
          className="fixed inset-0 -z-10"
          style={{
            background:
              "radial-gradient(circle at top right, rgba(59,130,246,0.15), transparent 28%), radial-gradient(circle at bottom left, rgba(168,85,247,0.1), transparent 22%)",
          }}
        />
        <Navbar />
        <main className="grow pt-24">
          {children}
        </main>
        <Footer />
        <StickyContact />
      </body>
    </html>
  );
}
