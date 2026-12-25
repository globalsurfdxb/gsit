import type { Metadata } from "next";
import Index from "@/app/components/SynchronizedDataStorage/Index";
import { faqData, seo } from "@/app/components/SynchronizedDataStorage/data";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: canonicalUrl(seo.url) },
  openGraph: { type: "website", siteName: "GS IT", url: seo.url, title: seo.ogTitle, description: seo.ogDescription, images: [seo.image] },
  twitter: { card: "summary_large_image" },
};

// Breadcrumb and an FAQPage built from the visible FAQ, so the two cannot drift
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.gs-it.ae/" },
        { "@type": "ListItem", position: 2, name: "IT Infrastructure", item: "https://www.gs-it.ae/network-solutions" },
        { "@type": "ListItem", position: 3, name: "Synchronized Data Storage", item: seo.url },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqData.faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter) }} />
      <Index />
    </>
  );
}
