import { CANONICAL_SITE } from "../common/site";

// Page address on the live domain (og:url, canonical, schema IDs)
const URL = `${CANONICAL_SITE}/structured-cabling-company`;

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
  // The page's own schema: FAQPage, its questions and answers filled by the page from the visible FAQ.
  // ProfessionalService is printed site-wide by the shared layout (BusinessJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
  ] as Record<string, unknown>[],
};
