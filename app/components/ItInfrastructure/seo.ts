import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { faqHeaderData } from "./data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Head tags and JSON-LD for /it-infrastructure, from the handoff's <head> (ai49 IT infrastructure handoff)
const PATH = "/it-infrastructure";
const TITLE = "IT Infrastructure Solutions & Services in Dubai | GS IT";
const DESCRIPTION =
  "GS IT delivers IT infrastructure services in Dubai, including cabling, networks, servers, storage and unified communications. Discuss your project today.";
const OG_TITLE = "Build Reliable IT Infrastructure with GS IT in Dubai";
const OG_DESCRIPTION = "Build an infrastructure ready for business growth with GS IT's network design, structured cabling, server deployment and communications solutions.";
// Share image (og:image / twitter:image): the page's mobile banner
const IMAGE = { url: `${SITE}/assets/images/it-infrastructure/it-infra-mob.jpeg`, width: 716, height: 716, type: "image/jpeg", alt: "Modern business office supported by integrated IT infrastructure" };

export const itInfrastructureMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: `${SITE}${PATH}`, title: OG_TITLE, description: OG_DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", site: "@gsituae", title: OG_TITLE, description: OG_DESCRIPTION, images: [{ url: IMAGE.url, alt: IMAGE.alt }] },
};

// The FAQPage questions are filled from the visible FAQ so the two always match
const blocks: Record<string, unknown>[] = 
[
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE}/it-infrastructure#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${SITE}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "IT Infrastructure",
        "item": `${SITE}/it-infrastructure`
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE}/it-infrastructure#faq`,
    "mainEntity": []
  }
];

export const itInfrastructureJsonLd = () =>
  JSON.stringify(
    blocks.map((b) =>
      b["@type"] === "FAQPage"
        ? { ...b, mainEntity: faqHeaderData.faqData.map((f) => ({ "@type": "Question", name: f.question.trim(), acceptedAnswer: { "@type": "Answer", text: f.answer.trim() } })) }
        : b,
    ), schemaFilter,
  ).replace(/</g, "\\u003c");
