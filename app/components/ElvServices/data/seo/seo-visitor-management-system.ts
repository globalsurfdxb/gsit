// SEO for /visitor-management-system, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by ../visitor-management-system.ts.
import type { ElvPage } from "../../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { ROBOTS } from "../shared";

export const IMG = "/assets/images/visitor-management-system";
// Schema IDs and URLs on the live domain
const LIVE = `${CANONICAL_SITE}/visitor-management-system`;
const TITLE = "Visitor Management System Dubai | Check-In Kiosks | GS IT";
const DESCRIPTION =
  "Visitor management systems in Dubai with Emirates ID reading, QR pre-registration, visitor badges & access control links. Book a site survey with GS IT.";
const OG_TITLE = "Smarter Visitor Check-In and Reception Management | GS IT";
const OG_DESCRIPTION =
  "Simplify visitor registration, Emirates ID verification, digital badges and secure building access with GS IT's visitor management solutions in Dubai.";
export const HERO_ALT = "Business visitors walking through a bright office building lobby";

export const seo: ElvPage["seo"] = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogTitle: OG_TITLE,
  ogDescription: OG_DESCRIPTION,
  ogUrl: LIVE,
  image: `${IMG}/visitor-management-system-og.jpg`,
  imageWidth: 1200,
  imageHeight: 630,
  imageType: "image/jpeg",
  imageAlt: HERO_ALT,
  twitterTitle: OG_TITLE,
  twitterDescription: OG_DESCRIPTION,
};

export const jsonLd: ElvPage["jsonLd"] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${LIVE}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
      { "@type": "ListItem", position: 2, name: "ELV Solutions", item: `${CANONICAL_SITE}/elv-company-in-dubai` },
      { "@type": "ListItem", position: 3, name: "Visitor Management Systems", item: LIVE },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${LIVE}#faq`,
    // mainEntity: built from the visible FAQ (elvJsonLd), all 10 questions
  },
];
