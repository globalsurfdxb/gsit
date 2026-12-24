import type { EnvPageSeo } from "../types";
import { BANNER_ALT } from "../data/office-cctv-installation-dubai";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/office-cctv-installation-dubai`;
const TITLE = "Office CCTV Installation in Dubai | Business Surveillance | GS IT";
const DESCRIPTION =
  "Office CCTV installation in Dubai with site surveys, tailored camera placement, up to 4K video, secure remote viewing and ongoing maintenance.";
const SERVICE_NAME = "Office CCTV Installation in Dubai";
const SERVICE_TYPE = "Office CCTV installation";
const SERVICE_DESCRIPTION =
  "Site assessment and camera planning, camera supply and installation, recording and storage design, mobile access, access control and alarm integration, and maintenance for offices in Dubai.";
const AUDIENCE = "Office managers and businesses in Dubai";
const OFFERS = [
  "Site Assessment & Camera Plan",
  "Camera Supply & Installation",
  "Recording & Storage Design",
  "Mobile Access & Motion Alerts",
  "Access Control & Alarm Integration",
  "Maintenance & 24/7 Support",
];

// SEO for /office-cctv-installation-dubai: meta, OG/Twitter, schema and Service details.
// The page joins it with the content in ../data/office-cctv-installation-dubai.ts. The FAQPage questions come from the visible FAQ there.
export const pageSeo: EnvPageSeo = {
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "Office CCTV Installation in Dubai: Planned Zone by Zone | GS IT",
    "ogDescription": "Get an office CCTV plan with camera positions, privacy areas marked and an itemized quote. Mobile viewing, access control integration and 24/7 remote support.",
    // Share image: app/(user)/office-cctv-installation-dubai/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-office/office-cctv-installation-dubai-hero.jpg",
    "imageWidth": 1502,
    "imageHeight": 838,
    "imageAlt": BANNER_ALT,
    "crumb": "Office CCTV"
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
        { "@type": "Service", name: "Access control systems", url: `${CANONICAL_SITE}/elv-company-in-dubai` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Office CCTV services",
        itemListElement: OFFERS.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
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
        "name": "Access control systems",
        "url": "/elv-company-in-dubai"
      }
    ],
    "offers": OFFERS
  }
};
