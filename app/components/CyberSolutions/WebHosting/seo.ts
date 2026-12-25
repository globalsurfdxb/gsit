import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { ROBOTS } from "../shared/it-infrastructure-shared";

// SEO for /web-hosting: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/web-hosting/page.tsx joins the two.
// Share image, WebPage primaryImageOfPage and Service image come from the banner (bannerShareImage: no mobile banner,
// so the desktop banner), and the FAQPage questions from the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/web-hosting`;
const TITLE = "Web Hosting in Dubai | Managed, Cloud & VPS Hosting | GS IT";
const DESCRIPTION =
  "Managed web hosting in Dubai and across the UAE. GS IT plans, migrates and supports shared, VPS, dedicated and cloud hosting for business websites.";
const OG_TITLE = "Web Hosting in Dubai | GS IT";
const OG_DESCRIPTION = "Fast, protected hosting for business websites, with migration and ongoing support from GS IT engineers in the UAE.";

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: page.tsx takes it from the banner (bannerShareImage: real size and type, banner alt)
    image: "/assets/images/web-hosting/web-hosting-hero.webp",
    imageWidth: 1926,
    imageHeight: 817,
    imageType: "image/webp",
    imageAlt: "IT engineer reviewing website server performance on a monitor beside a glass-walled server room",
    twitterSite: "@gsituae",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  // Schema from the SEO handoff. The ProfessionalService block is printed site-wide by the shared layout
  // (common/BusinessJsonLd.tsx); these point at it with businessRef.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cloud & AI", item: `${CANONICAL_SITE}/cloud-and-ai-solutions` },
        { "@type": "ListItem", position: 3, name: "Web Hosting", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
