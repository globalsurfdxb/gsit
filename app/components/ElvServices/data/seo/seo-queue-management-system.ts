// SEO for /queue-management-system, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by ../queue-management-system.ts.
import type { ElvPage } from "../../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { ROBOTS } from "../shared";

export const IMG = "/assets/images/queue-management-system";
// Schema IDs and URLs on the live domain
const LIVE = `${CANONICAL_SITE}/queue-management-system`;
const TITLE = "Queue Management System Dubai | Ticket Kiosks | GS IT";
const DESCRIPTION =
  "Queue management systems in Dubai: ticket kiosks, virtual queuing, calling displays & wait-time reports for service centers. Book a site survey with GS IT.";
const OG_TITLE = "Smarter Customer Queues and Service Counter Management | GS IT";
const OG_DESCRIPTION =
  "Manage customer waiting times with ticket kiosks, virtual queuing, calling displays and real-time queue reporting from GS IT in Dubai.";
export const HERO_ALT = "Customers queuing at a reception counter below a ticket calling display";

export const seo: ElvPage["seo"] = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogTitle: OG_TITLE,
  ogDescription: OG_DESCRIPTION,
  ogUrl: LIVE,
  image: `${IMG}/queue-management-system-og.jpg`,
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
      { "@type": "ListItem", position: 3, name: "Queue Management Systems", item: LIVE },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${LIVE}#faq`,
    // mainEntity: built from the visible FAQ (elvJsonLd), all 10 questions
  },
];
