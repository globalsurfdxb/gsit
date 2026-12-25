import type { MicrosoftPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";

// SEO for /azure-cloud-solutions: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/azure-cloud-solutions.ts.

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/azure-cloud-solutions`;
const TITLE = "Azure Cloud Solutions in Dubai | Hosted in the UAE | GS IT";
const DESCRIPTION =
  "Azure cloud solutions in Dubai: servers, virtual desktops, backup and disaster recovery in Azure UAE regions, migrated and managed by GS IT.";

export const pageSeo: MicrosoftPageSeo = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    ogTitle: "Microsoft Azure Cloud Solutions and Services | GS IT",
    ogDescription:
      "Build, migrate and manage your Microsoft Azure environment with GS IT. Explore cloud servers, virtual desktops, hybrid cloud and disaster recovery solutions in Dubai.",
    // Share image: app/(user)/azure-cloud-solutions/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/azure-cloud-solutions-banner-mobile.jpeg",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/azure-cloud-solutions/page.tsx.
  jsonLd: [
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
        { "@type": "ListItem", position: 2, name: "Azure", item: URL },
      ],
    },
  ],
};
