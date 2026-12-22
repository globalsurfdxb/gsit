import { SITE, CANONICAL_SITE } from "../common/site";
import { businessRef } from "../common/businessSchema";
import { servicesProvideData } from "./data";

// Page address on the live domain (og:url, canonical, schema IDs)
const URL = `${CANONICAL_SITE}/structured-cabling-company`;

// Closing CTA banner used as the page's primary image in the schema (3712×1422, its real size)
const PRIMARY_IMAGE = `${SITE}/assets/images/structured-cabling/ctabanner.jpeg`;
const PRIMARY_IMAGE_ALT = "Red and white Ethernet patch cords connected to network switch ports";

const description =
  "Looking for a structured cabling company in Dubai? GS IT provides network cabling design, installation, testing and maintenance for businesses. Get a quote.";

export const seo = {
  title: "Structured Cabling Company in Dubai | Cabeling Solutions | GS IT",
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    title: "Structured Cabling in Dubai: Tested Cat6A & Fiber | GS IT",
    description:
      "Certification-tested Cat6, Cat6A and fiber optic cabling for UAE offices, warehouses and commercial spaces. Tested link by link. Documented port by port.",
  },
  // The page's own schema from the SEO handoff. ProfessionalService is printed site-wide by the shared layout
  // (BusinessJsonLd), so it is referenced here with businessRef and not repeated.
  // FAQPage: its questions and answers are filled by the page from the visible FAQ.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      inLanguage: "en-US",
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Structured Cabling Company in Dubai | GS IT",
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${URL}#primaryimage`,
        url: PRIMARY_IMAGE,
        contentUrl: PRIMARY_IMAGE,
        width: 3712,
        height: 1422,
        caption: PRIMARY_IMAGE_ALT,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Structured Cabling Services in Dubai",
      serviceType: ["Structured cabling", "Network cabling installation", "Fiber optic cabling"],
      description:
        "GS IT designs, installs, tests and documents Cat6, Cat6A and fiber optic structured cabling for offices, warehouses and commercial facilities in Dubai and across the UAE, aligned to ANSI/TIA-568 and ISO/IEC 11801.",
      url: URL,
      image: PRIMARY_IMAGE,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      // Same nine services and descriptions as the "Complete Structured Cabling Services" section
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Complete Structured Cabling Services",
        itemListElement: servicesProvideData.items.map((item) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: item.title, description: item.text },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
  ] as Record<string, unknown>[],
};
