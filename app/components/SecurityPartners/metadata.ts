import type { Metadata } from "next";
import { contactData } from "@/app/components/common/data";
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

// Organization, FAQPage and BreadcrumbList (plus Service when given, e.g. Safetica DLP)
export const securityJsonLd = (data: SecurityPartnerData, service?: { name: string; serviceType: string }) => {
  const url = `${SITE}/${data.slug}`;
  const orgId = `${SITE}/#organization`;
  const crumbs = data.bannerData.crumbs ?? [];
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
    ...(service
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            serviceType: service.serviceType,
            provider: { "@id": orgId },
            areaServed: { "@type": "Country", name: "United Arab Emirates" },
            url,
          },
        ]
      : []),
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
