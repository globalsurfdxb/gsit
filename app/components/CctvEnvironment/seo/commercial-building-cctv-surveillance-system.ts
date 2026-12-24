import type { EnvPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/commercial-building-cctv-surveillance-system`;
const TITLE = "Commercial Building CCTV Installation in Dubai | GS IT";
const DESCRIPTION =
  "Commercial building CCTV installation in Dubai for office towers, malls and mixed-use properties, with central monitoring, 4K cameras and support.";
const SERVICE_NAME = "Commercial Building CCTV Installation in Dubai";
const SERVICE_TYPE = "Commercial building CCTV installation";
const SERVICE_DESCRIPTION =
  "Building survey and camera layout, supply and installation, central monitoring, recording and storage, alarm and access control integration, and maintenance for office towers, malls and mixed-use buildings in Dubai.";
const OFFERS = [
  "Building Survey & Camera Layout",
  "Supply & Installation",
  "Central Monitoring & Alerts",
  "Recording & Storage",
  "Alarm & Access Control Integration",
  "Maintenance & 24/7 Support",
];

// SEO for /commercial-building-cctv-surveillance-system: meta, OG/Twitter, schema and Service details.
// The page joins it with the content in ../data/commercial-building-cctv-surveillance-system.ts. The FAQPage questions come from the visible FAQ there.
export const pageSeo: EnvPageSeo = {
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "CCTV for Commercial Buildings in Dubai: Towers, Malls & Mixed-Use | GS IT",
    "ogDescription": "Survey, install and monitor CCTV across lobbies, lifts, car parks and loading docks, with SIRA-approved engineers and 24/7 support for your building.",
    // Share image: app/(user)/commercial-building-cctv-surveillance-system/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-commercial-building/commercial-building-cctv-dubai-hero.jpg",
    "imageWidth": 920,
    "imageHeight": 765,
    "imageAlt": "Wall-mounted display on a media unit in a furnished room",
    "crumb": "Commercial Building CCTV"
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
      inLanguage: "en-US",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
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
      url: URL,
      description: SERVICE_DESCRIPTION,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", name: "Building owners, landlords and facility managers in Dubai" },
      isRelatedTo: [
        { "@type": "Service", name: "CCTV Solutions and Installation in Dubai", url: `${CANONICAL_SITE}/cctv-solutions` },
        { "@type": "Service", name: "CCTV AMC services", url: `${CANONICAL_SITE}/cctv-amc-services-dubai` },
        { "@type": "Service", name: "Access control systems", url: `${CANONICAL_SITE}/access-control-systems` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Commercial Building CCTV services",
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
      "name": "Building owners, landlords and facility managers in Dubai"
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
        "name": "Access control systems",
        "url": "/access-control-systems"
      }
    ],
    "offers": OFFERS
  }
};
