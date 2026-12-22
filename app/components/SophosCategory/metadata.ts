import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { SophosCategoryData } from "./Index";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

// Metadata and structured data for the Sophos category pages

export const sophosCategoryMetadata = (data: SophosCategoryData): Metadata => {
  const url = `${SITE}/${data.slug}`;
  const image = `${SITE}${data.seo.image}`;
  return {
    title: data.seo.title,
    description: data.seo.description,
    alternates: { canonical: canonicalUrl(url) },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: { type: "website", siteName: "GS IT", url, title: data.seo.title, description: data.seo.description, images: [image] },
    twitter: { card: "summary_large_image", title: data.seo.title, description: data.seo.description, images: [image] },
  };
};

// Organization, CollectionPage (product list), FAQPage and BreadcrumbList from the handoff, pointed at this site;
// the FAQPage questions follow the visible FAQ
export const sophosCategoryJsonLd = (data: SophosCategoryData) =>
  JSON.stringify(withVisibleFaq(data.jsonLd, data.faqHeaderData.faqData), schemaFilter)
    .replaceAll("https://www.gs-it.ae/images/", `${SITE}/assets/images/`)
    .replaceAll("https://www.gs-it.ae", SITE)
    .replace(/</g, "\\u003c");
