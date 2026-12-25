import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /wifi-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const URL = canonicalUrl("/wifi-solutions"); // page URL and @ids on the live domain, same as the canonical
const TITLE = "Wi-Fi Solutions Dubai | Business Wi-Fi Installation | GS IT";
const DESCRIPTION =
  "Business Wi-Fi solutions in Dubai and across the UAE. Site survey, design, installation and managed support for offices, campuses, villas and hotels.";
const OG_TITLE = "Scalable Business Wi-Fi in Dubai, Planned from a Site Survey | GS IT";
const OG_DESCRIPTION =
  "GS IT surveys, designs, installs and supports secure Wi-Fi for offices, campuses, villas and hotels across the UAE.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt, via bannerShareImage).
// The handoff named overview1.jpeg; the site rule uses the mobile banner instead.
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function wifiSolutionsMetadata(): Promise<Metadata> {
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

// Schema image: the same banner as the share image (the mobile banner, 371 × 424, read from the file),
// on the site where the files are served
const IMAGE = `${SITE}${bannerData.mobbanner ?? bannerData.backgroundImage}`;

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. schemaFilter hides the WebPage "breadcrumb" field for now. The FAQPage questions follow the visible FAQ.
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${CANONICAL_SITE}/#website`,
        name: "GS IT",
        url: `${CANONICAL_SITE}/`,
      },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${URL}#primaryimage`,
        url: IMAGE,
        contentUrl: IMAGE,
        width: 371,
        height: 424,
        caption: bannerData.backgroundImageAlt,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Business Wi-Fi Solutions in Dubai",
      serviceType: "Business Wi-Fi survey, design, installation and support",
      description:
        "RF site survey, design, installation and support of secure, scalable business Wi-Fi networks for offices, campuses, villas and hotels in Dubai and across the UAE.",
      url: URL,
      image: { "@id": `${URL}#primaryimage` },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        name: "Businesses, campuses, hotels and villa owners in the UAE",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Wi-Fi solutions",
        itemListElement: [
          {
            name: "Managed Wi-Fi Solutions",
            description: "Remote Wi-Fi monitoring and updates for a predictable monthly fee under a single SLA.",
            path: "/managed-wifi-solutions-dubai",
          },
          {
            name: "Enterprise & Campus Wi-Fi Solutions",
            description: "Unified infrastructure for high-density traffic across large multi-floor campuses.",
            path: "/enterprise-wifi-solutions",
          },
          {
            name: "Villa & Large Home Wi-Fi Solutions",
            description: "Professional access point installation for multi-floor villas, large homes and outdoor spaces.",
            path: "/villa-wifi-solutions",
          },
          {
            name: "Hotel & Hospitality Wi-Fi Solutions",
            description: "High-density coverage for guest rooms, lobbies and events with branded portal access.",
            path: "/hospitality-wifi-solutions",
          },
        ].map(({ name, description, path }) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name, description, url: canonicalUrl(path) },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      isPartOf: { "@id": `${URL}#webpage` },
    },
  ],
  faqHeaderData.faqData,
);

export const wifiSolutionsJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
