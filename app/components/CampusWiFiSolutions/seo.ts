import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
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

// Schema image: the same banner as the share image (the mobile banner, 1300 × 1530, read from the file),
// on the site where the files are served
const IMAGE = `${SITE}${bannerData.mobbanner ?? bannerData.backgroundImage}`;

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. The handoff gives no BreadcrumbList; schemaFilter hides the WebPage "breadcrumb" field for now.
// The FAQPage questions follow the visible FAQ.
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      inLanguage: "en",
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${URL}#primaryimage`,
        url: IMAGE,
        contentUrl: IMAGE,
        width: 1300,
        height: 1530,
        caption: bannerData.backgroundImageAlt,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Enterprise and Campus Wi-Fi Solutions in Dubai",
      serviceType: "Enterprise and campus Wi-Fi design, installation and management",
      description:
        "Survey-led design, installation and handover of Wi-Fi 6, 6E and 7 networks for multi-building enterprise and campus sites across Dubai and the UAE, with cabling and wireless delivered under one contract.",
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
        name: "Organizations running large multi-building sites in the UAE, such as campuses, hospitals, hotels, warehouses and business parks",
      },
      isRelatedTo: [
        { "@type": "Service", name: "Managed Wi-Fi solutions", url: canonicalUrl("/managed-wifi-solutions-dubai") },
        { "@type": "Service", name: "Wi-Fi solutions", url: canonicalUrl("/wifi-solutions") },
        { "@type": "Service", name: "Structured cabling", url: canonicalUrl("/structured-cabling-company") },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Enterprise and campus Wi-Fi services",
        itemListElement: [
          "Campus Wi-Fi Network Design",
          "Outdoor & Perimeter Coverage",
          "Controller & Cloud Setup",
          "Multi-Building Interconnectivity",
          "Secure Access Configuration",
          "Managed Wi-Fi Solutions",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      isPartOf: { "@id": `${URL}#webpage` },
    },
  ],
  faqHeaderData.faqData,
);

export const enterpriseWifiSolutionsJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
