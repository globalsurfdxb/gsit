import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { ROBOTS } from "../shared/it-infrastructure-shared";

// SEO for /web-hosting: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/web-hosting/page.tsx joins the two.
// Share image, WebPage primaryImageOfPage and Service image come from the banner (bannerShareImage: no mobile banner,
// so the desktop banner), and the FAQPage questions from the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/web-hosting`;
const TITLE = "Web Hosting in Dubai | Managed, Cloud & VPS Hosting | GS IT";
const DESCRIPTION =
  "Managed web hosting in Dubai and across the UAE. GS IT plans, migrates and supports shared, VPS, dedicated and cloud hosting for business websites.";
const OG_TITLE = "Web Hosting in Dubai | GS IT";
const OG_DESCRIPTION = "Fast, protected hosting for business websites, with migration and ongoing support from GS IT engineers in the UAE.";
const OFFERS = [
  { name: "Shared Hosting", description: "Several websites use the resources of one server, which keeps the monthly price low." },
  {
    name: "VPS Hosting",
    description: "One physical server is divided into isolated virtual servers, with administrator access for custom software.",
  },
  { name: "Dedicated Servers", description: "An entire physical machine reserved for one business, with full control of hardware and software." },
  { name: "Cloud Hosting", description: "Your site runs across a group of connected servers, with capacity that grows and shrinks with demand." },
];

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: page.tsx takes it from the banner (bannerShareImage: real size and type, banner alt)
    image: "/assets/images/web-hosting/web-hosting-hero.webp",
    imageWidth: 1926,
    imageHeight: 817,
    imageType: "image/webp",
    imageAlt: "IT engineer reviewing website server performance on a monitor beside a glass-walled server room",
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
      name: "Web Hosting in Dubai",
      serviceType: "Managed web hosting: shared, VPS, dedicated and cloud hosting",
      description: "Business web hosting planned, migrated and managed by GS IT for organizations across the UAE.",
      url: URL,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      image: { "@id": `${URL}#primaryimage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Hosting types",
        itemListElement: OFFERS.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", ...o } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cloud & AI", item: `${CANONICAL_SITE}/cloud-and-ai-solutions` },
        { "@type": "ListItem", position: 3, name: "Web Hosting", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
