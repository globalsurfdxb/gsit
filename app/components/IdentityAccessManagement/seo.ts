import type { Metadata, Viewport } from "next";
import { CANONICAL_SITE, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { section } from "@/app/components/CyberServices/section";
import data from "./data";

// SEO for /identity-and-access-management-solutions: head tags and JSON-LD. Page content is in ./data.ts.
// Share image: follows the banner (bannerShareImage: the mobile banner, its real size and type, the banner alt).
// Page URLs and @ids stay on the live domain (this page no longer uses cyberJsonLd, which points them at the staging site).

const URL = `${CANONICAL_SITE}/identity-and-access-management-solutions`;
const TITLE = "Identity & Access Management Solutions Dubai | IAM, MFA & SSO | GS IT";
const DESCRIPTION =
  "IAM solutions in Dubai with MFA, SSO and Conditional Access across Entra ID and Active Directory. GS IT designs, pilots and deploys verified access since 2013.";
const OG_TITLE = "Identity & Access Management Solutions Dubai | GS IT";
const OG_DESCRIPTION = "IAM, MFA and SSO for UAE businesses: verified sign-in across cloud and on-premises systems. Book an access review.";

const shareImage = () => bannerShareImage(data.hero);

export async function identityAccessManagementMetadata(): Promise<Metadata> {
  const img = await shareImage();
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US", // as given in the handoff
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: img ? [{ ...img, secureUrl: img.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: img ? [{ url: img.url, alt: img.alt }] : undefined,
    },
  };
}

export const identityAccessManagementViewport: Viewport = { themeColor: "#114a9f" };

// Breadcrumb (hidden site-wide) and FAQPage. The business is the shared ProfessionalService block, printed by the layout.
const blocks: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
      { "@type": "ListItem", position: 2, name: "Cybersecurity", item: `${CANONICAL_SITE}/cyber-security-solutions-dubai` },
      { "@type": "ListItem", position: 3, name: "Identity & Access Management", item: URL },
    ],
  },
  {
    // mainEntity is filled from the visible FAQ by withVisibleFaq, so the two always match
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
  },
];

export async function identityAccessManagementJsonLd() {
  const faq = section(data, "ia-faq", "faq").items;
  return JSON.stringify(withVisibleFaq(blocks, faq), schemaFilter).replace(/</g, "\\u003c");
}
