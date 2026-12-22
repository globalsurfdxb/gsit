import type { Metadata } from "next";
import { contactData } from "@/app/components/common/data";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { EnvPageData } from "./types";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Metadata and JSON-LD (ProfessionalService, WebPage, BreadcrumbList, Service with OfferCatalog, FAQPage) for a CCTV environment page

export function envMetadata(data: EnvPageData): Metadata {
  const { seo } = data;
  const url = `${SITE}${data.slug}`;
  const image = { url: `${SITE}${seo.image}`, width: seo.imageWidth, height: seo.imageHeight, alt: seo.imageAlt };
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(url) },
    robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
    openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url, title: seo.title, description: seo.description, images: [image] },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [image.url] },
  };
}

export function envJsonLd(data: EnvPageData) {
  const { seo, service } = data;
  const url = `${SITE}${data.slug}`;
  const orgId = `${SITE}/#organization`;
  const image = `${SITE}${seo.image}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": orgId,
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      url: `${SITE}/`,
      telephone: contactData.phone,
      email: contactData.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        postalCode: "13653",
        addressCountry: "AE",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: seo.title,
      description: seo.description,
      inLanguage: "en",
      publisher: { "@id": orgId },
      primaryImageOfPage: { "@type": "ImageObject", url: image, width: seo.imageWidth, height: seo.imageHeight },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: { "@id": `${url}#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "CCTV Solutions", item: `${SITE}/cctv-solutions` },
        { "@type": "ListItem", position: 3, name: seo.crumb, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.name,
      serviceType: service.serviceType,
      description: service.description,
      url,
      image,
      provider: { "@id": orgId },
      areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      ...(service.audience ? { audience: { "@type": service.audience.type, name: service.audience.name, audienceType: service.audience.audienceType } } : {}),
      isRelatedTo: service.related.map((r) => ({ "@type": "Service", name: r.name, url: `${SITE}${r.url}` })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${seo.crumb} services`,
        itemListElement: service.offers.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: data.faq.faqData.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];
}

export const ldScript = (data: EnvPageData) => JSON.stringify(envJsonLd(data), schemaFilter).replace(/</g, "\\u003c");
