import type { CyberSolutionPage } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { ROBOTS } from "../shared/network-security-shared";

// SEO for /device-encryption: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/device-encryption/page.tsx joins the two.
// Share image: the page's own -og.jpg (an exception, like the NOC, IT outsourcing and DaaS pages), not the mobile banner.
// The FAQPage questions follow the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/device-encryption`;
const TITLE = "Device Encryption Solutions in Dubai | Full Disk & Data Encryption | GS IT";
const DESCRIPTION =
  "Device encryption solutions in Dubai: full-disk, file and folder, mobile and USB encryption with central management, compliance reporting and technical support for UAE businesses.";
const OG_TITLE = "Device Encryption Solutions in Dubai | GS IT";
const OG_DESCRIPTION =
  "Full-disk, file, mobile and USB encryption for UAE businesses, with central management, compliance reporting and technical support.";
// Share image: 1200 × 630 JPEG, size read from the file; same alt as the banner
const OG_IMAGE = "/assets/images/device-encryption/device-encryption-og.jpg";
const OG_IMAGE_URL = `${SITE}${OG_IMAGE}`;
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const IMAGE_ALT = "Business manager reviewing encrypted files on a tablet in a Dubai office";
const OFFERS = [
  "Full Disk Encryption",
  "File & Folder Encryption",
  "Mobile Device Encryption",
  "USB & Removable Storage Encryption",
];

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogUrl: URL,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    image: OG_IMAGE,
    imageWidth: OG_WIDTH,
    imageHeight: OG_HEIGHT,
    imageType: "image/jpeg",
    imageAlt: IMAGE_ALT,
    twitterSite: "@gsituae",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  // Schema from the SEO handoff. The ProfessionalService block is printed site-wide by the shared layout
  // (common/BusinessJsonLd.tsx); these point at it with businessRef.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      inLanguage: "en",
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${URL}#primaryimage`,
        url: OG_IMAGE_URL,
        contentUrl: OG_IMAGE_URL,
        width: OG_WIDTH,
        height: OG_HEIGHT,
        caption: IMAGE_ALT,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Device Encryption Solutions in Dubai",
      serviceType: "Device and data encryption",
      description:
        "Assessment, solution selection, policy configuration, deployment, testing and ongoing management of full-disk, file and folder, mobile device and USB encryption, with centralized management and compliance reporting, for businesses in Dubai and the UAE.",
      url: URL,
      image: { "@id": `${URL}#primaryimage` },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", name: "Businesses in Dubai and the UAE" },
      isRelatedTo: [
        { "@type": "Service", name: "Data loss prevention (DLP)", url: `${CANONICAL_SITE}/dlp-solutions` },
        { "@type": "Service", name: "Backup as a Service", url: `${CANONICAL_SITE}/backup-as-a-service` },
        { "@type": "Service", name: "Device management", url: `${CANONICAL_SITE}/device-management-solutions` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Device encryption solutions",
        itemListElement: OFFERS.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cybersecurity", item: `${CANONICAL_SITE}/cyber-security-solutions-dubai` },
        { "@type": "ListItem", position: 3, name: "Device & Data Encryption", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      isPartOf: { "@id": `${URL}#webpage` },
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
