import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { data } from "../data/warehouse-cctv-surveillance-system";

// Head tags and JSON-LD for /warehouse-cctv-surveillance-system, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner and its alt text and the FAQs, stays in ../data/warehouse-cctv-surveillance-system.ts.

const PATH = "/warehouse-cctv-surveillance-system";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Warehouse CCTV Systems & Installation in Dubai | GS IT";
const DESCRIPTION = "Warehouse CCTV installation in Dubai for gates, yards, loading bays and racking aisles, with site surveys, SIRA-compliant design and maintenance support.";
const OG_TITLE = "Warehouse CCTV for Gates, Yards & Loading Bays | GS IT";
const OG_DESCRIPTION = "GS IT plans and installs warehouse CCTV in Dubai, providing tailored camera coverage for loading bays, racking aisles, gates and outdoor areas.";
const CRUMB = "Warehouse CCTV"; // breadcrumb label of this page
// Share image alt: the handoff's share alt, which differs from the banner's own alt text (backgroundImageAlt in the data file)
const SHARE_ALT = "Racking aisles stacked with boxed stock in a large warehouse";
// Schema image: the page's mobile banner (920 × 765, read from the file)
const IMAGE = `${SITE}/assets/images/cctv-warehouse/warehouse-cctv-systems-dubai-mob-banner.jpeg`;

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage), with the
// share alt above. Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function warehouseCctvMetadata(): Promise<Metadata> {
  const banner = await bannerShareImage(data.banner);
  const shareImage = banner && { ...banner, alt: SHARE_ALT };
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US", // this page's handoff asks for en_US
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined,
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

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. The handoff's WebPage has no isPartOf (#website), so this page has no WebSite block.
// The FAQPage questions follow the visible FAQ. BreadcrumbList is kept and hidden site-wide by schemaFilter.
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", url: IMAGE, width: 920, height: 765 },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "CCTV Solutions", item: `${CANONICAL_SITE}/cctv-solutions` },
        { "@type": "ListItem", position: 3, name: CRUMB, item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Warehouse CCTV Systems in Dubai",
      serviceType: "Warehouse CCTV installation",
      description:
        "Site survey and camera plan, supply and installation, recording and remote viewing, upgrades and SIRA-approved CCTV systems for warehouses in Dubai.",
      url: URL,
      image: IMAGE,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      audience: { "@type": "BusinessAudience", name: "Warehouse and logistics operators in Dubai" },
      isRelatedTo: [
        { "@type": "Service", name: "CCTV Solutions and Installation in Dubai", url: canonicalUrl("/cctv-solutions") },
        { "@type": "Service", name: "CCTV AMC services", url: canonicalUrl("/cctv-amc-services-dubai") },
        { "@type": "Service", name: "Warehouse cabling", url: canonicalUrl("/warehouse-cabling") },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${CRUMB} services`,
        itemListElement: [
          "Site Survey & Camera Plan",
          "Supply & Installation",
          "Recording, Storage & Remote Viewing",
          "Upgrade or Expand an Existing System",
          "SIRA-Approved Systems",
          "Maintenance after Handover",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", "@id": `${URL}#faq` },
  ],
  data.faq.faqData,
);

export const warehouseCctvJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
