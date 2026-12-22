import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { businessSchema, businessRef } from "@/app/components/common/businessSchema";
import { faqHeaderData } from "./data";

// Head tags and JSON-LD for /elv-company-in-dubai, from the SEO handoff
const PATH = "/elv-company-in-dubai";
const URL = `${SITE}${PATH}`;
const TITLE = "ELV Company in Dubai – ELV & Security Solutions | GS IT";
const DESCRIPTION =
  "GS IT delivers ELV and physical security solutions in Dubai, including CCTV, access control, intercom, visitor management, IP telephony and PA systems.";
const OG_TITLE = "Integrated ELV & Physical Security Systems | GS IT Dubai";
const OG_DESCRIPTION =
  "Connect surveillance, access control, building security and communication systems through GS IT's end-to-end ELV design, installation and support services.";
// Share image: the page's mobile banner (AGENTS.md), size read from the file
const IMAGE = {
  url: `${SITE}/assets/images/elv/banner-mobile1.jpeg`,
  type: "image/jpeg",
  width: 716,
  height: 658,
  alt: "Engineers reviewing building plans for an integrated ELV system",
};

export const elvCompanyMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: { type: "website", siteName: "GS IT", locale: "en_US", url: `${CANONICAL_SITE}${PATH}`, title: OG_TITLE, description: OG_DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", site: "@gsituae", title: OG_TITLE, description: OG_DESCRIPTION, images: [{ url: IMAGE.url, alt: IMAGE.alt }] },
};

const offers: [string, string][] = [
  ["CCTV Installation", "/cctv-solutions"],
  ["SIRA CCTV Solutions", "/sira-approved-cctv-company-dubai"],
  ["AI Video Analytics & ANPR", "/ai-video-analytics-anpr"],
  ["CCTV AMC", "/cctv-amc-services-dubai"],
  ["Access Control", "/access-control-systems"],
  ["Biometric Time & Attendance", "/biometric-attendance-solutions-dubai"],
  ["Intercom Systems", "/intercom-systems"],
  ["Visitor Management", "/visitor-management-system"],
  ["Queue Management", "/queue-management-system"],
  ["IP Phone Solutions", "/ip-telephone-solutions-dubai"],
  ["Cloud PBX & Cloud Telephony", "/cloud-pbx-dubai"],
  ["PA Systems", "/professional-audio-pa-systems"],
];

const blocks = [
  // Business entity: shared data in common/businessSchema.ts
  businessSchema("ProfessionalService"),
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${URL}#service`,
    name: "ELV and Physical Security Solutions in Dubai",
    serviceType: "Extra Low Voltage (ELV) System Integration",
    description:
      "GS IT provides integrated ELV and physical security solutions, including CCTV, access control, intercom, biometric attendance, visitor management, queue management, IP telephony and PA systems.",
    url: URL,
    mainEntityOfPage: URL,
    image: `${SITE}/assets/images/elv/banner.jpeg`,
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ELV and Physical Security Solutions",
      itemListElement: offers.map(([name, path]) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, url: `${SITE}${path}` },
      })),
    },
  },
  // Questions come from the visible FAQ so the two always match
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    mainEntity: faqHeaderData.faqData.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: f.answer.trim() },
    })),
  },
];

export const elvCompanyJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
