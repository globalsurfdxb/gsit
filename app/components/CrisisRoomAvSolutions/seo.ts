import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { data, faqItems } from "./data";

// Head tags and JSON-LD for /crisis-room-av-solutions, from the approved page design (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner alt text and the FAQs, stays in ./data.ts.

const PATH = "/crisis-room-av-solutions";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Crisis Room AV Solutions in Dubai & UAE | GS IT";
const DESCRIPTION =
  "Crisis room AV solutions in Dubai and the UAE. GS IT designs, installs and supports video walls, conferencing and control for faster incident response.";

// Share image: the mobile banner (a crop of the hero photo), with its real size and type and the banner alt.
// The design's own og-crisis-room.jpeg is not used: the site's rule is the page's mobile banner.
export async function crisisRoomAvMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(data.bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      url: URL,
      title: TITLE,
      description: DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// The design has FAQPage schema only. The ProfessionalService block is printed site-wide by the shared layout
// (common/BusinessJsonLd.tsx). The FAQPage questions and answers come from the visible FAQ.
const blocks = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    mainEntity: faqQuestions(faqItems),
  },
];

export const crisisRoomAvJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
