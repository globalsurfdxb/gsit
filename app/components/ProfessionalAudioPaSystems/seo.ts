import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { bannerData, faqData } from "./data";

// Head tags and JSON-LD for /professional-audio-pa-systems, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner and its alt text and the FAQs, stays in ./data.ts.

const PATH = "/professional-audio-pa-systems";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Professional Audio & PA Systems in Dubai | GS IT";
const DESCRIPTION =
  "Professional audio and PA systems in Dubai. GS IT designs, installs and tunes paging, background music, hall sound and meeting room audio for buildings.";
const OG_TITLE = "Professional Sound & Public Address Systems for Dubai Businesses | GS IT";
const OG_DESCRIPTION =
  "Plan a clear, well-tuned audio system with GS IT. We design and install paging, background music, sound reinforcement and meeting audio for commercial spaces.";
// Share image alt: the handoff's alt, which describes the banner photo (the banner's own, longer alt stays on the page)
const SHARE_ALT = "Event hall with a loudspeaker, digital mixing console, microphone and audio equipment rack";

// Share image: follows the banner by itself (its real size and type, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots is not set here: the handoff has no robots tag, so the page keeps the layout's value.
export async function professionalAudioPaSystemsMetadata(): Promise<Metadata> {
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
  faqData.faqData,
);

export const professionalAudioPaSystemsJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
