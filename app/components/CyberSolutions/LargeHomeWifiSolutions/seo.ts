import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { ROBOTS, ROUTES } from "../shared/it-infrastructure-shared";
import { largeHomeWifiSolutions as page } from "./data";

// Head tags and JSON-LD for /villa-wifi-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the hero image and its alt text and the FAQs, stays in ./data.ts.
// The shared CyberSolutions/seo.ts (solutionMetadata, solutionJsonLd) is left for the other solution pages.

const PATH = `/${page.slug}`;
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Large Home & Villa Wi-Fi Solutions in Dubai | GS IT";
const DESCRIPTION =
  "GS IT designs and installs Wi-Fi for large homes in Dubai: survey-led access point layouts, Cat6A cabling and weather-rated outdoor units under one contract.";
const OG_TITLE = "Large Home Wi-Fi Solutions for Multi-Floor Houses and Estates | GS IT";
const OG_DESCRIPTION = "Survey-led Wi-Fi design, cabling and access point setup for large homes across the UAE.";
// This page has no mobile banner, so the share image is the desktop banner (hero.image). One alt for every
// screen: the hero's own alt, which describes the photo (same as the handoff's schema caption).
const BANNER = {
  mobbanner: page.hero.mobileImage,
  backgroundImage: page.hero.image.src,
  backgroundImageAlt: page.hero.image.alt,
};

// Share image: follows the banner by itself (its real size and type, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function largeHomeWifiSolutionsMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(BANNER);
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots(ROBOTS),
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

const faq = page.sections.find((s) => s.type === "faq");
// Schema image: the same banner as the share image, on the site where the files are served
const IMAGE = `${SITE}${BANNER.mobbanner ?? BANNER.backgroundImage}`;

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. The handoff's WebPage names its WebSite inline (no #website @id), so this page has no WebSite block.
// BreadcrumbList is the page's earlier block on the live domain; schemaFilter hides it and the WebPage "breadcrumb" field for now.
// The FAQPage questions follow the visible FAQ.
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
      isPartOf: { "@type": "WebSite", name: "GS IT", url: `${CANONICAL_SITE}/` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: IMAGE,
        width: page.hero.image.width,
        height: page.hero.image.height,
        caption: BANNER.backgroundImageAlt,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Large Home & Villa Wi-Fi Solutions",
      serviceType: "Wi-Fi design and installation for large homes, villas and estates",
      description:
        "Survey-led Wi-Fi design, Cat6A cabling, access point installation and outdoor coverage for multi-floor homes and estates in the UAE.",
      url: URL,
      image: IMAGE,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "Audience", audienceType: "Owners of villas and large homes in the UAE" },
      isRelatedTo: [
        { "@type": "Service", name: "Villa cabling", url: canonicalUrl("/villa-cabling") },
        { "@type": "Service", name: "Managed Wi-Fi", url: canonicalUrl(ROUTES.managedWifi) },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Large home Wi-Fi services",
        itemListElement: [
          "Wired backhaul and cabling",
          "Multi-floor and solid wall coverage",
          "Wi-Fi 6E and Wi-Fi 7 hardware",
          "Smart home and IoT network isolation",
          "Outdoor and estate grounds coverage",
          "Network security controls and guest isolation",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Wi-Fi Solutions", item: `${CANONICAL_SITE}${ROUTES.wifi}` },
        { "@type": "ListItem", position: 3, name: "Large Home Wi-Fi Solutions", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      isPartOf: { "@id": `${URL}#webpage` },
    },
  ],
  faq?.type === "faq" ? faq.items : [],
);

export const largeHomeWifiSolutionsJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
