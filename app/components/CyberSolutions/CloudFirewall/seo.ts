import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { ROBOTS, SITE_NAME } from "../shared/network-security-shared";

// SEO for /cloud-firewall: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/cloud-firewall/page.tsx joins the two.
// Share image and the WebPage primaryImageOfPage come from the banner (bannerShareImage: the mobile banner),
// the Service image points at it by @id, and the FAQPage questions follow the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/cloud-firewall`;
const TITLE = "Cloud Firewall Dubai | Deployment & Management | GS IT";
const DESCRIPTION =
  "Cloud firewall solutions in Dubai for public, private, hybrid and multi-cloud networks. GS IT assesses, deploys and manages cloud firewall protection.";
const OG_TITLE = "Cloud Firewall Solutions in Dubai for Public, Private & Hybrid Cloud | GS IT";
const OG_DESCRIPTION =
  "Protect cloud networks, servers and workloads with a cloud firewall. GS IT assesses, deploys and manages cloud firewall protection for UAE businesses.";
const OFFERS = [
  "Assessment & Rule Review",
  "Architecture & Sizing",
  "Deployment & Configuration",
  "Migration & Testing",
  "Logging & Integration",
  "Ongoing Management",
];

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: page.tsx takes it from the banner (bannerShareImage: mobile banner, real size and type, banner alt)
    image: "/assets/images/cyber-security/cloud-firewall-banner-mobile.jpeg",
    imageWidth: 2000,
    imageHeight: 1333,
    imageType: "image/jpeg",
    imageAlt: "Open hand presenting a white cloud and padlock icon over a faint global network grid",
    twitterSite: "@gsituae",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  // Schema from the SEO handoff. The ProfessionalService block is printed site-wide by the shared layout
  // (common/BusinessJsonLd.tsx); these point at it with businessRef.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      inLanguage: "en",
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      // primaryImageOfPage: added by page.tsx from the banner
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Cloud Firewall Solutions and Deployment in Dubai",
      serviceType: "Cloud firewall design, deployment and management",
      description:
        "Assessment, design, deployment and management of virtual and cloud-native firewalls for public, private, hybrid and multi-cloud networks of businesses in Dubai and the UAE.",
      url: URL,
      image: { "@id": `${URL}#primaryimage` },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", name: "SMEs and enterprises using public, private or hybrid cloud in the UAE" },
      isRelatedTo: [
        { "@type": "Service", name: "Next-generation firewall", url: `${CANONICAL_SITE}/next-generation-firewall` },
        { "@type": "Service", name: "Web application firewall", url: `${CANONICAL_SITE}/web-application-firewall-dubai` },
        { "@type": "Service", name: "Azure cloud solutions", url: `${CANONICAL_SITE}/azure-cloud-solutions` },
        { "@type": "Service", name: "Cloud migration", url: `${CANONICAL_SITE}/cloud-migration` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Cloud firewall services",
        itemListElement: OFFERS.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cybersecurity", item: `${CANONICAL_SITE}/cyber-security-solutions-dubai` },
        { "@type": "ListItem", position: 3, name: "Cloud Firewall", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      isPartOf: { "@id": `${URL}#webpage` },
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
