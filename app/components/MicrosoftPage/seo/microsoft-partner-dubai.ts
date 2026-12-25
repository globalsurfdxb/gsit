import type { MicrosoftPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { portfolioFormatted } from "@/app/components/common/data";

// SEO for /microsoft-partner-dubai: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/microsoft-partner-dubai.ts.

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/microsoft-partner-dubai`;
const TITLE = "Microsoft Partner in Dubai | Microsoft 365 and Azure | GS IT";
const DESCRIPTION = `GS IT is a Microsoft Solutions Partner in Dubai for Microsoft 365, security and Azure. Licensing, migration and support, trusted by ${portfolioFormatted.clients}+ UAE clients.`;

export const pageSeo: MicrosoftPageSeo = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    ogTitle: "GS IT: Your Microsoft Partner in Dubai",
    ogDescription: "Microsoft 365, security and Azure licensing, migration and support for UAE businesses, from one accountable GS IT team.",
    // Share image: app/(user)/microsoft-partner-dubai/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/microsoft-partner-dubai-mob-banner.jpeg",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/microsoft-partner-dubai/page.tsx.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Microsoft", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
  ],
};
