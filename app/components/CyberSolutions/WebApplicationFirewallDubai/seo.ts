import type { CyberSolutionPage } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { ROBOTS, SITE_NAME } from "../shared/network-security-shared";

// SEO for /web-application-firewall-dubai: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/web-application-firewall-dubai/page.tsx joins the two.
// Share image: the page's own -og.jpg (an exception; the page has no mobile banner), with the banner alt.
// The FAQPage questions follow the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/web-application-firewall-dubai`;
const TITLE = "Web Application Firewall Dubai | WAF Solutions UAE | GS IT";
const DESCRIPTION =
  "Web application firewall solutions in Dubai. GS IT assesses, deploys, tunes and supports cloud, virtual and physical WAFs for websites, portals and APIs.";
const OG_TITLE = "Web Application Firewall (WAF) Solutions in Dubai | GS IT";
const OG_DESCRIPTION =
  "Protect websites, portals and APIs with the right cloud, virtual or physical WAF. Multi-brand assessment, deployment, tuning and support from GS IT in Dubai.";
// Share image: 1200 × 630 JPEG, size read from the file; same alt as the banner
const OG_IMAGE = "/assets/images/cyber-security/cyber-waf-og.jpg";
const OG_IMAGE_URL = `${SITE}${OG_IMAGE}`;
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const IMAGE_ALT = "Shield with padlock blocking attack traffic before it reaches a website, cloud service and server, with the Dubai skyline behind";

// Offer descriptions: the visible step texts (WAF Assessment, Deployment & Support section)
const offer = (name: string, description: string) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } });

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogUrl: URL,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    image: OG_IMAGE,
    imageWidth: OG_WIDTH,
    imageHeight: OG_HEIGHT,
    imageType: "image/jpeg",
    imageAlt: IMAGE_ALT,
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
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${URL}#primaryimage`,
        url: OG_IMAGE_URL,
        contentUrl: OG_IMAGE_URL,
        width: OG_WIDTH,
        height: OG_HEIGHT,
        caption: IMAGE_ALT,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Web Application Firewall (WAF) Solutions in Dubai",
      serviceType: "Web application firewall assessment, deployment, configuration and support",
      description:
        "Assessment of public websites, portals and APIs, recommendation of a cloud, virtual or physical WAF, supply, deployment, configuration, tuning and ongoing support for businesses in Dubai.",
      url: URL,
      image: { "@id": `${URL}#primaryimage` },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", name: "Businesses in Dubai with public websites, portals and APIs" },
      brand: ["Fortinet", "Sophos", "Cloudflare"].map((name) => ({ "@type": "Brand", name })),
      isRelatedTo: [
        { "@type": "Service", name: "Next-Generation Firewall", url: `${CANONICAL_SITE}/next-generation-firewall` },
        { "@type": "Service", name: "Cloud Firewall", url: `${CANONICAL_SITE}/cloud-firewall` },
        { "@type": "Service", name: "AI Application Security", url: `${CANONICAL_SITE}/ai-application-security-dubai` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "WAF services",
        itemListElement: [
          offer("WAF Assessment", "We list your public websites, portals and APIs, check how each is hosted and identify what needs protecting first."),
          offer("Multi-Brand Recommendation", "We compare cloud, virtual and physical options from leading WAF brands against your hosting, traffic and budget."),
          offer("Supply & Deployment", "We supply the hardware, VM license or cloud subscription and place the WAF in front of your applications."),
          offer("Configuration & Tuning", "We set up rules, certificates and exceptions, test them on your real traffic and then switch on blocking."),
          offer("Ongoing Support", "We adjust rules when your applications change, review alerts with you and manage license renewals."),
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cybersecurity", item: `${CANONICAL_SITE}/cyber-security-solutions-dubai` },
        { "@type": "ListItem", position: 3, name: "Web Application Firewall", item: URL },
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
