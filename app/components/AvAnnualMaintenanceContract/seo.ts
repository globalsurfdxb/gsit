import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import data from "./data.json";

// Head tags and JSON-LD for /av-annual-maintenance-contract, from the SEO handoff
const PATH = "/av-annual-maintenance-contract";
const URL = `${SITE}${PATH}`;
const TITLE = "AV AMC in Dubai | AV Annual Maintenance Contract | GS IT";
const DESCRIPTION =
  "GS IT offers AV AMC services in Dubai with preventive maintenance, helpdesk support, onsite troubleshooting and three annual maintenance plans. Get a quote.";
const OG_TITLE = "Reliable AV Maintenance & Support Plans in Dubai | GS IT";
const OG_DESCRIPTION =
  "Keep your audiovisual systems running reliably with scheduled maintenance, remote health checks, onsite support and flexible annual maintenance contracts from GS IT.";
// Mobile banner, as asked for the share image
const IMAGE = {
  url: `${SITE}/assets/images/av-annual-maintenance/mob-banner.jpeg`,
  secureUrl: `${SITE}/assets/images/av-annual-maintenance/mob-banner.jpeg`,
  type: "image/jpeg",
  width: 716,
  height: 734,
  alt: "Maintenance technician reviewing technical documentation beside equipment",
};

export const avAmcMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: URL, title: OG_TITLE, description: OG_DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", title: OG_TITLE, description: OG_DESCRIPTION, images: [{ url: IMAGE.url, alt: IMAGE.alt }] },
};

const plan = (tier: string, description: string) => ({
  "@type": "Offer",
  name: `${tier} AV AMC`,
  itemOffered: { "@type": "Service", name: `${tier} AV Annual Maintenance Contract`, description },
});

const blocks = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE}/#organization`,
    name: "GS IT",
    legalName: "Global Surf IT Infrastructure",
    url: `${SITE}/`,
    telephone: "+971 4 578 6518",
    email: "hello@gs-it.ae",
    address: {
      "@type": "PostalAddress",
      streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
      addressLocality: "Dubai",
      addressRegion: "Dubai",
      addressCountry: "AE",
    },
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    sameAs: [
      "https://www.linkedin.com/company/gsituae/",
      "https://www.facebook.com/gsituae/",
      "https://x.com/gsituae",
      "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${URL}#plans`,
    name: "AV Annual Maintenance Contract Plans",
    url: `${URL}#plans`,
    itemListElement: [
      plan(
        "Basic",
        "Quarterly preventive maintenance visits, monthly remote health checks, up to two onsite issue-fix visits per month and business-hours helpdesk support.",
      ),
      plan(
        "Standard",
        "Preventive maintenance visits every two months, twice-monthly remote health checks, up to four onsite issue-fix visits per month and business-hours helpdesk support.",
      ),
      plan(
        "Premium",
        "Monthly preventive maintenance visits, weekly remote health checks, unlimited onsite issue-fix visits when remote resolution is not possible and extended helpdesk support.",
      ),
    ],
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

export const avAmcJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
