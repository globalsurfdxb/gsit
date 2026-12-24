import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// SEO for /cctv-amc-services-dubai: meta, OG/Twitter and schema. The page content stays in ./data.ts.
// Share image, WebPage primaryImageOfPage and Service image come from the banner (bannerShareImage in the page),
// and the FAQPage questions from the visible FAQ (withVisibleFaq in the page).
const URL = `${CANONICAL_SITE}/cctv-amc-services-dubai`;

export const seo = {
  url: "/cctv-amc-services-dubai",
  title: "CCTV AMC Dubai | CCTV Annual Maintenance Contract | GS IT",
  description:
    "CCTV AMC in Dubai from GS IT: preventive maintenance visits, repairs, DVR/NVR and recording checks, with comprehensive or non-comprehensive contracts.",
  ogTitle: "CCTV AMC in Dubai: Maintenance Contracts and Repairs | GS IT",
  ogDescription:
    "Annual CCTV maintenance contracts in Dubai with scheduled preventive visits, repairs and a written report after every visit. Choose comprehensive or non-comprehensive cover.",
};

// Schema from the SEO handoff. The ProfessionalService block is printed site-wide by the shared layout
// (common/BusinessJsonLd.tsx); these point at it with businessRef.
export const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: seo.title,
    description: seo.description,
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: "GS IT", url: `${CANONICAL_SITE}/` },
    publisher: businessRef,
    about: { "@id": `${URL}#service` },
    breadcrumb: { "@id": `${URL}#breadcrumb` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
      { "@type": "ListItem", position: 2, name: "CCTV Solutions", item: `${CANONICAL_SITE}/cctv-solutions` },
      { "@type": "ListItem", position: 3, name: "CCTV AMC and Maintenance", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${URL}#service`,
    name: "CCTV AMC Services in Dubai",
    serviceType: "CCTV annual maintenance contract",
    description:
      "GS IT provides CCTV annual maintenance contracts in Dubai: scheduled preventive visits, fault repairs, recording and storage checks, DVR/NVR firmware and settings updates, 24/7 remote assistance and a written service report after every visit, under a comprehensive or non-comprehensive plan.",
    url: URL,
    mainEntityOfPage: { "@id": `${URL}#webpage` },
    provider: businessRef,
    areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "CCTV AMC plans",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Comprehensive CCTV AMC",
            description: "Preventive visits, fault visits and replacement parts within the agreed scope for one fixed annual cost.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Non-Comprehensive CCTV AMC",
            description: "Preventive visits at a lower annual cost, with replacement parts quoted separately for approval.",
          },
        },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    mainEntityOfPage: { "@id": `${URL}#webpage` },
  },
];
