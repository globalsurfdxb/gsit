// SEO for /queue-management-system, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by ../queue-management-system.ts.
import type { ElvPage } from "../../types";
import { CANONICAL_SITE, SITE } from "@/app/components/common/site";
import { ROBOTS } from "../shared";
import { businessRef } from "@/app/components/common/businessSchema";

export const IMG = "/assets/images/queue-management-system";
// Schema IDs and URLs on the live domain
const LIVE = `${CANONICAL_SITE}/queue-management-system`;
// Dedicated share image (1200×630 JPEG), also the schema image
const SHARE_IMAGE = `${SITE}${IMG}/queue-management-system-og.jpg`;
const TITLE = "Queue Management System Dubai | Ticket Kiosks | GS IT";
const DESCRIPTION =
  "Queue management systems in Dubai: ticket kiosks, virtual queuing, calling displays & wait-time reports for service centers. Book a site survey with GS IT.";
const OG_TITLE = "Smarter Customer Queues and Service Counter Management | GS IT";
const OG_DESCRIPTION =
  "Manage customer waiting times with ticket kiosks, virtual queuing, calling displays and real-time queue reporting from GS IT in Dubai.";
export const HERO_ALT = "Customers queuing at a reception counter below a ticket calling display";

export const seo: ElvPage["seo"] = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogTitle: OG_TITLE,
  ogDescription: OG_DESCRIPTION,
  ogUrl: LIVE,
  image: `${IMG}/queue-management-system-og.jpg`,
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
      { "@type": "ListItem", position: 3, name: "Queue Management Systems", item: LIVE },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${LIVE}#service`,
    name: "Queue Management Systems in Dubai",
    serviceType: "Queue Management System Design, Installation and Support",
    description:
      "GS IT designs, installs and supports queue management systems including ticket dispensing kiosks, virtual queuing, calling displays, appointment check-in, customer feedback and centralized queue reporting for businesses across the UAE.",
    url: LIVE,
    image: SHARE_IMAGE,
    provider: businessRef,
    mainEntityOfPage: { "@id": `${LIVE}#webpage` },
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    isRelatedTo: [
      { "@type": "Service", name: "Visitor Management Systems", url: `${CANONICAL_SITE}/visitor-management-system` },
      { "@type": "Service", name: "Access Control Systems", url: `${CANONICAL_SITE}/access-control-systems` },
      { "@type": "Service", name: "Biometric Attendance Solutions", url: `${CANONICAL_SITE}/biometric-attendance-solutions-dubai` },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Queue Management Solutions for UAE Service Centers",
      itemListElement: [
        "Ticket Dispensing Kiosks",
        "Emirates ID Ticket Issuance",
        "Virtual Queuing by QR & SMS",
        "Appointment Check-In",
        "Calling Displays & Counter Screens",
        "Service-Based Routing",
        "Customer Feedback Units",
        "Central Monitoring Dashboard",
        "Waiting-Area Signage",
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
