import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { businessRef } from "@/app/components/common/businessSchema";
import { faqQuestions } from "@/app/components/common/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { data } from "./data";

// Head tags and JSON-LD for /network-solutions, from the approved page design (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner alt text and the FAQs, stays in ./data.ts.

const PATH = "/network-solutions";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Network Solutions Company in Dubai | GS IT";
const DESCRIPTION =
  "GS IT is a network solutions provider in Dubai for business and enterprise networking: switching, routing, Wi-Fi, SD-WAN and VPN. Book an assessment.";
// og:description from the design; the design has no twitter:title or twitter:description, so they repeat the og values
const SHARE_DESCRIPTION = "Switching, routing, Wi-Fi, SD-WAN, VPN and monitoring, designed and supported by one team.";

// Share image: the mobile banner, with its real size and type and the banner alt.
// The design's og:image (switching-routing-cta.webp) is not used: the site's rule is the page's mobile banner.
export async function networkSolutionsMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(data.bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      url: URL,
      title: TITLE,
      description: SHARE_DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: SHARE_DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// The design's Service and BreadcrumbList blocks, plus a FAQPage built from the visible FAQ (the design has none).
// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); the Service
// points to it with businessRef. BreadcrumbList is left out when printed while breadcrumb schema is off (schemaFilter).
const blocks = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${URL}#service`,
    name: "Network Solutions in Dubai",
    serviceType: "Business network design, installation and support",
    url: URL,
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
      { "@type": "ListItem", position: 2, name: "IT Infrastructure", item: canonicalUrl("/it-infrastructure") },
      { "@type": "ListItem", position: 3, name: "Network Solutions", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    mainEntity: faqQuestions(data.faqData),
  },
];

export const networkSolutionsJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
