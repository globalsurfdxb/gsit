import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { CyberSolutionPage } from "./types";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Head tags for a cybersecurity solution page, from the handoff's <head>
export const solutionMetadata = (page: CyberSolutionPage): Metadata => {
  const s = page.seo;
  const url = `${SITE}/${page.slug}`;
  const image = {
    url: `${SITE}${s.image}`,
    ...(s.secureUrl && { secureUrl: `${SITE}${s.image}` }),
    width: s.imageWidth,
    height: s.imageHeight,
    alt: s.imageAlt,
    ...(s.imageType && { type: s.imageType }),
  };
  return {
    title: s.title,
    description: s.description,
    robots: siteRobots(s.robots),
    alternates: { canonical: canonicalUrl(url) },
    openGraph: {
      type: "website",
      siteName: s.ogSiteName,
      locale: s.ogLocale,
      url: s.ogUrl ?? url,
      title: s.ogTitle,
      description: s.ogDescription,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      ...(s.twitterSite && { site: s.twitterSite }),
      title: s.twitterTitle,
      description: s.twitterDescription,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
};

// The handoff's five JSON-LD blocks; the FAQPage answers are rebuilt from the visible FAQ so the two always match
export const solutionJsonLd = (page: CyberSolutionPage) => {
  const faq = page.sections.find((s) => s.type === "faq");
  const blocks = page.jsonLd.map((b) =>
    b["@type"] === "FAQPage" && faq?.type === "faq"
      ? {
          ...b,
          mainEntity: faq.items.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : b,
  );
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
};
