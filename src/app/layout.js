import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: "San Innovation: The Performance-Driven Digital Agency of India",
  description:
    "The leading Digital Marketing Agency in Ranchi and Jharkhand, specializing in performance-based SEO, PPC, UGC Video, and Website Development.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-[#0F172A] overflow-x-hidden font-sans"
      >
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
