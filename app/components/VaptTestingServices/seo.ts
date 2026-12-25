import type { Metadata } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { section } from "@/app/components/CyberServices/section";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /vapt-testing-services: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "VAPT Testing Services in Dubai | GS IT",
  description: "Authorized VAPT testing in Dubai for networks, applications, APIs and infrastructure. Understand testing scope, security findings and remediation priorities.",
  ogTitle: "VAPT Testing Services in Dubai | GS IT",
  ogDescription: "Authorized VAPT testing in Dubai for networks, applications, APIs and infrastructure. Understand testing scope, security findings and remediation priorities.",
  image: "/assets/images/cybersecurity/security-pages/vapt-assessment-dashboard.webp",
  imageWidth: 1600,
  imageHeight: 900,
  imageAlt: "Security assessment dashboard with risk alerts beside a shield and magnifying glass",
  twitterTitle: "VAPT Testing Services in Dubai | GS IT",
  twitterDescription: "Authorized VAPT testing in Dubai for networks, applications, APIs and infrastructure. Understand testing scope, security findings and remediation priorities.",
};

export const vaptTestingServicesMetadata: Metadata = cyberMetadata(data.slug, seo);

// The page's JSON-LD (breadcrumb, hidden site-wide, and FAQPage). cyberJsonLd fills the FAQPage questions from the
// visible FAQ and points the URLs at this site; the business is the shared ProfessionalService block (layout).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/vapt-testing-services#breadcrumb",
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
        name: "VAPT Services",
        item: "https://www.gs-it.ae/vapt-testing-services",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/vapt-testing-services#faq",
  },
];

export const vaptTestingServicesJsonLd = () => cyberJsonLd(jsonLd, section(data, "vp-faq", "faq").items);
