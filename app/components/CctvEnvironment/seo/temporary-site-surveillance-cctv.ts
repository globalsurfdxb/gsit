import type { EnvPageSeo } from "../types";
import { BANNER_ALT } from "../data/temporary-site-surveillance-cctv";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/temporary-site-surveillance-cctv`;
const TITLE = "Temporary CCTV in Dubai | Construction & Events | GS IT";
const DESCRIPTION =
  "Temporary CCTV installation in Dubai for construction sites, events and exhibitions, with solar or battery-powered cameras and remote monitoring.";
const SERVICE_NAME = "Temporary Site CCTV Solutions in Dubai";
const SERVICE_TYPE = "Temporary CCTV deployment";
const SERVICE_DESCRIPTION =
  "Site survey, temporary CCTV design, fast deployment and relocation, solar and battery-powered cameras, wireless and cellular connectivity, remote viewing, tamper alerts and SIRA-compliant event CCTV for construction sites, events, exhibitions and remote worksites in Dubai.";
const AUDIENCE = "Contractors, event organizers and exhibitors in Dubai";
const OFFERS = [
  "Site Survey & Temporary CCTV Design",
  "Fast Deployment & Relocation",
  "Solar & Battery-Powered Cameras",
  "Wireless & Hybrid Connectivity",
  "Remote Viewing, Alerts & Cloud Storage",
  "SIRA-Compliant Event & Exhibition CCTV",
];

// SEO for /temporary-site-surveillance-cctv: meta, OG/Twitter, schema and Service details.
// The page joins it with the content in ../data/temporary-site-surveillance-cctv.ts. The FAQPage questions come from the visible FAQ there.
export const pageSeo: EnvPageSeo = {
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "Temporary CCTV for Construction Sites & Events in Dubai | GS IT",
    "ogDescription": "Solar and battery-powered CCTV with wireless links and remote viewing, deployed, moved and removed as your construction site or event changes.",
    // Share image: app/(user)/temporary-site-surveillance-cctv/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-temporary-site/temporary-site-cctv-dubai-hero.jpg",
    "imageWidth": 920,
    "imageHeight": 765,
    "imageAlt": BANNER_ALT,
    "crumb": "Temporary Site CCTV"
  },
  // Schema from the SEO handoff, each block printed as its own script by the page.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // The Service image and primaryImageOfPage are set from the banner, and the FAQPage questions from the visible FAQ (envPageJsonLd in ../seo.ts).
  "jsonLd": [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: "GS IT", url: `${CANONICAL_SITE}/` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: SERVICE_NAME,
      serviceType: SERVICE_TYPE,
      description: SERVICE_DESCRIPTION,
      url: URL,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: {
        "@type": "City",
        name: "Dubai",
        containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
      },
      audience: { "@type": "BusinessAudience", name: AUDIENCE },
      isRelatedTo: [
        { "@type": "Service", name: "CCTV Solutions and Installation in Dubai", url: `${CANONICAL_SITE}/cctv-solutions` },
        { "@type": "Service", name: "CCTV AMC services", url: `${CANONICAL_SITE}/cctv-amc-services-dubai` },
        { "@type": "Service", name: "Outdoor and perimeter CCTV", url: `${CANONICAL_SITE}/outdoor-cctv-camera-setup-dubai` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Temporary Site CCTV services",
        itemListElement: OFFERS.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      isPartOf: { "@id": `${URL}#webpage` },
    },
  ],
  "service": {
    "name": SERVICE_NAME,
    "serviceType": SERVICE_TYPE,
    "description": SERVICE_DESCRIPTION,
    "audience": {
      "type": "BusinessAudience",
      "name": AUDIENCE
    },
    "related": [
      {
        "name": "CCTV Solutions and Installation in Dubai",
        "url": "/cctv-solutions"
      },
      {
        "name": "CCTV AMC services",
        "url": "/cctv-amc-services-dubai"
      },
      {
        "name": "Outdoor and perimeter CCTV",
        "url": "/outdoor-cctv-camera-setup-dubai"
      }
    ],
    "offers": OFFERS
  }
};
