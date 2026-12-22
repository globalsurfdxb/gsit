import type { Metadata } from "next";
import { contactData } from "@/app/components/common/data";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { AvPartnerData } from "./types";

// Page metadata and structured data shared by the AV brand partner pages

export const avPartnerMetadata = (data: AvPartnerData): Metadata => {
  const url = `${SITE}/${data.slug}`;
  const image = {
    url: `${SITE}${data.seo.image}`,
    alt: data.seo.imageAlt,
    ...(data.seo.imageWidth && data.seo.imageHeight && { width: data.seo.imageWidth, height: data.seo.imageHeight }),
    ...(data.seo.imageType && { type: data.seo.imageType }),
  };
  return {
    title: data.seo.title,
    description: data.seo.description,
    alternates: { canonical: canonicalUrl(url) },
    robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url,
      title: data.seo.title,
      description: data.seo.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: data.seo.title, description: data.seo.description, images: [image.url] },
  };
};

// Organization, WebPage, FAQPage and BreadcrumbList (Home / <Brand> Partner Dubai)
export const avPartnerJsonLd = (data: AvPartnerData, brand: string, crumb: string) => {
  const url = `${SITE}/${data.slug}`;
  const orgId = `${SITE}/#organization`;
  return [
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
      "@id": `${url}#webpage`,
      url,
      name: data.seo.title,
      description: data.seo.description,
      inLanguage: "en-AE",
      about: { "@type": "Brand", name: brand },
      publisher: { "@id": orgId },
      primaryImageOfPage: `${SITE}${data.seo.image}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: data.faqHeaderData.faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: crumb, item: url },
      ],
    },
  ];
};
