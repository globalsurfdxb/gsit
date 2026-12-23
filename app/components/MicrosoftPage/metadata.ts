import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { MicrosoftPageData } from "./types";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

// Metadata and structured data for the Microsoft pages

export const microsoftMetadata = (data: MicrosoftPageData): Metadata => {
  const url = `${SITE}/${data.slug}`;
  const s = data.seo;
  const image = {
    url: `${SITE}${s.image}`,
    ...(s.imageWidth && s.imageHeight && { width: s.imageWidth, height: s.imageHeight }),
    ...(s.imageType && { type: s.imageType }),
    ...(s.imageAlt && { alt: s.imageAlt }),
  };
  return {
    title: data.seo.title,
    description: data.seo.description,
    alternates: { canonical: canonicalUrl(url) },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: { type: "website", siteName: "GS IT", url, title: data.seo.ogTitle, description: data.seo.ogDescription, images: [image] },
    twitter: { card: "summary_large_image", title: data.seo.ogTitle, description: data.seo.ogDescription, images: [image] },
  };
};

// Product / Service / FAQPage / BreadcrumbList from the handoff; the FAQPage questions follow the visible FAQ.
// Page URLs and IDs stay on the live domain (same as the canonical), so businessRef matches the site-wide
// ProfessionalService; only the handoff's /images/ files are pointed at SITE, where they are served.
export const microsoftJsonLd = (data: MicrosoftPageData) =>
  JSON.stringify(withVisibleFaq(data.jsonLd, data.faq.faqData), schemaFilter)
    .replaceAll("https://www.gs-it.ae/images/", `${SITE}/assets/images/`)
    .replace(/</g, "\\u003c");
