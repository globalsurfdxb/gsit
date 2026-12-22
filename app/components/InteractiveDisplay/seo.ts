import { CANONICAL_SITE } from "../common/site";
import { businessRef } from "../common/businessSchema";
import type { bannerShareImage } from "../common/bannerShareImage";

// Page address on the live domain (og:url, canonical, schema IDs)
const URL = `${CANONICAL_SITE}/interactive-display-solutions`;

const title = "Interactive Display Solutions in Dubai | Touch Panels | GS IT";
const description =
  'GS IT supplies, installs and supports interactive flat panels from 55" to 105" for meeting rooms, classrooms and boardrooms across Dubai and the UAE.';

type ShareImage = Awaited<ReturnType<typeof bannerShareImage>>;

export const seo = {
  title,
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    title: "Interactive Screens and Touch Displays for Dubai Workspaces | GS IT",
    description:
      'Interactive flat panels from 55" to 105" with 4K touch, wireless presentation and Teams or Zoom support. GS IT installs and supports them across Dubai and the UAE.',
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
        name: title,
        description,
        inLanguage: "en-US",
        isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
        publisher: businessRef,
        about: { "@id": `${URL}#service` },
        mainEntity: { "@id": `${URL}#service` },
        breadcrumb: { "@id": `${URL}#breadcrumb` },
        primaryImageOfPage: shareImage && {
          "@type": "ImageObject",
          url: shareImage.url,
          width: shareImage.width,
          height: shareImage.height,
          caption: shareImage.alt,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "Interactive Display Solutions in Dubai",
        serviceType: [
          "Interactive flat panel displays",
          "Interactive whiteboards",
          "Interactive display installation",
          "Interactive display support and maintenance",
        ],
        description:
          "GS IT supplies, installs and supports interactive flat panel displays from 55 to 105 inches for meeting rooms, classrooms, boardrooms, retail and public-sector spaces across Dubai and the UAE.",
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
          { "@type": "ListItem", position: 2, name: "Interactive Display Solutions", item: URL },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
      },
    ] as Record<string, unknown>[],
};
