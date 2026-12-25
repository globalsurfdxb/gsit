import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /iptv-dubai, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner and its alt text and the FAQs, stays in ./data.ts.

const PATH = "/iptv-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "IPTV Solutions in Dubai | Enterprise IPTV Provider | GS IT";
const DESCRIPTION =
  "GS IT designs, installs and supports enterprise IPTV systems in Dubai for hotels, hospitals and marine properties, with live TV and centralized content.";
const OG_TITLE = "Enterprise IPTV Systems for Hotels, Hospitals & Fleets | GS IT";
const OG_DESCRIPTION =
  "Centralize live channels, on-demand video and guest services with GS IT’s property-wide IPTV design, integration and maintenance in the UAE.";
// Share image alt: the banner's alt (backgroundImageAlt). The handoff's tags give "Two children watching a wall-mounted
// television in a hotel room", which describes main.jpeg (the licensing section photo), not the mobile banner shown.
const SHARE_ALT = bannerData.backgroundImageAlt;

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots is not set here: the handoff has no robots tag, so the page keeps the layout's value.
export async function iptvDubaiMetadata(): Promise<Metadata> {
  const banner = await bannerShareImage(bannerData);
  const shareImage = banner && { ...banner, alt: SHARE_ALT };
  return {
    title: TITLE,
    description: DESCRIPTION,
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
      url: URL,
      inLanguage: "en-AE",
    },
  ],
  faqHeaderData.faqData,
);

export const iptvDubaiJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
