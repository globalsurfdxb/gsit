import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { ROBOTS, ROUTES } from "../shared/it-infrastructure-shared";
import { sdWanBranchConnectivityDubai as page } from "./data";

// Head tags and JSON-LD for /sd-wan-branch-connectivity-dubai, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the hero images and their alt text and the FAQs, stays in ./data.ts.
// The shared CyberSolutions/seo.ts (solutionMetadata, solutionJsonLd) is left for the other solution pages.

const PATH = `/${page.slug}`;
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "SD-WAN Solutions in Dubai | Branch Connectivity | GS IT";
const DESCRIPTION =
  "SD-WAN in Dubai for multi-branch businesses: WAN design, dual-link failover, MPLS and 4G/5G integration, Cisco, Fortinet, Aruba and Sophos, and managed support.";
const OG_TITLE = "SD-WAN & Branch Connectivity in Dubai | GS IT";
const OG_DESCRIPTION =
  "GS IT designs, installs and supports SD-WAN for businesses with several offices, stores or sites in Dubai, with automatic failover and central management.";
// This page keeps its banner in hero.image (desktop) and hero.mobbanner (phones); one alt for every screen
const BANNER = {
  mobbanner: page.hero.mobbanner,
  backgroundImage: page.hero.image.src,
  backgroundImageAlt: page.hero.image.alt,
};

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function sdWanBranchConnectivityDubaiMetadata(): Promise<Metadata> {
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
// Schema image: the same banner as the share image (the mobile banner, 1200 × 630, read from the file),
// on the site where the files are served
const IMAGE = `${SITE}${BANNER.mobbanner ?? BANNER.backgroundImage}`;

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. BreadcrumbList is the page's earlier block on the live domain; schemaFilter hides it and the WebPage
// "breadcrumb" field for now. The FAQPage questions follow the visible FAQ.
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
        width: 1200,
        height: 630,
        caption: BANNER.backgroundImageAlt,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "SD-WAN and Branch Connectivity Solutions in Dubai",
      serviceType: "SD-WAN design, implementation and managed support",
      description:
        "SD-WAN solution design, appliance rollout, migration, policy configuration, testing and managed support for multi-site businesses in Dubai, covering multi-site WAN design, dual-link failover, application-aware routing, encrypted overlays, central policy, branch security and performance monitoring over internet, broadband, MPLS and 4G/5G links.",
      url: URL,
      image: { "@id": `${URL}#primaryimage` },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", name: "Businesses with multiple offices, branches or sites in Dubai" },
      isRelatedTo: [
        { "@type": "Service", name: "Next-generation firewall", url: canonicalUrl(ROUTES.ngfw) },
        { "@type": "Service", name: "Switching and routing", url: canonicalUrl(ROUTES.switching) },
        { "@type": "Service", name: "Business and managed Wi-Fi", url: canonicalUrl(ROUTES.managedWifi) },
        { "@type": "Service", name: "IT AMC", url: canonicalUrl(ROUTES.itAmc) },
        { "@type": "Service", name: "Structured cabling", url: canonicalUrl(ROUTES.cabling) },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SD-WAN services",
        itemListElement: [
          "SD-WAN Assessment & Design",
          "SD-WAN Implementation & Rollout",
          "Connectivity Integration",
          "Security Integration",
          "Centralized Management",
          "Monitoring, Maintenance & Support",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Network Solutions", item: canonicalUrl(ROUTES.networkSolutions) },
        { "@type": "ListItem", position: 3, name: "SD-WAN & Branch Connectivity", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      isPartOf: { "@id": `${URL}#webpage` },
    },
  ],
  faq?.type === "faq" ? faq.items : [],
);

export const sdWanBranchConnectivityDubaiJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
