import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /enterprise-wifi-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const URL = canonicalUrl("/enterprise-wifi-solutions"); // page URL and @ids on the live domain, same as the canonical
const TITLE = "Enterprise & Campus Wi-Fi Solutions in Dubai | GS IT";
const DESCRIPTION =
  "GS IT surveys, designs and installs enterprise and campus Wi-Fi for multi-building sites across Dubai and the UAE, with cabling and wireless under one contract.";
const OG_TITLE = "Enterprise & Campus Wi-Fi for Multi-Building Sites in the UAE | GS IT";
const OG_DESCRIPTION =
  "Survey-led Wi-Fi 6, 6E and 7 networks for campuses, hospitals, hotels and industrial sites. Book a complimentary site walkthrough with GS IT.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function enterpriseWifiSolutionsMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots("index, follow, max-image-preview:large"),
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// Page schema: FAQPage only, its questions follow the visible FAQ. The ProfessionalService block is printed
// site-wide by the shared layout (common/BusinessJsonLd.tsx).
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
  ],
  faqHeaderData.faqData,
);

export const enterpriseWifiSolutionsJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
