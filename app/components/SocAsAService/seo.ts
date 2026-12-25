import type { Metadata } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { section } from "@/app/components/CyberServices/section";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /soc-as-a-service: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "Managed SOC & MDR Services in Dubai | 24/7 Security Monitoring | GS IT",
  description: "Managed SOC and MDR services in Dubai for security monitoring, threat investigation, threat hunting and incident response support.",
  ogTitle: "Managed SOC & MDR Services in Dubai | GS IT",
  ogDescription: "Managed SOC and MDR services in Dubai for security monitoring, threat investigation, threat hunting and incident response support.",
  image: "/assets/images/cybersecurity/security-pages/soc-hero-shield.webp",
  imageWidth: 1600,
  imageHeight: 841,
  imageAlt: "Glowing security shield over a network of data signals",
  twitterTitle: "Managed SOC & MDR Services in Dubai | GS IT",
  twitterDescription: "Managed SOC and MDR services in Dubai for security monitoring, threat investigation, threat hunting and incident response support.",
};

export const socAsAServiceMetadata: Metadata = cyberMetadata(data.slug, seo);

// The page's JSON-LD (breadcrumb, hidden site-wide, and FAQPage). cyberJsonLd fills the FAQPage questions from the
// visible FAQ and points the URLs at this site; the business is the shared ProfessionalService block (layout).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/soc-as-a-service#breadcrumb",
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
        name: "Managed SOC & MDR",
        item: "https://www.gs-it.ae/soc-as-a-service",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/soc-as-a-service#faq",
  },
];

export const socAsAServiceJsonLd = () => cyberJsonLd(jsonLd, section(data, "sm-faq", "faq").items);
