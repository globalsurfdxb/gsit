import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { SecurityPartnerData } from "./types";

// Page metadata and structured data shared by the security partner pages

export const securityMetadata = (data: SecurityPartnerData): Metadata => {
  const url = `${SITE}/${data.slug}`;
  const image = { url: `${SITE}${data.seo.image}`, alt: data.seo.imageAlt };
  return {
    title: data.seo.title,
    description: data.seo.description,
    alternates: { canonical: canonicalUrl(url) },
    robots: siteRobots({ index: true, follow: true }),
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

// FAQPage and BreadcrumbList
export const securityJsonLd = (data: SecurityPartnerData) => {
  const url = `${SITE}/${data.slug}`;
  const crumbs = data.bannerData.crumbs ?? [];
  return [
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
        ...crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 2,
          name: c.label,
          item: c.href ? `${SITE}${c.href}` : url,
        })),
      ],
    },
  ];
};
