// SEO for /ai-video-analytics-anpr, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by ../ai-video-analytics-anpr.ts.
import type { ElvPage } from "../../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { ROBOTS } from "../shared";

export const IMG = "/assets/images/ai-video-analytics-anpr";
const TITLE = "AI Video Analytics & ANPR Cameras Dubai | GS IT";
const DESCRIPTION = "AI video analytics & ANPR cameras in Dubai: number plate recognition, intrusion alerts, people counting & forensic search on your CCTV. Book a site survey.";
export const HERO_ALT = "AI video analytics labelling each pedestrian, bag and cyclist in a city plaza";
// Share title & description from the SEO handoff (og: and twitter:)
const SHARE_TITLE = "Intelligent CCTV Analytics & Number Plate Recognition | GS IT";
const SHARE_DESCRIPTION = "Turn CCTV footage into actionable insights with GS IT's AI video analytics, ANPR, intrusion detection and intelligent vehicle monitoring solutions in Dubai.";

export const seo: ElvPage["seo"] = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogTitle: SHARE_TITLE,
  ogDescription: SHARE_DESCRIPTION,
  ogUrl: `${CANONICAL_SITE}/ai-video-analytics-anpr`,
  image: `${IMG}/ai-video-analytics-anpr-og.jpg`,
  imageWidth: 1200,
  imageHeight: 630,
  imageType: "image/jpeg",
  imageAlt: HERO_ALT,
  twitterTitle: SHARE_TITLE,
  twitterDescription: SHARE_DESCRIPTION,
};

// Schema from the SEO handoff: BreadcrumbList (hidden site-wide) and FAQPage. The FAQPage questions follow the visible FAQ.
export const jsonLd: ElvPage["jsonLd"] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE}/ai-video-analytics-anpr#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE}/`
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "CCTV Solutions",
        item: `${SITE}/cctv-solutions`
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "AI Video Analytics & ANPR",
        item: `${SITE}/ai-video-analytics-anpr`
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${CANONICAL_SITE}/ai-video-analytics-anpr#faq`,
    url: `${CANONICAL_SITE}/ai-video-analytics-anpr`,
    // mainEntity: built from the visible FAQ (elvJsonLd)
  }
];
