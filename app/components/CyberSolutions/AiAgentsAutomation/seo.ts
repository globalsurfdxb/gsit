// SEO for /ai-agents-automation, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by data.ts.
import type { CyberSolutionPage } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { ROBOTS } from "../shared/it-infrastructure-shared";

const IMG = "/assets/images/ai-agents-automation";
const PAGE = `${CANONICAL_SITE}/ai-agents-automation`;
const TITLE = "AI Agent Development & Automation Services Dubai | GS IT";
const OG_TITLE = "AI Agents & Automation Services in Dubai | GS IT";
const DESCRIPTION =
  "AI agent development and workflow automation services in Dubai and the UAE. GS IT builds and supports AI agents that connect to the systems you already use.";
const OG_DESCRIPTION =
  "Workflow automation, document processing and AI agents that connect to your existing systems, delivered and supported by GS IT across the UAE.";
const OG_ALT = "AI Agents & Automation Services in Dubai hero with department automation diagram";
const OG_IMAGE = `${SITE}/assets/images/ai-agents-automation/ai-agents-automation-og.jpg`;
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
    "@id": `${PAGE}#webpage`,
    url: PAGE,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "en-US",
    isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
    publisher: businessRef,
    about: { "@id": `${PAGE}#service` },
    mainEntity: { "@id": `${PAGE}#service` },
    breadcrumb: { "@id": `${PAGE}#breadcrumb` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      "@id": `${PAGE}#primaryimage`,
      url: OG_IMAGE,
      width: 1200,
      height: 630,
      caption: OG_ALT,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE}#service`,
    name: "AI Agents & Automation Services",
    serviceType: "AI agent development and workflow automation",
    description: "GS IT delivers AI agent development services in Dubai with automation solutions customized to your business processes and existing applications.",
    url: PAGE,
    image: OG_IMAGE,
    mainEntityOfPage: { "@id": `${PAGE}#webpage` },
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI Agents & Automation Designed, Built & Supported",
      itemListElement: [
        ["Workflow Automation", "Manage recurring business tasks more efficiently through workflow automation."],
        ["AI Chatbots & Customer Support", "Responsive AI agents extend the reach of your customer service team."],
        ["Document & Email Automation", "Spend less time sorting and processing incoming business information."],
        ["AI Knowledge Assistants", "Company knowledge becomes more accessible through AI-powered assistance."],
        ["Automated Reporting", "Routine reports reach the relevant teams with minimal manual preparation."],
        ["AI & Business Application Integration", "We bring AI functionality into the software your business already uses."],
      ].map(([name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } })),
    },
    isRelatedTo: [
      { "@type": "Service", name: "Microsoft Copilot", url: `${CANONICAL_SITE}/microsoft-copilot` },
      { "@type": "Service", name: "Microsoft 365", url: `${CANONICAL_SITE}/microsoft-365` },
      { "@type": "Service", name: "Azure Cloud Solutions", url: `${CANONICAL_SITE}/azure-cloud-solutions` },
      { "@type": "Service", name: "IT AMC", url: `${CANONICAL_SITE}/it-amc-dubai` },
    ],
  },
  {
    // Questions and answers are filled from the visible FAQ (CyberSolutions/seo.ts), so the two always match
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE}#faq`,
    isPartOf: { "@id": `${PAGE}#webpage` },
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
