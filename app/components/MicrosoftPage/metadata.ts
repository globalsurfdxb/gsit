import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import type { MicrosoftPageData } from "./types";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Metadata and structured data for the Microsoft pages

export const microsoftMetadata = (data: MicrosoftPageData): Metadata => {
  const url = `${SITE}/${data.slug}`;
  const image = `${SITE}${data.seo.image}`;
  return {
    title: data.seo.title,
    description: data.seo.description,
    alternates: { canonical: canonicalUrl(url) },
    robots: { index: true, follow: true },
    openGraph: { type: "website", siteName: "GS IT", url, title: data.seo.ogTitle, description: data.seo.ogDescription, images: [image] },
    twitter: { card: "summary_large_image", title: data.seo.ogTitle, description: data.seo.ogDescription, images: [image] },
  };
};

// Product / Service / FAQPage / BreadcrumbList from the handoff, pointed at this site
export const microsoftJsonLd = (data: MicrosoftPageData) =>
  JSON.stringify(data.jsonLd, schemaFilter)
    .replaceAll("https://www.gs-it.ae/images/", `${SITE}/assets/images/`)
    .replaceAll("https://www.gs-it.ae", SITE)
    .replace(/</g, "\\u003c");
