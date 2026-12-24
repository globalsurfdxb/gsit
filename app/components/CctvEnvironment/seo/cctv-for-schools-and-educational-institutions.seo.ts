import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { data } from "../data/cctv-for-schools-and-educational-institutions";

// Head tags and JSON-LD for /cctv-for-schools-and-educational-institutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner alt text and the FAQs, stays in ../data/cctv-for-schools-and-educational-institutions.ts.

const PATH = "/cctv-for-schools-and-educational-institutions";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "CCTV for Schools in Dubai | Campus Security | GS IT";
const DESCRIPTION = "CCTV systems for schools, nurseries, colleges and universities in Dubai, with campus-wide coverage, privacy-conscious camera placement and remote monitoring.";
const OG_TITLE = "School CCTV for Safer Educational Campuses in Dubai | GS IT";
const OG_DESCRIPTION = "Protect students, staff and school facilities with carefully planned CCTV coverage, secure footage access and ongoing technical support.";
const CRUMB = "School CCTV"; // breadcrumb label of this page
// Share and schema image: this page has no separate mobile banner (desktop and mobile both use the hero .webp), so the
// handoff sets the same photo as a JPG directly (960 × 430, read from the file) instead of bannerShareImage.
// The handoff's tag list has no og:image:secure_url, so none is set.
const IMAGE = {
  url: `${SITE}/assets/images/cctv-schools/school-cctv-system-dubai-hero.jpg`,
  type: "image/jpeg",
  width: 960,
  height: 430,
  alt: "School campus buildings and courtyard surrounded by trees",
};

export const schoolsCctvMetadata: Metadata = {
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
// with businessRef. The handoff's WebPage names its WebSite inline (no #website @id), so this page has no WebSite block.
// The FAQPage questions follow the visible FAQ. BreadcrumbList is kept and hidden site-wide by schemaFilter.
// The Service's "Access control systems" item keeps the sheet's /elv-company-in-dubai, as on the residential page.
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
      primaryImageOfPage: { "@type": "ImageObject", url: IMAGE.url, width: IMAGE.width, height: IMAGE.height },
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
      name: "CCTV for Educational Institutions in Dubai",
      serviceType: "School and campus CCTV installation",
      description:
        "Campus survey, SIRA-compliant design and installation, classroom, corridor, gate and boundary cameras, AI alerts, encrypted storage, access control and PA integration, and maintenance for nurseries, schools, colleges, universities and training centers in Dubai.",
      url: URL,
      image: IMAGE.url,
      provider: businessRef,
      areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      audience: { "@type": "EducationalAudience", name: "Schools, nurseries, colleges and universities in Dubai" },
      isRelatedTo: [
        { "@type": "Service", name: "CCTV Solutions and Installation in Dubai", url: canonicalUrl("/cctv-solutions") },
        { "@type": "Service", name: "CCTV AMC services", url: canonicalUrl("/cctv-amc-services-dubai") },
        { "@type": "Service", name: "Access control systems", url: canonicalUrl("/elv-company-in-dubai") },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${CRUMB} services`,
        itemListElement: [
          "Campus Survey & SIRA-Compliant Design",
          "Classroom, Corridor & Hall Cameras",
          "Gate, Grounds & Boundary Security",
          "AI Alerts & Multi-Camera Dashboard",
          "Secure Storage & Encrypted Access",
          "Access Control & PA Integration",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", "@id": `${URL}#faq` },
  ],
  data.faq.faqData,
);

export const schoolsCctvJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
