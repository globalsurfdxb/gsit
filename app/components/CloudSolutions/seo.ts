import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { faqHeaderData } from "./data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Head tags and JSON-LD for /cloud-and-ai-solutions, from the handoff's <head> (ai50 Cloud & AI handoff)
// Page IDs and URLs are on the live domain (CANONICAL_SITE); images stay on SITE, where the files are served.
// The ProfessionalService block is printed site-wide by the shared layout (BusinessJsonLd).
const PATH = "/cloud-and-ai-solutions";
const PAGE = `${CANONICAL_SITE}${PATH}`;
const TITLE = "Cloud Solutions in Dubai | Microsoft 365, Azure & AI | GS IT";
const DESCRIPTION =
  "Cloud solutions in Dubai from GS IT: Microsoft 365, Azure, Copilot, AI agents, cloud migration, desktop as a service and web hosting, managed by certified engineers.";
const OG_TITLE = "Cloud & AI Solutions in Dubai | GS IT";
const OG_DESCRIPTION =
  "Microsoft 365, Azure, Copilot, AI agents, cloud migration, backup and disaster recovery, planned, deployed and managed by GS IT across the UAE.";
// Share image (og:image / twitter:image): the handoff's dedicated share image, 1200 x 630 (read from the file)
const IMAGE = {
  url: `${SITE}/assets/images/cloud-solutions/cloud-solutions-og.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Professional typing on a laptop at an office desk, representing GS IT cloud and AI solutions in Dubai",
};

export const cloudSolutionsMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: PAGE, title: OG_TITLE, description: OG_DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", site: "@gsituae", title: OG_TITLE, description: OG_DESCRIPTION, images: [{ url: IMAGE.url, alt: IMAGE.alt }] },
};

// The FAQPage questions are filled from the visible FAQ so the two always match
const blocks: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${PAGE}#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${CANONICAL_SITE}/` },
      { "@type": "ListItem", "position": 2, "name": "Cloud & AI Solutions", "item": PAGE },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE}#faq`,
    "mainEntity": [],
  },
];

export const cloudSolutionsJsonLd = () =>
  JSON.stringify(
    blocks.map((b) =>
      b["@type"] === "FAQPage"
        ? { ...b, mainEntity: faqHeaderData.faqData.map((f) => ({ "@type": "Question", name: f.question.trim(), acceptedAnswer: { "@type": "Answer", text: f.answer.trim() } })) }
        : b,
    ), schemaFilter,
  ).replace(/</g, "\\u003c");
