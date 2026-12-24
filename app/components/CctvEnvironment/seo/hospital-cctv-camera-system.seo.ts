import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { data } from "../data/hospital-cctv-camera-system";

// Head tags and JSON-LD for /hospital-cctv-camera-system, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner and its alt text and the FAQs, stays in ../data/hospital-cctv-camera-system.ts.

const PATH = "/hospital-cctv-camera-system";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Hospital & Clinic CCTV Systems in Dubai | GS IT";
const DESCRIPTION = "Hospital and clinic CCTV installation in Dubai, with privacy-conscious camera placement, restricted footage access, central monitoring and support.";
const OG_TITLE = "Hospital CCTV in Dubai: Privacy-Conscious Surveillance | GS IT";
const OG_DESCRIPTION = "GS IT plans CCTV for hospitals and clinics around patient privacy, with controlled access to recorded footage and centralized monitoring.";
const CRUMB = "Hospital CCTV"; // breadcrumb label of this page
// Share image alt: the handoff's share alt (the same text as the banner's backgroundImageAlt)
const SHARE_ALT = "Doctor and nurse talking at a hospital reception with a ceiling CCTV camera and a patient in a wheelchair";
// Schema image: the page's mobile banner (920 × 765, read from the file). The handoff's cells name the hero .jpg;
// schema images follow the mobile banner, as the share image does.
const IMAGE = `${SITE}/assets/images/cctv-hospital/hospital-cctv-system-dubai-mob-banner.jpeg`;

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage), with the
// share alt above. Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function hospitalCctvMetadata(): Promise<Metadata> {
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
      name: "Hospital CCTV Solutions in Dubai",
      serviceType: "Hospital and clinic CCTV installation",
      description:
        "Site survey and risk assessment, SIRA-compliant design and installation, healthcare-grade cameras, central monitoring, encrypted storage, access control integration and maintenance for hospitals, clinics, pharmacies and labs in Dubai.",
      url: URL,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      image: IMAGE,
      provider: businessRef,
      areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      audience: { "@type": "BusinessAudience", name: "Hospital, clinic and pharmacy operators in Dubai" },
      isRelatedTo: [
        { "@type": "Service", name: "CCTV Solutions and Installation in Dubai", url: canonicalUrl("/cctv-solutions") },
        { "@type": "Service", name: "CCTV AMC services", url: canonicalUrl("/cctv-amc-services-dubai") },
        { "@type": "Service", name: "Access control systems", url: canonicalUrl("/access-control-systems") },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${CRUMB} services`,
        itemListElement: [
          "Site Survey & Risk Assessment",
          "SIRA-Compliant Design & Installation",
          "Healthcare-Grade Cameras",
          "Central Monitoring & Analytics",
          "Encrypted Storage & Remote Access",
          "Access Control Integration",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", "@id": `${URL}#faq` },
  ],
  data.faq.faqData,
);

export const hospitalCctvJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
