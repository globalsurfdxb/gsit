import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { ROBOTS, ROUTES } from "../shared/it-infrastructure-shared";
import { managedWifiSolutionsDubai as page } from "./data";

// Head tags and JSON-LD for /managed-wifi-solutions-dubai, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the hero images and their alt text and the FAQs, stays in ./data.ts.
// The shared CyberSolutions/seo.ts (solutionMetadata, solutionJsonLd) is left for the other solution pages.

const PATH = `/${page.slug}`;
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Managed Wi-Fi Dubai | Business Wi-Fi Solutions | GS IT";
const DESCRIPTION =
  "Managed Wi-Fi in Dubai for offices, hotels, retail and warehouses. GS IT surveys, designs, deploys and monitors secure business Wi-Fi under an SLA.";
const OG_TITLE = "Managed Wi-Fi Solutions in Dubai | GS IT";
const OG_DESCRIPTION =
  "Secure, consistent business Wi-Fi for employees, guests, voice devices and operational systems, designed, deployed and monitored by GS IT.";
// This page keeps its banner in hero.image (desktop) and hero.mobbanner (phones); one alt for every screen.
// The handoff's managed-wifi-dubai-og.jpg is the same file as the mobile banner, so the share image follows the mobile banner.
const BANNER = {
  mobbanner: page.hero.mobbanner,
  backgroundImage: page.hero.image.src,
  backgroundImageAlt: page.hero.image.alt,
};

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function managedWifiSolutionsDubaiMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(BANNER);
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots(ROBOTS),
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

const faq = page.sections.find((s) => s.type === "faq");
// Schema image: the same banner as the share image (the mobile banner, 920 × 765, read from the file),
// on the site where the files are served
const IMAGE = `${SITE}${BANNER.mobbanner ?? BANNER.backgroundImage}`;

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. The handoff's WebPage names its WebSite inline (no #website @id), so this page has no WebSite block.
// BreadcrumbList is the page's earlier block on the live domain; schemaFilter hides it and the WebPage "breadcrumb" field for now.
// The FAQPage questions follow the visible FAQ.
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: "GS IT", url: `${CANONICAL_SITE}/` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: IMAGE,
        width: 920,
        height: 765,
        caption: BANNER.backgroundImageAlt,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Managed Wi-Fi Solutions in Dubai",
      serviceType: "Managed Wi-Fi",
      description:
        "Business and managed Wi-Fi in Dubai: wireless surveys, controller or cloud-managed access points, role-based SSIDs, guest access, authentication, RF optimization, roaming and usage visibility, with 24/7 monitoring and support.",
      url: URL,
      image: IMAGE,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", name: "Businesses in the UAE that need an operated Wi-Fi network" },
      brand: ["Cisco", "HPE Aruba Networking", "Fortinet", "Ubiquiti UniFi", "TP-Link Omada", "Huawei eKit"].map((name) => ({
        "@type": "Brand",
        name,
      })),
      isRelatedTo: [
        { "@type": "Service", name: "Wi-Fi solutions", url: canonicalUrl(ROUTES.wifi) },
        { "@type": "Service", name: "Switching and routing", url: canonicalUrl(ROUTES.switching) },
        { "@type": "Service", name: "Structured cabling", url: canonicalUrl(ROUTES.cabling) },
        { "@type": "Service", name: "IT AMC", url: canonicalUrl(ROUTES.itAmc) },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Managed Wi-Fi scope",
        itemListElement: [
          "Survey & design",
          "Installation & setup",
          "Monitoring & faults",
          "Changes & updates",
          "Hardware issues",
          "Internet line coordination",
          "Reporting",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Network Solutions", item: canonicalUrl(ROUTES.networkSolutions) },
        { "@type": "ListItem", position: 3, name: "Managed Wi-Fi Solutions in Dubai", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      isPartOf: { "@id": `${URL}#webpage` },
    },
  ],
  faq?.type === "faq" ? faq.items : [],
);

export const managedWifiSolutionsDubaiJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
