import type { Metadata } from "next";
import Index from "@/app/components/ProfessionalAudioPaSystems/Index";
import { faqData, seo } from "@/app/components/ProfessionalAudioPaSystems/data";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: canonicalUrl(seo.url) },
  openGraph: { type: "website", siteName: "GS IT", url: seo.url, title: seo.title, description: seo.description, images: [seo.image] },
  twitter: { card: "summary_large_image" },
};

// Service, plus an FAQPage built from the visible FAQ so the two cannot drift
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Professional Audio & PA Systems in Dubai",
    alternateName: [
      "PA Systems Dubai",
      "Public Address System Dubai",
      "Background Music Systems Dubai",
      "Sound System Installation Dubai",
      "Professional Audio Solutions UAE",
    ],
    serviceType: "Professional audio and public address system design and installation",
    url: seo.url,
    areaServed: { "@type": "Country", name: "United Arab Emirates" },
    provider: { "@type": "Organization", name: "GS IT", url: "https://www.gs-it.ae" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.faqData.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Index />
    </>
  );
}
