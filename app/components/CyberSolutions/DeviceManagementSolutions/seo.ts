import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";

// SEO for /device-management-solutions: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/device-management-solutions/page.tsx joins the two.
// Share image, WebPage primaryImageOfPage and Service image come from the banner (bannerShareImage: the mobile banner),
// and the FAQPage questions from the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/device-management-solutions`;
const TITLE = "Mobile Device Management Dubai | MDM & UEM Solutions | GS IT";
const DESCRIPTION =
  "GS IT provides mobile device management in Dubai: MDM & UEM solutions for Android, iOS, Windows & Mac, with enrollment, app & compliance management.";
const OG_TITLE = "Manage Business Devices from One Console | GS IT";
const OG_DESCRIPTION =
  "Plan and deploy MDM and UEM for corporate and BYOD devices in Dubai, with centralized enrollment, applications, configurations and compliance policies.";

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: page.tsx takes it from the banner (bannerShareImage: mobile banner, real size and type, banner alt)
    image: "/assets/images/cybersecurity/device-management-solutions/mdm-mob-banner.jpeg",
    imageWidth: 920,
    imageHeight: 765,
    imageAlt: "Hands holding a smartphone above an open laptop keyboard",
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
        { "@type": "ListItem", position: 2, name: "Cybersecurity", item: `${CANONICAL_SITE}/cyber-security-solutions-dubai` },
        { "@type": "ListItem", position: 3, name: "Mobile Device Management", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
  ],
};
