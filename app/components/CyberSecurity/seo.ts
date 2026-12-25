import { SITE } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqHeaderData, servicesData } from "./data";

import { BUSINESS_ID } from "@/app/components/common/businessSchema";
// JSON-LD for /cyber-security-solutions-dubai, from the SEO handoff.
// www.gs-it.ae and staging addresses in the handoff are written with SITE, like the other pages.
const PATH = "/cyber-security-solutions-dubai";
const URL = `${SITE}${PATH}`;

const areaServed = [
  { "@type": "City", name: "Dubai" },
  { "@type": "Country", name: "United Arab Emirates" },
];

const blocks = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: "Cybersecurity Services in Dubai",
    inLanguage: "en",
    mainEntity: { "@id": `${URL}#service` },
    hasPart: { "@id": `${URL}#faq` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${URL}#service`,
    name: "Cybersecurity Services in Dubai",
    alternateName: "Cybersecurity Solutions in Dubai",
    serviceType: "Business Cybersecurity Solutions and Managed Security Services",
    category: "Cybersecurity",
    url: URL,
    description:
      "GS IT delivers layered cybersecurity services in Dubai, covering network and application security, endpoint and email security, identity and access management, managed threat detection and response, data protection and recovery.",
    image: `${SITE}/assets/images/cybersecurity/cybersecurity-banner.jpeg`,
    provider: { "@id": BUSINESS_ID },
    mainEntityOfPage: { "@id": `${URL}#webpage` },
    areaServed,
    // Built from the services section (5 areas, 18 services), so the catalog always matches the page
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cybersecurity Solutions",
      itemListElement: servicesData.categories.map((c) => ({
        "@type": "OfferCatalog",
        name: c.name,
        itemListElement: c.services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, url: `${SITE}${s.href}` },
        })),
      })),
    },
  },
  // Questions come from the visible FAQ so the two always match
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    isPartOf: { "@id": `${URL}#webpage` },
    inLanguage: "en",
    mainEntity: faqHeaderData.faqData.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: f.answer.trim() },
    })),
  },
];

export const cyberSecurityJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
