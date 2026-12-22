import type { Metadata } from "next";
import Index from "../../components/ResidentItEngineerAmc/Index";
import { CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessSchema, businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { bannerData, faqHeaderData, sixFeaturesGridData } from "@/app/components/ResidentItEngineerAmc/data";

// og:url on the live domain, same as the canonical
const URL = canonicalUrl("/resident-it-engineer-amc");
const OG_TITLE = "Resident IT Engineer AMC in Dubai | GS IT";
const OG_DESCRIPTION =
  "A dedicated GS IT engineer at your office every business day, backed by helpdesk, L2/L3 and specialist teams across IT, network, cloud and security.";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(bannerData);
  const images = shareImage ? [shareImage] : undefined;
  return {
  title: "Resident IT Engineer AMC in Dubai | Onsite IT Support | GS IT",
  description:
    "Get a resident IT engineer in Dubai from GS IT for daily onsite IT support, preventive maintenance and expert technical assistance. Get a quote.",
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_AE",
    url: URL,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images,
  },
  twitter: {
    card: "summary_large_image",
    site: "@gsituae",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images,
  },
  };
}

// Schema from the SEO handoff: ProfessionalService, WebPage, Service and FAQPage
const PAGE_NAME = "Resident IT Engineer AMC in Dubai | Onsite IT Support | GS IT";
const areaServed = [
  { "@type": "City", name: "Dubai" },
  { "@type": "Country", name: "United Arab Emirates" },
];

// Schema image: the same image as the share image
type ShareImage = Awaited<ReturnType<typeof bannerShareImage>>;
const buildJsonLd = (shareImage: ShareImage) => [
  // GS IT business entity from the single source (common/businessSchema.ts)
  businessSchema("ProfessionalService"),
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: PAGE_NAME,
    description:
      "Get a dedicated resident IT engineer at your Dubai office. GS IT covers daily onsite support, preventive checks and L2/L3 escalation under one AMC.",
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      publisher: businessRef,
    },
    about: { "@id": `${URL}#service` },
    primaryImageOfPage: shareImage && { "@type": "ImageObject", url: shareImage.url, width: shareImage.width, height: shareImage.height },
    breadcrumb: { "@id": `${URL}#breadcrumb` },
    publisher: businessRef,
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${URL}#service`,
    name: "Resident IT Engineer AMC in Dubai",
    alternateName: "Dedicated Onsite IT Engineer",
    serviceType: "Resident IT engineer annual maintenance contract",
    category: "Managed IT support",
    url: URL,
    description:
      "GS IT places a qualified, dedicated engineer at your office to manage daily IT support, preventive maintenance, and hands-on infrastructure tasks, backed by helpdesk, L2/L3 and central specialist teams.",
    provider: businessRef,
    areaServed,
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Businesses that need a dedicated onsite IT engineer",
    },
    image: shareImage?.url,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "What our resident IT engineer delivers",
      // The six "What Our IT Engineer Delivers" cards, line breaks removed
      itemListElement: [...sixFeaturesGridData.leftItems, ...sixFeaturesGridData.rightItems].map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title.replace(/\s+/g, " ").trim(),
          description: item.description,
        },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    isPartOf: { "@id": `${URL}#webpage` },
    mainEntity: faqHeaderData.faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
];

const page = async () => {
  const jsonLd = buildJsonLd(await bannerShareImage(bannerData));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }}
      />
      <Index />
    </>
  );
};

export default page;
