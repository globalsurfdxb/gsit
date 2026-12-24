import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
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
const NAME = "Professional Audio & PA Systems in Dubai"; // WebPage and Service name from the handoff's schema
// Share image alt: the handoff's alt, which describes the banner photo (the banner's own, longer alt stays on the page)
const SHARE_ALT = "Event hall with a loudspeaker, digital mixing console, microphone and audio equipment rack";
// Schema image: the page banner (banner.webp, 1672 × 941, read from the file), the same file on desktop and mobile
const IMAGE = `${SITE}${bannerData.mobbanner}`;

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

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. Every @id referenced below is on this page (#webpage, #service, #faq) or in the layout (#organization).
// The handoff has no WebSite or BreadcrumbList block and refers to neither, so none is added.
// The FAQPage questions follow the visible FAQ.
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: NAME,
      description: DESCRIPTION,
      inLanguage: "en-AE",
      primaryImageOfPage: { "@type": "ImageObject", url: IMAGE, caption: SHARE_ALT, width: 1672, height: 941 },
      publisher: businessRef,
      mainEntity: { "@id": `${URL}#service` },
      hasPart: { "@id": `${URL}#faq` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: NAME,
      alternateName: [
        "PA Systems Dubai",
        "Public Address System Dubai",
        "Background Music Systems Dubai",
        "Sound System Installation Dubai",
        "Professional Audio Solutions UAE",
      ],
      serviceType: "Professional audio and public address system design and installation",
      url: URL,
      description: DESCRIPTION,
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      image: IMAGE,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      isPartOf: { "@id": `${URL}#webpage` },
      inLanguage: "en-AE",
    },
  ],
  faqData.faqData,
);

export const professionalAudioPaSystemsJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
