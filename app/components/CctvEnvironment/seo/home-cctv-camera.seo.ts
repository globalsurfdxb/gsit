import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { data } from "../data/home-cctv-camera";

// Head tags and JSON-LD for /home-cctv-camera, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner and its alt text and the FAQs, stays in ../data/home-cctv-camera.ts.

const PATH = "/home-cctv-camera";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Home & Villa CCTV Camera Installation in Dubai | GS IT";
// The handoff gives no new meta description, so this is the page's existing one
const DESCRIPTION = "Villa & home CCTV installation in Dubai: wired or Wi-Fi security cameras for villas, townhouses and apartments, with night vision and live view on your phone.";
const OG_TITLE = "Villa & Home CCTV Installation in Dubai | GS IT";
const OG_DESCRIPTION = "Plan, install and support CCTV for your villa, townhouse or apartment in Dubai, with a home survey, a clear camera plan and live view on your phone.";
const CRUMB = "Villa & Home CCTV"; // breadcrumb label of this page
// Share image alt: the handoff's share alt (the same text as the banner's backgroundImageAlt)
const SHARE_ALT = "Dome security camera on a villa wall beside a palm tree and a garden gate";
// Schema image: the page's mobile banner (920 × 765, read from the file). The handoff's cells name the hero .jpg;
// schema images follow the mobile banner, as the share image does.
const IMAGE = `${SITE}/assets/images/cctv-home/villa-home-cctv-camera-dubai-mob-banner.jpeg`;

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage), with the
// share alt above. Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function homeCctvMetadata(): Promise<Metadata> {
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
      locale: "en_AE",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      // The handoff's tag list has no og:image:secure_url, so none is set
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

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. The handoff's WebPage names its WebSite inline (no #website @id), so this page has no WebSite block.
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
      isPartOf: { "@type": "WebSite", name: "GS IT", url: `${CANONICAL_SITE}/` },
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
      name: "Villa and Home CCTV Installation in Dubai",
      serviceType: "Home and villa CCTV installation",
      description:
        "Home survey, indoor and outdoor cameras, wired or Wi-Fi installation, mobile viewing and alerts, NVR or cloud recording, smart home and intercom integration, and maintenance for villas, townhouses and apartments in Dubai.",
      url: URL,
      image: IMAGE,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      audience: { "@type": "Audience", audienceType: "Homeowners and tenants in Dubai" },
      isRelatedTo: [
        { "@type": "Service", name: "CCTV Solutions and Installation in Dubai", url: canonicalUrl("/cctv-solutions") },
        { "@type": "Service", name: "Residential building CCTV", url: canonicalUrl("/residential-building-cctv-system") },
        { "@type": "Service", name: "Outdoor and perimeter CCTV", url: canonicalUrl("/outdoor-cctv-camera-setup-dubai") },
        { "@type": "Service", name: "CCTV cabling", url: canonicalUrl("/cctv-cabling") },
        { "@type": "Service", name: "CCTV AMC services", url: canonicalUrl("/cctv-amc-services-dubai") },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${CRUMB} services`,
        itemListElement: [
          "Home Survey & Camera Plan",
          "Indoor & Outdoor Cameras",
          "Wired or Wi-Fi Installation",
          "Mobile App, Alerts & Perimeter Zoning",
          "Recording: NVR or Cloud",
          "Smart Home & Intercom Integration",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", "@id": `${URL}#faq` },
  ],
  data.faq.faqData,
);

export const homeCctvJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
