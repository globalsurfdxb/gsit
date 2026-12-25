import type { MicrosoftPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// SEO for /azure-cloud-solutions: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/azure-cloud-solutions.ts.

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/azure-cloud-solutions`;
const TITLE = "Azure Cloud Solutions in Dubai | Hosted in the UAE | GS IT";
const DESCRIPTION =
  "Azure cloud solutions in Dubai: servers, virtual desktops, backup and disaster recovery in Azure UAE regions, migrated and managed by GS IT.";

// One OfferCatalog item per service card; the url points at the card's id on the page
const offer = (name: string, description: string, id: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description, url: `${URL}#${id}` },
});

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
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // primaryImageOfPage and the Service image are set from the banner in page.tsx, and the FAQPage questions from the visible FAQ.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Microsoft Azure Cloud Solutions",
      serviceType: "Azure Cloud Implementation and Managed Services",
      description:
        "Azure cloud infrastructure, virtual desktops, backup, disaster recovery, networking, migration and hybrid cloud management services.",
      url: URL,
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Microsoft Azure Cloud Services",
        itemListElement: [
          offer(
            "Azure Virtual Machines",
            "Windows Server and Linux servers in UAE North, sized to the workload and scaled up or down as demand changes.",
            "virtual-machines",
          ),
          offer(
            "Azure Virtual Desktop and Windows 365",
            "Secure Windows desktops delivered from the cloud, with access from supported devices.",
            "virtual-desktops",
          ),
          offer(
            "Azure Backup and Site Recovery",
            "Backups and disaster recovery for servers, whether they run in Azure or in your own server room.",
            "backup-dr",
          ),
          offer(
            "Azure Files and Storage",
            "Cloud file shares and storage that replace aging file servers, with access controlled by your Microsoft accounts.",
            "storage",
          ),
          offer(
            "Azure networking and security",
            "Private, secure connections between your offices and Azure, with the same security standards as your on-site network.",
            "networking",
          ),
          offer(
            "Azure Arc and Azure Local",
            "One set of tools for servers in Azure, in your data center and in other clouds.",
            "hybrid",
          ),
        ],
      },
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
        { "@type": "ListItem", position: 2, name: "Azure", item: URL },
      ],
    },
  ],
};
