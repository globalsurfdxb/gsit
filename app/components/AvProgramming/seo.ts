import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { businessSchema, businessRef } from "@/app/components/common/businessSchema";
import data from "./data.json";

// Head tags and JSON-LD for /av-programming, from the SEO handoff
const PATH = "/av-programming";
const URL = `${SITE}${PATH}`;
const TITLE = "AV Programming Services in Dubai | GS IT";
const DESCRIPTION =
  "GS IT provides AV programming services in Dubai, including control systems, DSP configuration, touch panel customization and AV reprogramming. Get a quote.";
const OG_TITLE = "Intelligent AV System Programming & Control | GS IT";
const OG_DESCRIPTION =
  "Simplify meeting room operations with custom AV control programming, DSP configuration, video routing and one-touch automation from GS IT.";
const IMAGE = {
  url: `${SITE}/assets/images/av-programming/mobbanner.jpeg`,
  secureUrl: `${SITE}/assets/images/av-programming/mobbanner.jpeg`,
  type: "image/jpeg",
  width: 716,
  height: 752,
  alt: "GS IT AV programming engineer configuring an audiovisual control system",
};

export const avProgrammingMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: URL, title: OG_TITLE, description: OG_DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", title: OG_TITLE, description: OG_DESCRIPTION, images: [{ url: IMAGE.url, alt: IMAGE.alt }] },
};

const areaServed = [
  { "@type": "City", name: "Dubai" },
  { "@type": "Country", name: "United Arab Emirates" },
];

const blocks = [
  businessSchema("ProfessionalService"),
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${URL}#service`,
    name: "AV Programming Services in Dubai",
    serviceType: "Audio Visual Programming",
    url: URL,
    description:
      "Professional AV programming services covering control system programming, DSP configuration, custom touch panel interfaces, audio and video signal routing, meeting platform integration and existing AV system reprogramming.",
    provider: businessRef,
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AV Programming Services",
      itemListElement: [
        "Control System Programming",
        "Audio and DSP Programming",
        "Video and Signal Routing",
        "Platform and Building Integration",
        "Existing AV System Reprogramming",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  },
  // Questions come from the visible FAQ so the two always match
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    mainEntity: data.faqHeaderData.faqData.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: f.answer.trim() },
    })),
  },
];

export const avProgrammingJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
