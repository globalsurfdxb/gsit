import { CANONICAL_SITE } from "../common/site";
import { businessRef } from "../common/businessSchema";
import type { bannerShareImage } from "../common/bannerShareImage";

// Page address on the live domain (og:url, schema IDs)
const URL = `${CANONICAL_SITE}/boardroom-av-solutions`;

const title = "Boardroom AV Solutions Dubai | Executive Boardrooms | GS IT";
const description =
  "Executive boardroom AV solutions in Dubai. GS IT designs, programs and supports displays, microphones, cameras and room control sized to your boardroom.";

type ShareImage = Awaited<ReturnType<typeof bannerShareImage>>;

export const seo = {
  title,
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    title: "Executive Boardroom AV Design, Installation & Support in Dubai | GS IT",
    description:
      "One accountable team for boardroom displays, microphones, cameras, room control, cabling and network in Dubai and the UAE. Book a free site survey.",
  },
  // The page's own schema from the SEO handoff. ProfessionalService is printed site-wide by the shared layout
  // (BusinessJsonLd), so it is referenced here with businessRef and not repeated. FAQPage is filled by the page
  // from the visible FAQ. Schema images follow the share image (the mobile banner, its real size).
  jsonLd: (shareImage: ShareImage) =>
    [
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
        name: "Boardroom AV Solutions Dubai | Audio Video Systems | GS IT",
        description,
        inLanguage: "en-US",
        isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
        publisher: businessRef,
        about: { "@id": `${URL}#service` },
        mainEntity: { "@id": `${URL}#service` },
        breadcrumb: { "@id": `${URL}#breadcrumb` },
        primaryImageOfPage: shareImage && {
          "@type": "ImageObject",
          "@id": `${URL}#primaryimage`,
          url: shareImage.url,
          contentUrl: shareImage.url,
          width: shareImage.width,
          height: shareImage.height,
          caption: shareImage.alt,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "Boardroom AV Solutions in Dubai",
        serviceType: [
          "Boardroom AV design",
          "Boardroom AV installation and integration",
          "Boardroom AV programming",
          "Boardroom video conferencing systems",
          "Boardroom speech privacy and sound masking",
        ],
        description:
          "GS IT designs, programs and supports boardroom AV in Dubai and across the UAE, covering displays, microphones, cameras, room control, cabling, network and security under one accountable team.",
        url: URL,
        image: shareImage?.url,
        mainEntityOfPage: { "@id": `${URL}#webpage` },
        provider: businessRef,
        areaServed: [
          { "@type": "City", name: "Dubai" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
          { "@type": "ListItem", position: 2, name: "Audio Video Solutions", item: `${CANONICAL_SITE}/audio-video-solutions` },
          { "@type": "ListItem", position: 3, name: "Boardroom AV Solutions", item: URL },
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
