import type { Metadata, Viewport } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { section } from "@/app/components/CyberServices/section";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /privileged-access-management-dubai: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "Privileged Access Management (PAM) Solutions Dubai | GS IT",
  description: "GS IT deploys privileged access management across the UAE: admin password vaulting, just-in-time admin rights and recorded sessions.",
  ogTitle: "Privileged Access Management (PAM) Solutions Dubai | GS IT",
  ogDescription: "Admin password vaulting, just-in-time admin rights and recorded sessions for UAE businesses. Book a privileged access review.",
  image: "/assets/images/privileged-access-management-dubai/privileged-access-management-dubai-og.jpg",
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: "Two IT engineers reviewing privileged account activity on a monitor",
  twitterTitle: "Privileged Access Management (PAM) Solutions Dubai | GS IT",
  twitterDescription: "Admin password vaulting, just-in-time admin rights and recorded sessions for UAE businesses. Book a privileged access review.",
};

const base = cyberMetadata(data.slug, seo);

// The shared head tags, with the handoff's robots, og:locale, og:image:type, twitter:site and theme-color
export const privilegedAccessManagementMetadata: Metadata = {
  alternates: { canonical: canonicalUrl("/privileged-access-management-dubai") },
  ...base,
  robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
  openGraph: {
    ...base.openGraph,
    locale: "en_US",
    images: [{ url: `${SITE}${seo.image}`, type: "image/jpeg", width: seo.imageWidth, height: seo.imageHeight, alt: seo.imageAlt }],
  },
  twitter: { ...base.twitter, site: "@gsituae", images: [{ url: `${SITE}${seo.image}`, alt: seo.imageAlt }] },
};

export const privilegedAccessManagementViewport: Viewport = { themeColor: "#114a9f" };

// The handoff's JSON-LD. cyberJsonLd fills the FAQPage questions from the visible FAQ and points the URLs at this site;
// the business is the shared ProfessionalService block (businessRef).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.gs-it.ae/privileged-access-management-dubai#webpage",
    url: "https://www.gs-it.ae/privileged-access-management-dubai",
    name: "Privileged Access Management (PAM) Solutions Dubai | GS IT",
    description: "GS IT deploys privileged access management across the UAE: admin password vaulting, just-in-time admin rights and recorded sessions.",
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      "@id": "https://www.gs-it.ae/#website",
      url: "https://www.gs-it.ae/",
      name: "GS IT",
      publisher: businessRef,
    },
    publisher: businessRef,
    about: {
      "@id": "https://www.gs-it.ae/privileged-access-management-dubai#service",
    },
    breadcrumb: {
      "@id": "https://www.gs-it.ae/privileged-access-management-dubai#breadcrumb",
    },
    mainEntity: {
      "@id": "https://www.gs-it.ae/privileged-access-management-dubai#service",
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      "@id": "https://www.gs-it.ae/privileged-access-management-dubai#primaryimage",
      url: "https://www.gs-it.ae/assets/images/privileged-access-management-dubai/privileged-access-management-dubai-og.jpg",
      width: 1200,
      height: 630,
      caption: "Two IT engineers reviewing privileged account activity on a monitor",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/privileged-access-management-dubai#breadcrumb",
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
        name: "Privileged Access Management",
        item: "https://www.gs-it.ae/privileged-access-management-dubai",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.gs-it.ae/privileged-access-management-dubai#service",
    name: "Privileged Access Management Solutions",
    serviceType: "Privileged Access Management (PAM)",
    description: "GS IT helps businesses across the UAE control admin access: passwords stay in a secure vault, admin rights are given only when needed, and every privileged session is recorded.",
    url: "https://www.gs-it.ae/privileged-access-management-dubai",
    image: "https://www.gs-it.ae/assets/images/privileged-access-management-dubai/privileged-access-management-dubai-og.jpg",
    mainEntityOfPage: {
      "@id": "https://www.gs-it.ae/privileged-access-management-dubai#webpage",
    },
    provider: businessRef,
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    isRelatedTo: [
      {
        "@type": "Service",
        name: "Identity & Access Management",
        url: "https://www.gs-it.ae/identity-and-access-management-solutions",
      },
      {
        "@type": "Service",
        name: "Secure Remote Access (VPN & ZTNA)",
        url: "https://www.gs-it.ae/secure-remote-access-dubai",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Privileged Access Management Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Privileged Account Discovery",
            description: "We scan servers, Active Directory and network devices to list the admin and service accounts in use.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Credential Vaulting & Rotation",
            description: "Admin passwords, SSH keys and certificates move into an encrypted vault that changes them after each use.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Session Monitoring & Recording",
            description: "RDP, SSH and web admin sessions get recorded with keystrokes, and a live session can be cut off.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Just-in-Time Admin Access",
            description: "Admins request rights for a set task and time window, with approval, and the rights expire afterward.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Service Account Management",
            description: "Hard-coded passwords in scripts and scheduled tasks get replaced with vault lookups and regular rotation.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Endpoint Privilege Management",
            description: "Users lose standing local admin rights, while approved apps that need elevation still install and run.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Third-Party & Vendor Access",
            description: "Vendors reach only the named servers, through the vault, for an approved window, with the session recorded.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Break-Glass & Emergency Access",
            description: "Emergency admin accounts stay sealed in the vault, with an alert the moment anyone opens one.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Privileged Access Reviews",
            description: "On a schedule you set, system owners confirm who still holds admin rights, and stale rights get removed.",
          },
        },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/privileged-access-management-dubai#faq",
    isPartOf: {
      "@id": "https://www.gs-it.ae/privileged-access-management-dubai#webpage",
    },
  },
];

export const privilegedAccessManagementJsonLd = () => cyberJsonLd(jsonLd, section(data, "ia-faq", "faq").items);
