import Script from "next/script";
import { getSiteContentFromMongo } from "@/lib/catalog";
import FaqClient from "@/components/FaqClient";

export const metadata = {
  title: "Frequently Asked Questions | San Innovation",
  description:
    "Clear answers on San Innovation's SEO, Google Ads, UGC video packages, 18% GST billing, and Razorpay checkout.",
};

export const dynamic = "force-dynamic";

export default async function FaqPage() {
  const { faqs } = await getSiteContentFromMongo({ includeInactive: false });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <Script id="faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema)}
      </Script>
      <FaqClient faqs={faqs} />
    </>
  );
}
