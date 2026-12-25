import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { portfolioData } from "@/app/components/common/data";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /it-services-dubai (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner alt text and the FAQs, stays in ./data.ts.

const PATH = "/it-services-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "IT Services in Dubai | Business IT Services | GS IT";
const DESCRIPTION =
  "GS IT provides professional IT services in Dubai, helping businesses improve operational efficiency, minimize downtime and maintain reliable IT infrastructure.";
const OG_TITLE = "Complete IT Services for Dubai Businesses | GS IT";
// Years come from the shared counter (14+ in 2026), so the text stays current
const OG_DESCRIPTION = `One accountable team for IT support, maintenance, monitoring and office IT projects in Dubai, backed by written SLAs and ${portfolioData.years}+ years in the UAE.`;

// Share image: the mobile banner, with its real size and type and the banner alt (common/bannerShareImage)
export async function itServicesMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// FAQPage, its questions from the visible FAQ. The GS IT business block (ProfessionalService) is printed site-wide
// by the shared layout (common/BusinessJsonLd.tsx).
const blocks = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    mainEntity: faqQuestions(faqHeaderData.faqData),
  },
];

export const itServicesJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
