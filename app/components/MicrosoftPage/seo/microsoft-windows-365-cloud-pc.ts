import type { MicrosoftPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// SEO for /microsoft-windows-365-cloud-pc: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/microsoft-windows-365-cloud-pc.ts.

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/microsoft-windows-365-cloud-pc`;
const TITLE = "Windows 365 Cloud PC in Dubai | Setup and Support | GS IT";
const DESCRIPTION =
  "Windows 365 Cloud PC in Dubai: a full Windows desktop streamed to any device. GS IT sizes, sets up, secures and supports Cloud PCs for UAE businesses.";

export const pageSeo: MicrosoftPageSeo = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    ogTitle: "Windows 365 Cloud PC Setup and Support in Dubai | GS IT",
    ogDescription:
      "Compare Windows 365 Business, Enterprise, Flex and Reserve. GS IT sizes, pilots and supports Cloud PCs for UAE businesses, with UAE North hosting on Enterprise.",
    // Share image: app/(user)/microsoft-windows-365-cloud-pc/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/microsoft-windows-365-cloud-pc-mob-banner.jpeg",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/microsoft-windows-365-cloud-pc/page.tsx.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // primaryImageOfPage is set from the banner in page.tsx, and the FAQPage questions from the visible FAQ.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Windows 365 Cloud PC setup and support in Dubai",
      serviceType: "Windows 365 Cloud PC consulting, setup and support",
      description:
        "GS IT helps UAE businesses choose the right Windows 365 edition, size, set up and secure Cloud PCs, and support the people using them.",
      url: URL,
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Windows 365 editions",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Windows 365 Business",
              description:
                "Simple Cloud PCs for smaller companies of up to 300 users, managed from the Microsoft 365 admin center with no other licenses needed.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Windows 365 Enterprise",
              description:
                "Cloud PCs managed in Intune alongside physical devices, with custom images, a choice of Azure region including UAE North, and hybrid join.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Windows 365 Flex",
              description: "Cloud PCs shared by staff who are not online at the same time, formerly Windows 365 Frontline.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Windows 365 Reserve",
              description:
                "A standby Cloud PC for when a laptop fails, is stolen or is hit by ransomware, with up to 10 days of use per user per year.",
            },
          },
        ],
      },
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
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Microsoft", item: `${CANONICAL_SITE}/microsoft-partner-dubai` },
        { "@type": "ListItem", position: 2, name: "Microsoft 365", item: `${CANONICAL_SITE}/microsoft-365` },
        { "@type": "ListItem", position: 3, name: "Windows 365", item: URL },
      ],
    },
  ],
};
