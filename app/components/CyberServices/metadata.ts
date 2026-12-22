import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { CyberPageData } from "./types";
import { schemaFilter } from "@/app/components/common/schemaFilter";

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

// The handoff's JSON-LD with its production URLs pointed at this site
export const cyberJsonLd = (data: CyberPageData) =>
  JSON.stringify(data.jsonLd, schemaFilter)
    .replaceAll("https://www.gs-it.ae/cyber-security-solutions-dubai", `${SITE}/cyber-security-solutions-dubai`)
    .replaceAll("https://cdn.gs-it.ae/images/security-pages/", `${SITE}/assets/images/cybersecurity/security-pages/`)
    .replaceAll("https://www.gs-it.ae/images/logo.png", `${SITE}/assets/images/logo.svg`)
    .replaceAll("https://www.gs-it.ae", SITE)
    .replace(/</g, "\\u003c");
