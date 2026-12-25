import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { ROBOTS } from "../shared/network-security-shared";

// SEO for /dlp-solutions: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/dlp-solutions/page.tsx joins the two.
// Share image: the page's own -og.jpg (an exception, like /device-encryption), not the mobile banner.
// The FAQPage questions follow the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/dlp-solutions`;
const TITLE = "DLP Solutions in Dubai | Data Loss Prevention Services | GS IT";
const DESCRIPTION =
  "Data loss prevention (DLP) solutions in Dubai: endpoint, email, cloud and network DLP, data discovery, policy tuning and audit-ready reporting from GS IT, protecting UAE businesses since 2013.";
const OG_TITLE = "DLP Solutions in Dubai | GS IT";
const OG_DESCRIPTION =
  "Endpoint, email, cloud and network data loss prevention for UAE businesses, with data discovery, policy tuning and audit-ready reporting.";
// Share image: 1200 × 630 JPEG, size read from the file; same alt as the banner
const OG_IMAGE = "/assets/images/dlp-solutions/dlp-solutions-og.jpg";
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const IMAGE_ALT = "Laptop protected by a security shield with email, file, USB and cloud icons in a Dubai office";

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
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
        { "@type": "ListItem", position: 3, name: "Data Loss Prevention (DLP)", item: URL },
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
