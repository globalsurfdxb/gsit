import { SITE } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqHeaderData, servicesData } from "./data";

// JSON-LD for /cyber-security-solutions-dubai, from the SEO handoff.
// www.gs-it.ae and staging addresses in the handoff are written with SITE, like the other pages.
const PATH = "/cyber-security-solutions-dubai";
const URL = `${SITE}${PATH}`;

const areaServed = [
  { "@type": "City", name: "Dubai" },
  { "@type": "Country", name: "United Arab Emirates" },
];

const blocks = [
  // Business entity as the handoff gives it for this page
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE}/#organization`,
    name: "GS IT",
    legalName: "Global Surf IT Infrastructure",
    alternateName: "GS IT (Global Surf IT Infrastructure)",
    url: `${SITE}/`,
    slogan: "One Partner. Every Layer of Your IT.",
    description:
      "GS IT provides professional IT, cybersecurity, audiovisual and infrastructure solutions for businesses in Dubai and across the UAE.",
    logo: { "@type": "ImageObject", url: `${SITE}/assets/images/logo.svg`, width: 200, height: 61 },
    image: `${SITE}/assets/images/logo.svg`,
    telephone: "+971 4 578 6518",
    email: "hello@gs-it.ae",
    address: {
      "@type": "PostalAddress",
      streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
      addressLocality: "Dubai",
      addressRegion: "Dubai",
      postOfficeBoxNumber: "13653",
      addressCountry: "AE",
    },
    areaServed,
    sameAs: [
      "https://x.com/gsituae",
      "https://www.linkedin.com/company/gsituae/",
      "https://www.facebook.com/gsituae/",
      "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg",
    ],
  },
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
    image: `${SITE}/assets/images/cybersecurity/banner.jpeg`,
    provider: { "@id": `${SITE}/#organization` },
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
