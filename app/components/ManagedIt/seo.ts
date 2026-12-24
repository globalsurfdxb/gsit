import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import type { ManagedItPage } from "./types";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Head tags for a Managed IT page, from the handoff's <head>
// Takes a whole page, or just its slug and seo (a page with its own seo.ts)
export const managedItMetadata = (page: Pick<ManagedItPage, "slug" | "seo">): Metadata => {
  const s = page.seo;
  const url = `${SITE}/${page.slug}`;
  const ogUrl = s.ogUrl ?? url;
  const url_ = `${SITE}${s.image}`;
  // og:image:type and og:image:secure_url only on pages that set imageType
  const image = { url: url_, ...(s.imageType ? { secureUrl: url_, type: s.imageType } : {}), width: s.imageWidth, height: s.imageHeight, alt: s.imageAlt };
  return {
    title: s.title,
    description: s.description,
    robots: siteRobots(s.robots),
    alternates: { canonical: canonicalUrl(url) },
    openGraph: { type: "website", siteName: "GS IT", locale: "en_US", url: ogUrl, title: s.ogTitle, description: s.ogDescription, images: [image] },
    twitter: { card: "summary_large_image", site: "@gsituae", title: s.twitterTitle, description: s.twitterDescription, images: [{ url: image.url, alt: image.alt }] },
  };
};

// The handoff's JSON-LD blocks; the FAQPage answers are rebuilt from the visible FAQ so the two always match
// Takes a whole page, or just its sections and JSON-LD (a page with its own seo.ts)
export const managedItJsonLd = (page: Pick<ManagedItPage, "sections" | "jsonLd">) => {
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
