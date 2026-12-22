import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { ElvPage } from "./types";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Head tags for an ELV & Surveillance page, from the handoff's <head>
export const elvMetadata = (page: ElvPage): Metadata => {
  const s = page.seo;
  const url = s.ogUrl ?? `${SITE}/${page.slug}`;
  const image = { url: `${SITE}${s.image}`, width: s.imageWidth, height: s.imageHeight, alt: s.imageAlt, ...(s.imageType && { type: s.imageType }) };
  return {
    title: s.title,
    description: s.description,
    robots: siteRobots(s.robots),
    alternates: { canonical: canonicalUrl(url) },
    openGraph: { type: "website", siteName: "GS IT", locale: "en_US", url, title: s.ogTitle, description: s.ogDescription, images: [image] },
    twitter: { card: "summary_large_image", site: "@gsituae", title: s.twitterTitle, description: s.twitterDescription, images: [{ url: image.url, alt: image.alt }] },
  };
};

// The handoff's five JSON-LD blocks; the FAQPage answers are rebuilt from the visible FAQ so the two always match
export const elvJsonLd = (page: ElvPage) => {
  const faq = page.sections.find((s) => s.type === "faq");
  const blocks = page.jsonLd.map((b) =>
    b["@type"] === "FAQPage" && faq?.type === "faq"
      ? {
          ...b,
          mainEntity: faq.items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }
      : b,
  );
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
};
