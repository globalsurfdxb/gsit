import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { data } from "../data/residential-building-cctv-system";

// Head tags and JSON-LD for /residential-building-cctv-system, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner and its alt text and the FAQs, stays in ../data/residential-building-cctv-system.ts.

const PATH = "/residential-building-cctv-system";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Residential Building CCTV Installation in Dubai | GS IT";
const DESCRIPTION = "CCTV for apartment buildings, villa compounds and gated communities in Dubai. Secure shared areas with camera installation and ongoing maintenance.";
const OG_TITLE = "Residential Building CCTV for Apartment Towers and Communities | GS IT";
const OG_DESCRIPTION = "GS IT plans, installs and maintains SIRA-compliant CCTV for the shared areas of apartment towers, villa compounds and gated communities in Dubai.";
const CRUMB = "Residential Building CCTV"; // breadcrumb label of this page
// Share image alt: the handoff's share alt (set here, not taken from the banner's backgroundImageAlt)
const SHARE_ALT = "Dome security camera on a pillar in a residential building basement car park";
// Schema image: the page's mobile banner (920 × 765, read from the file)
const IMAGE = `${SITE}/assets/images/cctv-residential-building/residential-building-cctv-dubai-mob-banner.jpeg`;

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage), with the
// share alt above. Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function residentialBuildingCctvMetadata(): Promise<Metadata> {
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
      locale: "en_AE", // this page's handoff asks for en_AE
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
// with businessRef. The handoff's WebPage names its WebSite inline (no #website @id), so this page has no WebSite block.
// The FAQPage questions follow the visible FAQ. BreadcrumbList is kept and hidden site-wide by schemaFilter.
// The Service's "Access control systems" item keeps the sheet's /elv-company-in-dubai, as decided for this page.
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
      primaryImageOfPage: { "@type": "ImageObject", url: IMAGE, width: 920, height: 765 },
      isPartOf: { "@type": "WebSite", name: "GS IT", url: `${CANONICAL_SITE}/` },
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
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
      name: "Residential Building CCTV Systems in Dubai",
      serviceType: "Residential building CCTV installation",
      description:
        "Site survey, SIRA-compliant design and installation, cameras for shared areas, 31-day recording, smart alerts, intercom, access control and alarm integration, and AMC for apartment towers, villa compounds, gated communities and mixed-use buildings in Dubai.",
      url: URL,
      image: IMAGE,
      provider: businessRef,
      areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      audience: { "@type": "BusinessAudience", name: "Building owners, owners' associations and property managers in Dubai" },
      isRelatedTo: [
        { "@type": "Service", name: "CCTV Solutions and Installation in Dubai", url: canonicalUrl("/cctv-solutions") },
        { "@type": "Service", name: "CCTV AMC services", url: canonicalUrl("/cctv-amc-services-dubai") },
        { "@type": "Service", name: "Access control systems", url: canonicalUrl("/elv-company-in-dubai") },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${CRUMB} services`,
        itemListElement: [
          "Site Survey & SIRA-Compliant Design",
          "Cameras for Every Shared Area",
          "Recording & Storage",
          "Smart Alerts & Mobile Viewing",
          "Intercom, Access Control & Alarm Integration",
          "Maintenance & AMC",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", "@id": `${URL}#faq` },
  ],
  data.faq.faqData,
);

export const residentialBuildingCctvJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
