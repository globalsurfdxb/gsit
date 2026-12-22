import type { Metadata } from "next";
import { contactData } from "@/app/components/common/data";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Metadata and Organization / WebPage / FAQPage / BreadcrumbList structured data for a brand partner page
export interface BrandPartnerSeo {
  url: string; // path, e.g. "/shure-partner-dubai"
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  brand: string;
  breadcrumb: string;
}

const ogImageOf = (seo: BrandPartnerSeo) => ({ url: `${SITE}${seo.image}`, width: 2000, height: 1000, alt: seo.imageAlt });

export function brandPartnerMetadata(seo: BrandPartnerSeo): Metadata {
  const URL = `${SITE}${seo.url}`;
  const ogImage = ogImageOf(seo);
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(URL) },
    robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
    openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: URL, title: seo.title, description: seo.description, images: [ogImage] },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [ogImage.url] },
  };
}

export function brandPartnerJsonLd(seo: BrandPartnerSeo, faqData: { question: string; answer: string }[]) {
  const URL = `${SITE}${seo.url}`;
  const orgId = `${SITE}/#organization`;
  const json = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": orgId,
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      url: SITE,
      telephone: contactData.phone,
      email: contactData.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "SIT Tower, Dubai Silicon Oasis",
        postOfficeBoxNumber: "13653",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: seo.title,
      description: seo.description,
      inLanguage: "en-AE",
      about: { "@type": "Brand", name: seo.brand },
      publisher: { "@id": orgId },
      primaryImageOfPage: ogImageOf(seo).url,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqData.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: seo.breadcrumb, item: URL },
      ],
    },
  ];
  return JSON.stringify(json, schemaFilter).replace(/</g, "\\u003c");
}
