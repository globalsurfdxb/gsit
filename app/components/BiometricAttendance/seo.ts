import { CANONICAL_SITE } from "../common/site";

// Page address on the live domain (og:url, schema IDs)
const URL = `${CANONICAL_SITE}/biometric-attendance-solutions-dubai`;

const title = "Biometric Attendance Solutions in Dubai | GS IT";
const description =
  "GS IT designs and installs biometric time attendance systems in Dubai with fingerprint and facial recognition, multi-site tracking and payroll integration.";

export const seo = {
  title,
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    locale: "en_AE",
    twitterSite: "@gsituae",
    title: "Smarter Biometric Time and Attendance Management | GS IT",
    description:
      "Connect employee clock-ins, branch attendance and payroll with biometric attendance solutions designed and installed by GS IT in Dubai.",
  },
  // The page's own schema: FAQPage, filled by the page from the visible FAQ. The business (ProfessionalService) is
  // printed site-wide by the shared layout (BusinessJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
  ] as Record<string, unknown>[],
};
