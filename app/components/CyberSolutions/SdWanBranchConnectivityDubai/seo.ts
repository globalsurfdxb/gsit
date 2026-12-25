import type { Metadata } from "next";
import { CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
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

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. BreadcrumbList is the page's earlier block on the live domain; schemaFilter hides it and the WebPage
// "breadcrumb" field for now. The FAQPage questions follow the visible FAQ.
const blocks = withVisibleFaq(
  [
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
    },
  ],
  faq?.type === "faq" ? faq.items : [],
);

export const sdWanBranchConnectivityDubaiJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
