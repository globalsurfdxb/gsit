import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { ROBOTS } from "../shared/network-security-shared";

// SEO for /next-generation-firewall: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/next-generation-firewall/page.tsx joins the two.
// Share image and the WebPage primaryImageOfPage come from the banner (bannerShareImage: the mobile banner),
// the Service image points at it by @id, and the FAQPage questions follow the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/next-generation-firewall`;
const TITLE = "Next Generation Firewall Dubai | NGFW Solutions | GS IT";
const DESCRIPTION =
  "Next-generation firewall solutions in Dubai. GS IT assesses your network, sizes, supplies and configures the right NGFW and replaces end-of-life firewalls.";
const OG_TITLE = "Next-Generation Firewall Solutions in Dubai | GS IT";
const OG_DESCRIPTION = "NGFW sizing, supply, configuration and rule migration for businesses in Dubai, including replacement of end-of-life firewalls.";
const OFFERS = [
  "Firewall assessment and sizing",
  "Firewall supply and licensing",
  "Firewall installation, configuration and migration",
  "Firewall support, renewals and policy reviews",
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
    // Share image: page.tsx takes it from the banner (bannerShareImage: mobile banner, real size and type, banner alt)
    image: "/assets/images/cyber-security/next-generation-firewall-dubai-hero-mobile.jpeg",
    imageWidth: 990,
    imageHeight: 741,
    imageType: "image/jpeg",
    imageAlt: "Fortinet, Palo Alto Networks, Sophos and Cisco firewall appliances stacked in a server room",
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
      name: "Next-Generation Firewall Solutions in Dubai",
      serviceType: "Next-generation firewall (NGFW) sizing, supply, configuration, migration and support",
      description:
        "Assessment and sizing, supply and licensing, installation, configuration and rule migration, and ongoing support for next-generation firewalls for businesses in Dubai.",
      url: URL,
      image: { "@id": `${URL}#primaryimage` },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", name: "Businesses and IT teams in Dubai" },
      brand: ["Fortinet", "Sophos", "Palo Alto Networks", "Cisco"].map((name) => ({ "@type": "Brand", name })),
      isRelatedTo: [
        { "@type": "Service", name: "Cloud firewall", url: `${CANONICAL_SITE}/cloud-firewall` },
        { "@type": "Service", name: "Web application firewall", url: `${CANONICAL_SITE}/web-application-firewall-dubai` },
        { "@type": "Service", name: "AI application security", url: `${CANONICAL_SITE}/ai-application-security-dubai` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Next-generation firewall services",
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
        { "@type": "ListItem", position: 3, name: "Next-Generation Firewall", item: URL },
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
