import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { ROUTES } from "../shared/it-infrastructure-shared";
import { hospitalityWifiSolutions as page } from "./data";

// Head tags and JSON-LD for /hospitality-wifi-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the hero image and its alt text and the FAQs, stays in ./data.ts.
// The shared CyberSolutions/seo.ts (solutionMetadata, solutionJsonLd) is left for the other solution pages.

const PATH = `/${page.slug}`;
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Wi-Fi for Hotels in Dubai | Hotel WiFi Solutions | GS IT";
const DESCRIPTION =
  "Wi-Fi for hotels, resorts and serviced apartments in Dubai. GS IT designs, installs and supports guest, staff and event networks. Book a survey today.";
const OG_TITLE = "Hotel Wi-Fi in Dubai: Guest, Staff and Event Networks | GS IT";
const OG_DESCRIPTION = "Guest, staff and event Wi-Fi for hotels across the UAE, planned from a site survey and supported after opening.";
// This page keeps its banner in hero.image (desktop) and hero.mobileImage (phones)
const BANNER = {
  mobbanner: page.hero.mobileImage,
  backgroundImage: page.hero.image.src,
  // Share image alt: the handoff's tag alt, which describes the mobile banner photo (the access point is on the
  // ceiling at the top right); it is also the hero's own alt
  backgroundImageAlt: page.hero.image.alt,
};
// Schema image: the page's mobile banner (960 × 425, read from the file), in place of the handoff's hotel-wifi-og.jpg
const IMAGE = `${SITE}${BANNER.mobbanner ?? BANNER.backgroundImage}`;

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function hospitalityWifiSolutionsMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(BANNER);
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

const faq = page.sections.find((s) => s.type === "faq");

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. The handoff's WebPage names its WebSite inline (no #website @id), so this page has no WebSite block.
// BreadcrumbList is the page's earlier block, unchanged; schemaFilter hides it and the WebPage "breadcrumb" field for now.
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
      primaryImageOfPage: { "@type": "ImageObject", url: IMAGE, width: 960, height: 425 },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Hospitality Wi-Fi Solutions",
      serviceType: "Hotel Wi-Fi design, installation and support",
      description: DESCRIPTION,
      url: URL,
      image: IMAGE,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", name: "Hotels, resorts and serviced apartments in the UAE" },
      isRelatedTo: [{ "@type": "Service", name: "Managed Wi-Fi", url: canonicalUrl(ROUTES.managedWifi) }],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Hospitality Wi-Fi services",
        itemListElement: [
          "Guest login and PMS link",
          "Bandwidth control",
          "Event and conference Wi-Fi",
          "Content filtering",
          "Cabling and switching",
          "Monitoring and reports",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Wi-Fi Solutions", item: `${CANONICAL_SITE}${ROUTES.wifi}` },
        { "@type": "ListItem", position: 3, name: "Hospitality Wi-Fi Solutions", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
    },
  ],
  faq?.type === "faq" ? faq.items : [],
);

export const hospitalityWifiSolutionsJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
