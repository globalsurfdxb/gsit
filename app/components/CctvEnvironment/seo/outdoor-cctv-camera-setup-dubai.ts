import type { EnvPageSeo } from "../types";
import { BANNER_ALT } from "../data/outdoor-cctv-camera-setup-dubai";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/outdoor-cctv-camera-setup-dubai`;
const TITLE = "Outdoor CCTV Camera Installation in Dubai | GS IT";
const DESCRIPTION =
  "Outdoor CCTV installation in Dubai for gates, car parks, perimeters and yards, with weatherproof cameras, night vision, AI alerts and remote monitoring.";
const SERVICE_NAME = "Outdoor CCTV Installation in Dubai";
const SERVICE_TYPE = "Outdoor and perimeter CCTV installation";
const SERVICE_DESCRIPTION =
  "Site survey, perimeter and gate surveillance, parking and vehicle monitoring, weatherproof outdoor cameras, storage and remote viewing, integration, maintenance and 24/7 remote support in Dubai.";
const AUDIENCE = "Facility managers and property owners in Dubai";
const OFFERS = [
  "Site Survey & Risk Assessment",
  "Perimeter & Gate Surveillance",
  "Parking & Vehicle Monitoring",
  "Upgrades & Integration",
  "Recording, Storage & Remote Viewing",
  "Maintenance & 24/7 Support",
];
// SEO for /outdoor-cctv-camera-setup-dubai: meta, OG/Twitter, schema and Service details.
// The page joins it with the content in ../data/outdoor-cctv-camera-setup-dubai.ts.
export const pageSeo: EnvPageSeo = {
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "Outdoor CCTV in Dubai: Fences, Gates & Car Parks Covered | GS IT",
    "ogDescription": "Weatherproof outdoor cameras, thermal detection and AI alerts for your perimeter. Book a free site audit and get an itemized camera, pole and cable plan.",
    // Share image: app/(user)/outdoor-cctv-camera-setup-dubai/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-outdoor/outdoor-cctv-camera-setup-dubai-mob-banner.jpg",
    "imageWidth": 900,
    "imageHeight": 865,
    "imageAlt": BANNER_ALT,
    "crumb": "Outdoor CCTV"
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
      publisher: businessRef,
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      mainEntity: { "@id": `${URL}#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: SERVICE_NAME,
      serviceType: SERVICE_TYPE,
      description: SERVICE_DESCRIPTION,
      url: URL,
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
        { "@type": "Service", name: "CCTV cabling", url: `${CANONICAL_SITE}/cctv-cabling` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Outdoor CCTV services",
        itemListElement: OFFERS.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      inLanguage: "en",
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
        "name": "CCTV cabling",
        "url": "/cctv-cabling"
      }
    ],
    "offers": OFFERS
  }
};
