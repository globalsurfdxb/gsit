import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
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
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const IMAGE_ALT = "Shield with padlock blocking attack traffic before it reaches a website, cloud service and server, with the Dubai skyline behind";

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
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
