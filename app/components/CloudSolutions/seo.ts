import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { faqHeaderData } from "./data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Head tags and JSON-LD for /cloud-and-ai-solutions, from the handoff's <head> (ai50 Cloud & AI handoff)
const PATH = "/cloud-and-ai-solutions";
const TITLE = "Cloud Solutions in Dubai | Microsoft 365, Azure & AI | GS IT";
const DESCRIPTION =
  "Cloud solutions in Dubai from GS IT: Microsoft 365, Azure, Copilot, AI agents, cloud migration, desktop as a service and web hosting, managed by certified engineers.";
const OG_TITLE = "Cloud Solutions in Dubai | GS IT";
const OG_DESCRIPTION = "Microsoft, AI and hosting solutions planned, deployed and managed by GS IT across the UAE.";
const IMAGE = { url: `${SITE}/assets/images/cloud-solutions/cloud-solutions-og.jpg`, width: 1200, height: 630, alt: "Cloud solutions in Dubai by GS IT: Microsoft 365, Azure and AI" };

export const cloudSolutionsMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: { type: "website", siteName: "GS IT", locale: "en_US", url: `${SITE}${PATH}`, title: OG_TITLE, description: OG_DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", site: "@gsituae", title: OG_TITLE, description: OG_DESCRIPTION, images: [{ url: IMAGE.url, alt: IMAGE.alt }] },
};

// The FAQPage questions are filled from the visible FAQ so the two always match
const blocks: Record<string, unknown>[] =
[
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE}/#organization`,
    "name": "GS IT",
    "legalName": "Global Surf IT Infrastructure",
    "alternateName": "GS IT (Global Surf IT Infrastructure)",
    "slogan": "One Partner. Every Layer of Your IT.",
    "description": "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
    "url": `${SITE}/`,
    "logo": {
      "@type": "ImageObject",
      "url": `${SITE}/assets/images/logo.svg`,
      "width": 136,
      "height": 41
    },
    "image": `${SITE}/assets/images/logo.svg`,
    "telephone": "+971 4 578 6518",
    "email": "hello@gs-it.ae",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "901, SIT Tower, Dubai Silicon Oasis",
      "addressLocality": "Dubai",
      "addressRegion": "Dubai",
      "postalCode": "13653",
      "addressCountry": "AE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 25.117789,
      "longitude": 55.390675
    },
    "hasMap": "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "08:30",
        "closes": "17:30"
      }
    ],
    "areaServed": [
      {
        "@type": "City",
        "name": "Dubai"
      },
      {
        "@type": "Country",
        "name": "United Arab Emirates"
      }
    ],
    "sameAs": [
      "https://twitter.com/gsituae",
      "https://www.facebook.com/gsituae/",
      "https://www.linkedin.com/company/gsituae/",
      "https://www.instagram.com/gsituae/"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE}/cloud-and-ai-solutions#webpage`,
    "url": `${SITE}/cloud-and-ai-solutions`,
    "name": "Cloud Solutions in Dubai | Microsoft 365, Azure & AI | GS IT",
    "description": "Cloud solutions in Dubai from GS IT: Microsoft 365, Azure, Copilot, AI agents, cloud migration, desktop as a service and web hosting, managed by certified engineers.",
    "inLanguage": "en",
    "isPartOf": {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      "url": `${SITE}/`,
      "name": "GS IT",
      "publisher": {
        "@id": `${SITE}/#organization`
      }
    },
    "publisher": {
      "@id": `${SITE}/#organization`
    },
    "about": {
      "@id": `${SITE}/cloud-and-ai-solutions#service`
    },
    "breadcrumb": {
      "@id": `${SITE}/cloud-and-ai-solutions#breadcrumb`
    },
    "mainEntity": {
      "@id": `${SITE}/cloud-and-ai-solutions#service`
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "@id": `${SITE}/cloud-and-ai-solutions#primaryimage`,
      "url": `${SITE}/assets/images/cloud-solutions/cloud-solutions-og.jpg`,
      "width": 1200,
      "height": 630,
      "caption": "Cloud solutions in Dubai by GS IT: Microsoft 365, Azure and AI"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE}/cloud-and-ai-solutions#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${SITE}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Cloud Solutions",
        "item": `${SITE}/cloud-and-ai-solutions`
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE}/cloud-and-ai-solutions#service`,
    "name": "Cloud Solutions",
    "serviceType": "Managed cloud services, Microsoft 365, Azure, AI and hosting",
    "description": "Cloud solutions in Dubai from GS IT: Microsoft 365, Azure, Copilot, AI agents, cloud migration, desktop as a service and web hosting, managed by certified engineers.",
    "url": `${SITE}/cloud-and-ai-solutions`,
    "image": `${SITE}/assets/images/cloud-solutions/cloud-solutions-og.jpg`,
    "mainEntityOfPage": {
      "@id": `${SITE}/cloud-and-ai-solutions#webpage`
    },
    "provider": {
      "@id": `${SITE}/#organization`
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Dubai"
      },
      {
        "@type": "Country",
        "name": "United Arab Emirates"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Cloud Solutions",
      "itemListElement": [
        {
          "@type": "OfferCatalog",
          "name": "Microsoft",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Microsoft 365",
                "url": `${SITE}/microsoft-365`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Microsoft Security",
                "url": `${SITE}/microsoft-365-security`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Azure Cloud",
                "url": `${SITE}/azure-cloud-solutions`
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "AI & Automation",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Microsoft Copilot",
                "url": `${SITE}/microsoft-copilot`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "AI Agents & Automation",
                "url": `${SITE}/ai-agents-automation`
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "Infrastructure & Hosting",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Cloud Migration",
                "url": `${SITE}/cloud-migration`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Desktop as a Service (DaaS)",
                "url": `${SITE}/desktop-as-a-service`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Web Hosting"
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "Data Backup & Protection",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "DLP Solution",
                "url": `${SITE}/dlp-solutions`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Business Continuity Plan",
                "url": `${SITE}/business-continuity-disaster-recovery-dubai`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Disaster Recovery Solutions",
                "url": `${SITE}/business-continuity-disaster-recovery-dubai`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Backup as a Service (BaaS)",
                "url": `${SITE}/backup-as-a-service`
              }
            }
          ]
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE}/cloud-and-ai-solutions#faq`,
    "isPartOf": {
      "@id": `${SITE}/cloud-and-ai-solutions#webpage`
    },
    "mainEntity": []
  }
];

export const cloudSolutionsJsonLd = () =>
  JSON.stringify(
    blocks.map((b) =>
      b["@type"] === "FAQPage"
        ? { ...b, mainEntity: faqHeaderData.faqData.map((f) => ({ "@type": "Question", name: f.question.trim(), acceptedAnswer: { "@type": "Answer", text: f.answer.trim() } })) }
        : b,
    ), schemaFilter,
  ).replace(/</g, "\\u003c");
