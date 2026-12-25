import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { EnvPageData } from "./types";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

// Metadata and JSON-LD (BreadcrumbList, FAQPage) for a CCTV environment page

export function envMetadata(data: EnvPageData): Metadata {
  const { seo } = data;
  const url = `${SITE}${data.slug}`;
  const image = { url: `${SITE}${seo.image}`, width: seo.imageWidth, height: seo.imageHeight, alt: seo.imageAlt };
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(url) },
    robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
    openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url, title: seo.title, description: seo.description, images: [image] },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [image.url] },
  };
}

export function envJsonLd(data: EnvPageData) {
  const { seo } = data;
  const url = `${SITE}${data.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "CCTV Solutions", item: `${SITE}/cctv-solutions` },
        { "@type": "ListItem", position: 3, name: seo.crumb, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: data.faq.faqData.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];
}

export const ldScript = (data: EnvPageData) => JSON.stringify(envJsonLd(data), schemaFilter).replace(/</g, "\\u003c");

/* ---------- Opt-in for pages that went through the SEO handoff (seo.ogTitle / seo.ogDescription / jsonLd) ---------- */

// Metadata with the share image taken from the banner (mobile banner, real size and type, banner alt),
// og:url on the live domain, the handoff's og:/twitter: title and description, and the twitter:site handle.
export async function envShareMetadata(data: EnvPageData): Promise<Metadata> {
  const base = envMetadata(data);
  const { seo } = data;
  const shareImage = await bannerShareImage(data.banner);
  const title = seo.ogTitle ?? seo.title;
  const description = seo.ogDescription ?? seo.description;
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      url: canonicalUrl(`${SITE}${data.slug}`),
      title,
      description,
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : base.openGraph?.images,
    },
    twitter: {
      ...base.twitter,
      site: "@gsituae",
      title,
      description,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : base.twitter?.images,
    },
  };
}

// The page's schema blocks: the handoff's (data.jsonLd) when given, plus the generated BreadcrumbList;
// otherwise the generated set. The FAQPage questions follow the visible FAQ.
// schemaFilter leaves out the BreadcrumbList while breadcrumb schema is switched off site-wide.
export function envPageJsonLd(data: EnvPageData): Record<string, unknown>[] {
  if (!data.jsonLd) return JSON.parse(JSON.stringify(envJsonLd(data), schemaFilter));
  const crumbs = envJsonLd(data).filter((b) => b["@type"] === "BreadcrumbList");
  const blocks = withVisibleFaq(data.jsonLd, data.faq.faqData);
  return JSON.parse(JSON.stringify([...blocks, ...crumbs], schemaFilter));
}
