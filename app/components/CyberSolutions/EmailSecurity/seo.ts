import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";

// SEO for /email-security: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/email-security/page.tsx joins the two.
// Share image, WebPage primaryImageOfPage and Service image come from the banner (bannerShareImage),
// and the FAQPage questions from the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/email-security`;
const TITLE = "Email Security Solutions in Dubai | Managed Protection | GS IT";
const DESCRIPTION =
  "Protect business email with GS IT in Dubai. Managed email security, phishing and BEC detection, email gateway, encryption and domain authentication.";
const OG_TITLE = "Protect Business Email from Phishing and BEC | GS IT";
const OG_DESCRIPTION =
  "GS IT configures and manages layered email protection for Microsoft 365, Google Workspace and Exchange, with anti-phishing, encryption and DLP.";

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: page.tsx takes it from the banner (bannerShareImage: real size, type and the banner alt)
    image: "/assets/images/cybersecurity/email-security/email-banner.webp",
    imageWidth: 1672,
    imageHeight: 941,
    imageAlt: "Laptop showing a protected email with blocked phishing, impersonation and suspicious message alerts",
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
        { "@type": "ListItem", position: 3, name: "Email Security", item: URL },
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
