import type { Metadata, Viewport } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { section } from "@/app/components/CyberServices/section";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /identity-and-access-management-solutions: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "Identity & Access Management Solutions Dubai | IAM, MFA & SSO | GS IT",
  description: "IAM solutions in Dubai with MFA, SSO and Conditional Access across Entra ID and Active Directory. GS IT designs, pilots and deploys verified access since 2013.",
  ogTitle: "Identity & Access Management Solutions Dubai | GS IT",
  ogDescription: "IAM, MFA and SSO for UAE businesses: verified sign-in across cloud and on-premises systems. Book an access review.",
  image: "/assets/images/identity-and-access-management-solutions/identity-and-access-management-solutions-og.jpg",
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: "Employee presenting a key fob to the reader on a secure key cabinet",
  twitterTitle: "Identity & Access Management Solutions Dubai | GS IT",
  twitterDescription: "IAM, MFA and SSO for UAE businesses: verified sign-in across cloud and on-premises systems. Book an access review.",
};

const base = cyberMetadata(data.slug, seo);

// The shared head tags, with the handoff's robots, og:locale, og:image:type, twitter:site and theme-color
export const identityAccessManagementMetadata: Metadata = {
  alternates: { canonical: canonicalUrl("/identity-and-access-management-solutions") },
  ...base,
  robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
  openGraph: {
    ...base.openGraph,
    locale: "en_US",
    images: [{ url: `${SITE}${seo.image}`, type: "image/jpeg", width: seo.imageWidth, height: seo.imageHeight, alt: seo.imageAlt }],
  },
  twitter: { ...base.twitter, site: "@gsituae", images: [{ url: `${SITE}${seo.image}`, alt: seo.imageAlt }] },
};

export const identityAccessManagementViewport: Viewport = { themeColor: "#114a9f" };

// The handoff's JSON-LD. cyberJsonLd fills the FAQPage questions from the visible FAQ and points the URLs at this site;
// the business is the shared ProfessionalService block (businessRef).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.gs-it.ae/identity-and-access-management-solutions#webpage",
    url: "https://www.gs-it.ae/identity-and-access-management-solutions",
    name: "Identity & Access Management Solutions Dubai | IAM, MFA & SSO | GS IT",
    description: "IAM solutions in Dubai with MFA, SSO and Conditional Access across Entra ID and Active Directory. GS IT designs, pilots and deploys verified access since 2013.",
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
      "@id": "https://www.gs-it.ae/identity-and-access-management-solutions#service",
    },
    breadcrumb: {
      "@id": "https://www.gs-it.ae/identity-and-access-management-solutions#breadcrumb",
    },
    mainEntity: {
      "@id": "https://www.gs-it.ae/identity-and-access-management-solutions#service",
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      "@id": "https://www.gs-it.ae/identity-and-access-management-solutions#primaryimage",
      url: "https://www.gs-it.ae/assets/images/identity-and-access-management-solutions/identity-and-access-management-solutions-og.jpg",
      width: 1200,
      height: 630,
      caption: "Employee presenting a key fob to the reader on a secure key cabinet",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/identity-and-access-management-solutions#breadcrumb",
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
        name: "Identity & Access Management",
        item: "https://www.gs-it.ae/identity-and-access-management-solutions",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.gs-it.ae/identity-and-access-management-solutions#service",
    name: "Identity and Access Management Solutions",
    serviceType: "Identity and Access Management (IAM), Multi-Factor Authentication (MFA) and Single Sign-On (SSO)",
    description: "GS IT deploys identity and access management, multi-factor authentication and single sign-on that verify every user across cloud and on-premises systems for businesses across the UAE.",
    url: "https://www.gs-it.ae/identity-and-access-management-solutions",
    image: "https://www.gs-it.ae/assets/images/identity-and-access-management-solutions/identity-and-access-management-solutions-og.jpg",
    mainEntityOfPage: {
      "@id": "https://www.gs-it.ae/identity-and-access-management-solutions#webpage",
    },
    provider: businessRef,
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    isRelatedTo: [
      {
        "@type": "Service",
        name: "Privileged Access Management",
        url: "https://www.gs-it.ae/privileged-access-management-dubai",
      },
      {
        "@type": "Service",
        name: "Secure Remote Access (VPN & ZTNA)",
        url: "https://www.gs-it.ae/secure-remote-access-dubai",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IAM & MFA Solutions",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Single Sign-On (SSO)",
            description: "One login that carries a verified identity across every application without repeated sign-ins.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Multi-Factor Authentication (MFA)",
            description: "A second verification step beyond passwords that blocks access even after credentials leak.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Phishing-Resistant & Passwordless MFA",
            description: "FIDO2 security keys, passkeys and Windows Hello tie each login to the real site, so phishing pages fail.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "MFA for VPN, RDP & Legacy Apps",
            description: "RADIUS and agent-based connectors add MFA to VPN gateways, RDP servers and older apps without SAML support.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Conditional Access Policies",
            description: "Sign-in rules weigh user, device health and location before allowing access or asking for another factor.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Self-Service Password Reset",
            description: "Staff reset forgotten passwords themselves after an MFA check, which takes those tickets off your helpdesk.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Identity Governance",
            description: "Rules that decide who gets access to what and pull that access back the moment a role changes.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Directory Services & Hybrid Identity",
            description: "A central directory that every application checks before granting entry, synced between Active Directory and Entra ID.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Customer Identity Management",
            description: "Customer identity and access management for logins on client portals and public-facing apps.",
          },
        },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/identity-and-access-management-solutions#faq",
    isPartOf: {
      "@id": "https://www.gs-it.ae/identity-and-access-management-solutions#webpage",
    },
  },
];

export const identityAccessManagementJsonLd = () => cyberJsonLd(jsonLd, section(data, "ia-faq", "faq").items);
