import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { technologyPartnersPage as page } from "./data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const url = `${SITE}/${page.slug}`;

// Head tags from the handoff's <head>
export const technologyPartnersMetadata: Metadata = {
  title: page.seo.title,
  description: page.seo.description,
  robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
  alternates: { canonical: canonicalUrl(url) },
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: "GS IT - IT Solutions Company Dubai",
    url,
    title: page.seo.title,
    description: page.seo.description,
    images: [{ url: `${SITE}${page.seo.image}`, width: 1200, height: 630, type: "image/jpeg", alt: page.seo.imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: page.seo.title,
    description: page.seo.description,
    images: [{ url: `${SITE}${page.seo.image}`, alt: page.seo.imageAlt }],
  },
};

// FAQPage built from the page data, so it always matches what is shown; breadcrumb kept (hidden site-wide by schemaFilter)
export const technologyPartnersJsonLd = () => {
  const graph = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Technology Partners", item: url },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: page.faq.items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, schemaFilter).replace(/</g, "\\u003c");
};
