// SEO for /visitor-management-system, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by ../visitor-management-system.ts.
import type { ElvPage } from "../../types";
import { CANONICAL_SITE, SITE } from "@/app/components/common/site";
import { ROBOTS } from "../shared";
import { businessRef } from "@/app/components/common/businessSchema";

export const IMG = "/assets/images/visitor-management-system";
// Schema IDs and URLs on the live domain
const LIVE = `${CANONICAL_SITE}/visitor-management-system`;
// Dedicated share image (1200×630 JPEG), also the schema image
const SHARE_IMAGE = `${SITE}${IMG}/visitor-management-system-og.jpg`;
const TITLE = "Visitor Management System Dubai | Check-In Kiosks | GS IT";
const DESCRIPTION =
  "Visitor management systems in Dubai with Emirates ID reading, QR pre-registration, visitor badges & access control links. Book a site survey with GS IT.";
const OG_TITLE = "Smarter Visitor Check-In and Reception Management | GS IT";
const OG_DESCRIPTION =
  "Simplify visitor registration, Emirates ID verification, digital badges and secure building access with GS IT's visitor management solutions in Dubai.";
export const HERO_ALT = "Business visitors walking through a bright office building lobby";

export const seo: ElvPage["seo"] = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogTitle: OG_TITLE,
  ogDescription: OG_DESCRIPTION,
  ogUrl: LIVE,
  image: `${IMG}/visitor-management-system-og.jpg`,
  imageWidth: 1200,
  imageHeight: 630,
  imageType: "image/jpeg",
  imageAlt: HERO_ALT,
  twitterTitle: OG_TITLE,
  twitterDescription: OG_DESCRIPTION,
};

export const jsonLd: ElvPage["jsonLd"] = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${CANONICAL_SITE}/#website`,
    url: `${CANONICAL_SITE}/`,
    name: "GS IT",
    publisher: businessRef,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${LIVE}#webpage`,
    url: LIVE,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "en",
    isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
    publisher: businessRef,
    mainEntity: { "@id": `${LIVE}#service` },
    breadcrumb: { "@id": `${LIVE}#breadcrumb` },
    primaryImageOfPage: { "@type": "ImageObject", url: SHARE_IMAGE, width: 1200, height: 630, caption: HERO_ALT },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${LIVE}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
      { "@type": "ListItem", position: 2, name: "ELV Solutions", item: `${CANONICAL_SITE}/elv-company-in-dubai` },
      { "@type": "ListItem", position: 3, name: "Visitor Management Systems", item: LIVE },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${LIVE}#service`,
    name: "Visitor Management Systems in Dubai",
    serviceType: "Visitor Management System Design, Installation and Support",
    description:
      "GS IT designs, installs and supports visitor management systems with self-service check-in kiosks, Emirates ID reading, visitor registration, temporary credentials and access control integration across the UAE.",
    url: LIVE,
    image: SHARE_IMAGE,
    provider: businessRef,
    mainEntityOfPage: { "@id": `${LIVE}#webpage` },
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    isRelatedTo: [
      { "@type": "Service", name: "Access Control Systems", url: `${CANONICAL_SITE}/access-control-systems` },
      { "@type": "Service", name: "Queue Management Systems", url: `${CANONICAL_SITE}/queue-management-system` },
      { "@type": "Service", name: "Intercom Systems", url: `${CANONICAL_SITE}/intercom-systems` },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Visitor Management Solutions for UAE Offices & Sites",
      itemListElement: [
        "Self-Service Check-In Kiosks",
        "Emirates ID & Passport Scanning",
        "Visitor Pre-Registration",
        "Host Notifications",
        "Badges & Temporary Credentials",
        "Contractor & Vendor Management",
        "Delivery & Courier Handling",
        "Multi-Site Visitor Dashboard",
        "Watchlist Checks",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${LIVE}#faq`,
    isPartOf: { "@id": `${LIVE}#webpage` },
    // mainEntity: built from the visible FAQ (elvJsonLd), all 10 questions
  },
];
