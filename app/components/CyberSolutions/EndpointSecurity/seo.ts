import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// SEO for /endpoint-security: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/endpoint-security/page.tsx joins the two.
// Share image, WebPage primaryImageOfPage and Service image come from the banner (bannerShareImage),
// and the FAQPage questions from the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/endpoint-security`;
const TITLE = "Endpoint Security Solutions Dubai | EPP & EDR | GS IT";
const DESCRIPTION =
  "Protect laptops, desktops and servers with GS IT’s endpoint security services in Dubai, including EPP, EDR, patch management and device control.";
const OG_TITLE = "Protect Your Business Devices with EPP & EDR | GS IT";
const OG_DESCRIPTION =
  "Prevent, detect and respond to endpoint threats with centrally managed protection for business devices, configured by GS IT engineers in Dubai.";
const OFFERS = [
  "Endpoint Protection Platform (EPP)",
  "Endpoint Detection & Response (EDR)",
  "Vulnerability & Patch Management",
  "Device Control & USB Policies",
  "Endpoint Data Loss Prevention (DLP)",
  "Endpoint Privilege Management",
];

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: page.tsx takes it from the banner (bannerShareImage: real size, type and the banner alt)
    image: "/assets/images/cybersecurity/endpoint-security/endpoint-banner.webp",
    imageWidth: 1672,
    imageHeight: 941,
    imageAlt: "Laptop protected by endpoint security with connected desktop, tablet, phone and server icons",
    twitterSite: "@gsituae",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  // Schema from the SEO handoff. The ProfessionalService block is printed site-wide by the shared layout
  // (common/BusinessJsonLd.tsx); these point at it with businessRef.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${CANONICAL_SITE}/#website`,
        url: `${CANONICAL_SITE}/`,
        name: "GS IT",
        publisher: businessRef,
      },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cybersecurity", item: `${CANONICAL_SITE}/cyber-security-solutions-dubai` },
        { "@type": "ListItem", position: 3, name: "Endpoint Security", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Endpoint Security Solutions in Dubai",
      serviceType: "Endpoint Protection and Endpoint Detection and Response Services",
      url: URL,
      description:
        "Endpoint protection platform (EPP), endpoint detection and response (EDR), vulnerability and patch management, device control, endpoint DLP and endpoint privilege management for laptops, desktops, servers and POS systems.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", name: "Businesses in Dubai and the UAE" },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Endpoint Security Solutions in Dubai",
        itemListElement: OFFERS.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
      isRelatedTo: [
        { "@type": "Service", name: "Email Security Solutions in Dubai", url: `${CANONICAL_SITE}/email-security` },
        { "@type": "Service", name: "Mobile Device Management Services in Dubai", url: `${CANONICAL_SITE}/device-management-solutions` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      isPartOf: { "@id": `${URL}#webpage` },
    },
  ],
};
