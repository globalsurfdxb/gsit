import type { MicrosoftPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// SEO for /microsoft-copilot-for-security: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/microsoft-copilot-for-security.ts.

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/microsoft-copilot-for-security`;
const TITLE = "Microsoft Security Copilot in Dubai | AI Security | GS IT";
const DESCRIPTION =
  "Microsoft Security Copilot in Dubai, formerly Copilot for Security: AI agents in Defender, Entra, Intune and Purview, set up and supported by GS IT.";
const OG_TITLE = "Microsoft Security Copilot Setup in Dubai | GS IT";
const OG_DESCRIPTION =
  "Security Copilot summarizes incidents, writes hunting queries and triages alerts in Defender, Entra, Intune and Purview. GS IT sets it up, keeps usage costs in check and trains your team.";

// Security Copilot experiences (the product cards on the page)
const OFFERS = [
  {
    name: "Security Copilot in Defender",
    description:
      "Faster incident handling in the Defender portal, with incident summaries, script and file analysis, KQL query generation and a phishing triage agent.",
  },
  {
    name: "Security Copilot in Entra",
    description: "Help investigating risky sign-ins and tightening access policies, including a Conditional Access optimization agent.",
  },
  {
    name: "Security Copilot in Intune",
    description: "Faster troubleshooting and policy work for device administrators, with vulnerability remediation guidance.",
  },
  {
    name: "Security Copilot in Purview",
    description: "Triage and investigation help for data security alerts, including a data security triage agent for DLP and insider risk alerts.",
  },
  {
    name: "Standalone portal and Sentinel",
    description:
      "A wider workspace for investigations across products and data sources, with promptbooks, Microsoft Sentinel data and plugins for third-party security tools.",
  },
];

export const pageSeo: MicrosoftPageSeo = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: app/(user)/microsoft-copilot-for-security/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/microsoft-copilot-for-security-mob-banner.jpeg",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/microsoft-copilot-for-security/page.tsx.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // primaryImageOfPage and the Service image are set from the banner in page.tsx, and the FAQPage questions from the visible FAQ.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Microsoft Security Copilot Setup and Support in Dubai",
      serviceType: "Microsoft Security Copilot setup, agent rollout, capacity management and training",
      category: "Microsoft security services",
      url: URL,
      description:
        "GS IT switches on Microsoft Security Copilot, connects it to Defender, Entra, Intune and Purview, estimates and reviews usage-based capacity costs, and trains security and IT teams in Dubai and across the UAE.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", audienceType: "Security and IT teams using Microsoft security products" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Security Copilot experiences",
        itemListElement: OFFERS.map((o) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", ...o, brand: { "@type": "Brand", name: "Microsoft" } },
        })),
      },
      isRelatedTo: [
        { "@type": "Service", name: "Microsoft Defender", url: `${CANONICAL_SITE}/microsoft-defender` },
        { "@type": "Service", name: "Microsoft Sentinel", url: `${CANONICAL_SITE}/microsoft-sentinel` },
        { "@type": "Service", name: "Microsoft Purview", url: `${CANONICAL_SITE}/microsoft-purview` },
        { "@type": "Service", name: "Microsoft 365 security", url: `${CANONICAL_SITE}/microsoft-365-security` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${CANONICAL_SITE}/#website`,
        url: `${CANONICAL_SITE}/`,
        name: "GS IT",
        publisher: businessRef,
      },
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Microsoft", item: `${CANONICAL_SITE}/microsoft-partner-dubai` },
        { "@type": "ListItem", position: 2, name: "Microsoft security", item: `${CANONICAL_SITE}/microsoft-365-security` },
        { "@type": "ListItem", position: 3, name: "Microsoft Security Copilot", item: URL },
      ],
    },
  ],
};
