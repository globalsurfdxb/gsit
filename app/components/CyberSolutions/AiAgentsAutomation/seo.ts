// SEO for /ai-agents-automation, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by data.ts.
import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { ROBOTS } from "../shared/it-infrastructure-shared";

const IMG = "/assets/images/ai-agents-automation";
const PAGE = `${CANONICAL_SITE}/ai-agents-automation`;
const TITLE = "AI Agent Development & Automation Services Dubai | GS IT";
const OG_TITLE = "AI Agents & Automation Services in Dubai | GS IT";
const DESCRIPTION =
  "AI agent development and workflow automation services in Dubai and the UAE. GS IT builds and supports AI agents that connect to the systems you already use.";
const OG_DESCRIPTION =
  "Workflow automation, document processing and AI agents that connect to your existing systems, delivered and supported by GS IT across the UAE.";
export const HERO_ALT = "AI chip hub linked to business icons, over a person working on a laptop";

export const seo: CyberSolutionPage["seo"] = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogSiteName: "GS IT",
  ogLocale: "en_US",
  ogTitle: OG_TITLE,
  ogDescription: OG_DESCRIPTION,
  // Share image: the page's mobile banner (its real size and type)
  image: `${IMG}/ai-agents-automation-mob-banners.jpg`,
  imageWidth: 900,
  imageHeight: 810,
  imageAlt: HERO_ALT,
  imageType: "image/jpeg",
  secureUrl: true,
  ogUrl: PAGE,
  twitterSite: "@gsituae",
  twitterTitle: OG_TITLE,
  twitterDescription: OG_DESCRIPTION,
};

// Schema from the SEO handoff: IDs and URLs on the live domain, images on SITE where the files are served.
// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
export const jsonLd: CyberSolutionPage["jsonLd"] = [
  {
    // Questions and answers are filled from the visible FAQ (CyberSolutions/seo.ts), so the two always match
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE}#faq`,
    mainEntity: [],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${PAGE}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
      { "@type": "ListItem", position: 2, name: "AI Agents & Automation Services in Dubai", item: PAGE },
    ],
  },
];
