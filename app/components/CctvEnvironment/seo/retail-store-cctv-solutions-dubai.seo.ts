import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { data } from "../data/retail-store-cctv-solutions-dubai";

// Head tags and JSON-LD for /retail-store-cctv-solutions-dubai, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner alt text and the FAQs, stays in ../data/retail-store-cctv-solutions-dubai.ts.

const PATH = "/retail-store-cctv-solutions-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Retail Store CCTV Installation in Dubai | GS IT";
const DESCRIPTION = "Retail CCTV installation in Dubai for shops, supermarkets and chains, with POS integration, video analytics and remote viewing across multiple branches.";
const OG_TITLE = "Retail Store CCTV in Dubai: POS-Integrated Surveillance | GS IT";
const OG_DESCRIPTION = "Plan, install and upgrade CCTV for supermarkets, shops and retail chains in Dubai, with POS integration, retail analytics, multi-store remote viewing and SIRA approval support.";
const CRUMB = "Retail Store CCTV"; // breadcrumb label of this page
// Share and schema image: this page has no separate mobile banner (desktop and mobile both use the hero .webp), so the
// handoff sets the same photo as a JPG directly (1237 × 620, read from the file) instead of bannerShareImage.
// The handoff's tag list has no og:image:secure_url, so none is set.
const IMAGE = {
  url: `${SITE}/assets/images/cctv-retail-store/retail-store-cctv-dubai-hero.jpg`,
  type: "image/jpeg",
  width: 1237,
  height: 620,
  alt: "Supermarket aisle with stocked shelves, a retail space protected by store CCTV",
};

export const retailStoreCctvMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_AE",
    url: URL,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@gsituae",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [{ url: IMAGE.url, alt: IMAGE.alt }],
  },
};

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. The handoff's WebPage doesn't refer to a #website @id, so this page has no WebSite block.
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
      inLanguage: "en",
      publisher: businessRef,
      primaryImageOfPage: { "@type": "ImageObject", url: IMAGE.url, width: IMAGE.width, height: IMAGE.height },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      mainEntity: { "@id": `${URL}#service` },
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
      name: "Retail Store CCTV Solutions in Dubai",
      serviceType: "Retail store CCTV installation",
      description:
        "SPC drawings and camera planning, supply and installation, POS-integrated surveillance, retail analytics, remote multi-store access, SIRA approval support and maintenance for retail stores in Dubai.",
      url: URL,
      image: IMAGE.url,
      provider: businessRef,
      areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      audience: { "@type": "BusinessAudience", name: "Retailers and store owners in Dubai" },
      isRelatedTo: [
        { "@type": "Service", name: "CCTV Solutions and Installation in Dubai", url: canonicalUrl("/cctv-solutions") },
        { "@type": "Service", name: "CCTV AMC services", url: canonicalUrl("/cctv-amc-services-dubai") },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${CRUMB} services`,
        itemListElement: [
          "SPC Drawings & Camera Plan",
          "Supply & Installation",
          "Recording & Remote Access",
          "Upgrade Existing Systems",
          "SIRA Approval Support",
          "Maintenance & 24/7 Support",
          "POS-integrated surveillance",
          "Retail video analytics",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", "@id": `${URL}#faq` },
  ],
  data.faq.faqData,
);

export const retailStoreCctvJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
