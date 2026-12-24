// SEO for /access-control-systems, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by ../access-control-systems.ts.
import type { ElvPage } from "../../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { ROBOTS } from "../shared";
import { businessRef } from "@/app/components/common/businessSchema";

export const IMG = "/assets/images/access-control-systems";
// Schema IDs and URLs on the live domain
const LIVE = `${CANONICAL_SITE}/access-control-systems`;
const TITLE = "Access Control Systems Dubai | Secure Your Premises | GS IT";
const DESCRIPTION =
  "Access control systems in Dubai for doors, gates & lifts. GS IT surveys, designs & installs card, biometric & ANPR entry. Book a site survey.";
const OG_TITLE = "Advanced Access Control Solutions in Dubai";
const OG_DESCRIPTION = "Ensure authorized entry and enhanced security with access control systems tailored to meet your unique requirements.";
export const HERO_ALT = "Access card tapped on a turnstile reader that lights up green";

export const seo: ElvPage["seo"] = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogTitle: OG_TITLE,
  ogDescription: OG_DESCRIPTION,
  ogUrl: LIVE,
  // Share image: replaced in page.tsx by the mobile banner (bannerShareImage); kept as the fallback
  image: `${IMG}/access-control-systems-og.jpg`,
  imageWidth: 920,
  imageHeight: 765,
  imageAlt: HERO_ALT,
  twitterTitle: OG_TITLE,
  twitterDescription: OG_DESCRIPTION,
};

// Schema from the SEO handoff. ProfessionalService is printed site-wide by the shared layout (BusinessJsonLd),
// so it is referenced with businessRef and not repeated. page.tsx sets the WebPage and Service image from the
// mobile banner, and the FAQPage questions follow the visible FAQ.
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
    publisher: businessRef,
    mainEntity: { "@id": `${LIVE}#service` },
    breadcrumb: { "@id": `${LIVE}#breadcrumb` },
    inLanguage: "en",
    isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${LIVE}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
      { "@type": "ListItem", position: 2, name: "ELV Solutions", item: `${CANONICAL_SITE}/elv-company-in-dubai` },
      { "@type": "ListItem", position: 3, name: "Access Control Systems", item: LIVE },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${LIVE}#service`,
    name: "Access Control Solutions in Dubai",
    serviceType: "Access Control System Design, Installation and Maintenance",
    description: "GS IT designs, installs and maintains access control systems for doors, gates and lifts across businesses in the UAE.",
    url: LIVE,
    provider: businessRef,
    mainEntityOfPage: { "@id": `${LIVE}#webpage` },
    areaServed: { "@type": "Country", name: "United Arab Emirates" },
    isRelatedTo: [
      { "@type": "Service", name: "Visitor Management Systems", url: `${CANONICAL_SITE}/visitor-management-system` },
      { "@type": "Service", name: "Queue Management Systems", url: `${CANONICAL_SITE}/queue-management-system` },
      { "@type": "Service", name: "Intercom Systems", url: `${CANONICAL_SITE}/intercom-systems` },
      { "@type": "Service", name: "Biometric Attendance Solutions", url: `${CANONICAL_SITE}/biometric-attendance-solutions-dubai` },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Automated Access, Mobility & Perimeter Control",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Building Access Control Solutions",
          itemListElement: [
            "Door Access Control Systems",
            "Biometric Access Control",
            "Flap Barriers & Turnstiles",
            "Elevator & Floor-Level Control",
            "Visitor Management Systems",
            "Centralized Access Management",
          ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
        },
        {
          "@type": "OfferCatalog",
          name: "Vehicle Access & Parking Management",
          itemListElement: [
            "Automated Parking & Occupancy Guidance",
            "Visitor & Ticketed Parking Systems",
            "Gate Access Control & Perimeter Security",
          ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
        },
      ],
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
