import { Geist } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";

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
      <body className="min-h-full flex flex-col bg-[#fafafa] text-gray-900 overflow-x-hidden font-[family-name:var(--font-geist-sans)]">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
