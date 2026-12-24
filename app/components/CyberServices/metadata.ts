import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { CyberPageData } from "./types";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { BUSINESS_ID } from "@/app/components/common/businessSchema";

// Holds the business ID's place while the other gs-it.ae addresses are pointed at this site
const BUSINESS_PLACEHOLDER = "__gsit_business_id__";

// Metadata and structured data for the cybersecurity service pages

export const cyberMetadata = (data: CyberPageData): Metadata => {
  const url = `${SITE}/${data.slug}`;
  const s = data.seo;
  const image = { url: `${SITE}${s.image}`, width: s.imageWidth, height: s.imageHeight, alt: s.imageAlt };
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: canonicalUrl(url) },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url, title: s.ogTitle, description: s.ogDescription, images: [image] },
    twitter: { card: "summary_large_image", title: s.twitterTitle, description: s.twitterDescription, images: [image.url] },
  };
};

// The handoff's JSON-LD with its production URLs pointed at this site.
// The FAQPage questions and answers are filled from the visible FAQ, so editing the FAQ updates the schema too.
// The business (ProfessionalService) comes from the shared layout; references to it keep its live-domain BUSINESS_ID.
export const cyberJsonLd = (data: CyberPageData) => {
  const faq = data.sections.find((s) => s.type === "faq");
  const blocks = faq?.type === "faq" ? withVisibleFaq(data.jsonLd, faq.items) : data.jsonLd;
  return JSON.stringify(blocks, schemaFilter)
    .replaceAll("https://www.gs-it.ae/cyber-security-solutions-dubai", `${SITE}/cyber-security-solutions-dubai`)
    .replaceAll("https://cdn.gs-it.ae/images/security-pages/", `${SITE}/assets/images/cybersecurity/security-pages/`)
    .replaceAll("https://www.gs-it.ae/images/logo.png", `${SITE}/assets/images/logo.svg`)
    .replaceAll(`"${BUSINESS_ID}"`, `"${BUSINESS_PLACEHOLDER}"`)
    .replaceAll("https://www.gs-it.ae", SITE)
    .replaceAll(`"${BUSINESS_PLACEHOLDER}"`, `"${BUSINESS_ID}"`)
    .replace(/</g, "\\u003c");
};
