import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /digital-signage-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner and its alt text and the FAQs, stays in ./data.ts.

const PATH = "/digital-signage-solutions";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Digital Signage Solutions Dubai | Display & CMS | GS IT";
const DESCRIPTION =
  "GS IT designs, supplies, installs and supports digital signage in Dubai, including commercial display screens, media players, kiosks and centralized CMS.";
const OG_TITLE = "Smart Commercial Displays & Digital Signage Systems | GS IT";
const OG_DESCRIPTION =
  "Manage digital displays, interactive kiosks and multi-site content with GS IT’s signage design, installation, CMS integration and support in Dubai.";
const NAME = "Digital Signage Solutions in Dubai"; // WebPage and Service name from the handoff's schema
// Share image alt: the handoff's tag alt, which describes the mobile banner photo; it is also the banner's alt (backgroundImageAlt)
const SHARE_ALT = bannerData.backgroundImageAlt;
// Schema image: the page's mobile banner (1024 × 1536, read from the file), in place of the handoff's banner.jpg
const IMAGE = `${SITE}${bannerData.mobbanner}`;

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots is not set here: the handoff has no robots tag, so the page keeps the layout's value.
export async function digitalSignageSolutionsMetadata(): Promise<Metadata> {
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
      primaryImageOfPage: { "@type": "ImageObject", url: IMAGE, caption: SHARE_ALT, width: 1024, height: 1536 },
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
        "Digital Signage Solutions Dubai",
        "Digital Signage Company Dubai",
        "Digital Display Systems Dubai",
        "Digital Signage Installation Dubai",
      ],
      serviceType:
        "Commercial digital signage design, supply, installation, content management integration and maintenance",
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
  faqHeaderData.faqData,
);

export const digitalSignageSolutionsJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
