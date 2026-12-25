import type { Metadata } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { section } from "@/app/components/CyberServices/section";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /xdr-solutions-dubai: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "XDR Solutions in Dubai, UAE | GS IT",
  description: "Understand XDR solutions in Dubai. Compare Sophos, Microsoft Defender, CrowdStrike and Cortex XDR for connected threat detection and response.",
  ogTitle: "XDR Solutions in Dubai, UAE | GS IT",
  ogDescription: "Understand XDR solutions in Dubai. Compare Sophos, Microsoft Defender, CrowdStrike and Cortex XDR for connected threat detection and response.",
  image: "/assets/images/cybersecurity/security-pages/xdr-hero-data-hub.webp",
  imageWidth: 2000,
  imageHeight: 1150,
  imageAlt: "XDR hub connecting endpoint, identity, email, network and cloud security signals",
  twitterTitle: "XDR Solutions in Dubai, UAE | GS IT",
  twitterDescription: "Understand XDR solutions in Dubai. Compare Sophos, Microsoft Defender, CrowdStrike and Cortex XDR for connected threat detection and response.",
};

export const xdrSolutionsMetadata: Metadata = cyberMetadata(data.slug, seo);

// The page's JSON-LD (breadcrumb, hidden site-wide, and FAQPage). cyberJsonLd fills the FAQPage questions from the
// visible FAQ and points the URLs at this site; the business is the shared ProfessionalService block (layout).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/xdr-solutions-dubai#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.gs-it.ae/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Cybersecurity",
        item: "https://www.gs-it.ae/cyber-security-solutions-dubai",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "XDR Solutions",
        item: "https://www.gs-it.ae/xdr-solutions-dubai",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/xdr-solutions-dubai#faq",
  },
];

export const xdrSolutionsJsonLd = () => cyberJsonLd(jsonLd, section(data, "xd-faq", "faq").items);
