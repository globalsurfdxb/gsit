import type { Metadata, Viewport } from "next";
import { CANONICAL_SITE, siteRobots } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { section } from "@/app/components/CyberServices/section";
import data from "./data";

// SEO for /identity-and-access-management-solutions: head tags and JSON-LD. Page content is in ./data.ts.
// Share image: follows the banner (bannerShareImage: the mobile banner, its real size and type, the banner alt);
// the WebPage primaryImageOfPage and the Service image use the same image.
// Page URLs and @ids stay on the live domain (this page no longer uses cyberJsonLd, which points them at the staging site).

const URL = `${CANONICAL_SITE}/identity-and-access-management-solutions`;
const TITLE = "Identity & Access Management Solutions Dubai | IAM, MFA & SSO | GS IT";
const DESCRIPTION =
  "IAM solutions in Dubai with MFA, SSO and Conditional Access across Entra ID and Active Directory. GS IT designs, pilots and deploys verified access since 2013.";
const OG_TITLE = "Identity & Access Management Solutions Dubai | GS IT";
const OG_DESCRIPTION = "IAM, MFA and SSO for UAE businesses: verified sign-in across cloud and on-premises systems. Book an access review.";

type ShareImage = Awaited<ReturnType<typeof bannerShareImage>>;
const shareImage = () => bannerShareImage(data.hero);

export async function identityAccessManagementMetadata(): Promise<Metadata> {
  const img = await shareImage();
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US", // as given in the handoff
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: img ? [{ ...img, secureUrl: img.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: img ? [{ url: img.url, alt: img.alt }] : undefined,
    },
  };
}

export const identityAccessManagementViewport: Viewport = { themeColor: "#114a9f" };

const offer = (name: string, description: string) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } });

// The handoff's JSON-LD. The business is the shared ProfessionalService block (businessRef), printed by the layout.
const blocks = (img: ShareImage): Record<string, unknown>[] => [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      publisher: businessRef,
    },
    about: { "@id": `${URL}#service` },
    mainEntity: { "@id": `${URL}#service` },
    breadcrumb: { "@id": `${URL}#breadcrumb` },
    publisher: businessRef,
    ...(img && {
      primaryImageOfPage: { "@type": "ImageObject", url: img.url, width: img.width, height: img.height, caption: img.alt },
    }),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
      { "@type": "ListItem", position: 2, name: "Cybersecurity", item: `${CANONICAL_SITE}/cyber-security-solutions-dubai` },
      { "@type": "ListItem", position: 3, name: "Identity & Access Management", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${URL}#service`,
    name: "Identity and Access Management Solutions",
    serviceType: "Identity and Access Management (IAM), Multi-Factor Authentication (MFA) and Single Sign-On (SSO)",
    url: URL,
    description:
      "GS IT deploys identity and access management, multi-factor authentication and single sign-on that verify every user across cloud and on-premises systems for businesses across the UAE.",
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    mainEntityOfPage: { "@id": `${URL}#webpage` },
    ...(img && { image: img.url }),
    isRelatedTo: [
      { "@type": "Service", name: "Privileged Access Management", url: `${CANONICAL_SITE}/privileged-access-management-dubai` },
      { "@type": "Service", name: "Secure Remote Access (VPN & ZTNA)", url: `${CANONICAL_SITE}/secure-remote-access-dubai` },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IAM & MFA Solutions",
      itemListElement: [
        offer("Single Sign-On (SSO)", "One login that carries a verified identity across every application without repeated sign-ins."),
        offer("Multi-Factor Authentication (MFA)", "A second verification step beyond passwords that blocks access even after credentials leak."),
        offer(
          "Phishing-Resistant & Passwordless MFA",
          "FIDO2 security keys, passkeys and Windows Hello tie each login to the real site, so phishing pages fail.",
        ),
        offer(
          "MFA for VPN, RDP & Legacy Apps",
          "RADIUS and agent-based connectors add MFA to VPN gateways, RDP servers and older apps without SAML support.",
        ),
        offer(
          "Conditional Access Policies",
          "Sign-in rules weigh user, device health and location before allowing access or asking for another factor.",
        ),
        offer(
          "Self-Service Password Reset",
          "Staff reset forgotten passwords themselves after an MFA check, which takes those tickets off your helpdesk.",
        ),
        offer("Identity Governance", "Rules that decide who gets access to what and pull that access back the moment a role changes."),
        offer(
          "Directory Services & Hybrid Identity",
          "A central directory that every application checks before granting entry, synced between Active Directory and Entra ID.",
        ),
        offer("Customer Identity Management", "Customer identity and access management for logins on client portals and public-facing apps."),
      ],
    },
  },
  {
    // mainEntity is filled from the visible FAQ by withVisibleFaq, so the two always match
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    isPartOf: { "@id": `${URL}#webpage` },
  },
];

export async function identityAccessManagementJsonLd() {
  const faq = section(data, "ia-faq", "faq").items;
  return JSON.stringify(withVisibleFaq(blocks(await shareImage()), faq), schemaFilter).replace(/</g, "\\u003c");
}
