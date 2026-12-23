import { CANONICAL_SITE } from "../common/site";
import { businessRef } from "../common/businessSchema";
import type { bannerShareImage } from "../common/bannerShareImage";

// Page address on the live domain (og:url, schema IDs)
const URL = `${CANONICAL_SITE}/biometric-attendance-solutions-dubai`;

const title = "Biometric Attendance Solutions in Dubai | GS IT";
const description =
  "GS IT designs and installs biometric time attendance systems in Dubai with fingerprint and facial recognition, multi-site tracking and payroll integration.";

type ShareImage = Awaited<ReturnType<typeof bannerShareImage>>;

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
  // The page's own schema from the SEO handoff. The business (the handoff's Organization) is printed site-wide by the
  // shared layout (BusinessJsonLd), so it is referenced here with businessRef and not repeated. FAQPage is filled by
  // the page from the visible FAQ. Schema images follow the share image (the mobile banner, its real size).
  jsonLd: (shareImage: ShareImage) =>
    [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: title,
        description,
        publisher: businessRef,
        mainEntity: { "@id": `${URL}#service` },
        primaryImageOfPage: shareImage && {
          "@type": "ImageObject",
          url: shareImage.url,
          width: shareImage.width,
          height: shareImage.height,
          caption: shareImage.alt,
        },
        inLanguage: "en",
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "Biometric Attendance Solutions in Dubai",
        serviceType: "Biometric Time and Attendance System Installation and Integration",
        description:
          "GS IT provides biometric attendance solutions for businesses in Dubai, including fingerprint and facial recognition, multi-location attendance management, HR and payroll integration, installation and technical support.",
        url: URL,
        image: shareImage?.url,
        provider: businessRef,
        mainEntityOfPage: { "@id": `${URL}#webpage` },
        areaServed: [
          { "@type": "City", name: "Dubai" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        isPartOf: { "@id": `${URL}#webpage` },
      },
    ] as Record<string, unknown>[],
};
