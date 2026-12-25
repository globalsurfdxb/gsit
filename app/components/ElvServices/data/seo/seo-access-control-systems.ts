// SEO for /access-control-systems, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by ../access-control-systems.ts.
import type { ElvPage } from "../../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { ROBOTS } from "../shared";

export const IMG = "/assets/images/access-control-systems";
// Schema IDs and URLs on the live domain
const LIVE = `${CANONICAL_SITE}/access-control-systems`;
const TITLE = "Access Control Systems Dubai | Secure Your Premises | GS IT";
const DESCRIPTION =
  "Access control systems in Dubai for doors, gates & lifts. GS IT surveys, designs & installs card, biometric & ANPR entry. Book a site survey.";
const OG_TITLE = "Advanced Access Control Solutions in Dubai";
const OG_DESCRIPTION = "Ensure authorized entry and enhanced security with access control systems tailored to meet your unique requirements.";
export const HERO_ALT = "Access card tapped on a turnstile reader that lights up green";

export const seo: ElvPage["seo"] = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogTitle: OG_TITLE,
  ogDescription: OG_DESCRIPTION,
  ogUrl: LIVE,
  // Share image: replaced in page.tsx by the mobile banner (bannerShareImage); kept as the fallback
  image: `${IMG}/access-control-systems-og.jpg`,
  imageWidth: 920,
  imageHeight: 765,
  imageAlt: HERO_ALT,
  twitterTitle: OG_TITLE,
  twitterDescription: OG_DESCRIPTION,
};

// Schema from the SEO handoff: BreadcrumbList (hidden site-wide) and FAQPage. The FAQPage questions follow the visible FAQ.
export const jsonLd: ElvPage["jsonLd"] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${LIVE}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
      { "@type": "ListItem", position: 2, name: "ELV Solutions", item: `${CANONICAL_SITE}/elv-company-in-dubai` },
      { "@type": "ListItem", position: 3, name: "Access Control Systems", item: LIVE },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${LIVE}#faq`,
    // mainEntity: built from the visible FAQ (elvJsonLd), all 10 questions
  },
];
