import type { Metadata } from "next";
import Index from "../../components/ResidentItEngineerAmc/Index";
import { SITE, CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { contactData } from "@/app/components/common/data";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { bannerData, faqHeaderData, sixFeaturesGridData } from "@/app/components/ResidentItEngineerAmc/data";

// og:url on the live domain, same as the canonical
const URL = canonicalUrl("/resident-it-engineer-amc");
const OG_TITLE = "Resident IT Engineer AMC in Dubai | GS IT";
const OG_DESCRIPTION =
  "A dedicated GS IT engineer at your office every business day, backed by helpdesk, L2/L3 and specialist teams across IT, network, cloud and security.";

// Share image: the mobile banner
const shareImage = {
  url: `${SITE}${bannerData.mobbanner}`,
  type: "image/webp",
  width: 1335,
  height: 1178,
  alt: "Office employees working at their computers, supported by a resident IT engineer from GS IT",
};

export const metadata: Metadata = {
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
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    site: "@gsituae",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [shareImage],
  },
};

// Schema from the SEO handoff: ProfessionalService, WebPage, Service and FAQPage
const ORG_ID = `${CANONICAL_SITE}/#organization`;
const PAGE_NAME = "Resident IT Engineer AMC in Dubai | Onsite IT Support | GS IT";
// Schema image: the mobile banner, same as the share image
const bannerImage = shareImage.url;
const areaServed = [
  { "@type": "City", name: "Dubai" },
  { "@type": "Country", name: "United Arab Emirates" },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: "GS IT",
    legalName: "Global Surf IT Infrastructure",
    url: `${CANONICAL_SITE}/`,
    logo: `${SITE}/assets/images/logo.svg`,
    image: `${SITE}/assets/images/logo.svg`,
    telephone: contactData.phone,
    email: contactData.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
      postOfficeBoxNumber: "13653",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    areaServed,
    sameAs: [
      "https://x.com/gsituae",
      "https://www.linkedin.com/company/gsituae/",
      "https://www.facebook.com/gsituae/",
      "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg",
    ],
  },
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
      publisher: { "@id": ORG_ID },
    },
    about: { "@id": `${URL}#service` },
    primaryImageOfPage: { "@type": "ImageObject", url: bannerImage, width: shareImage.width, height: shareImage.height },
    breadcrumb: { "@id": `${URL}#breadcrumb` },
    publisher: { "@id": ORG_ID },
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
    provider: { "@id": ORG_ID },
    areaServed,
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Businesses that need a dedicated onsite IT engineer",
    },
    image: bannerImage,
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
