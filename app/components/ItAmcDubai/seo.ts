import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { faqQuestions } from "@/app/components/common/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { BannerFormItem, coverageModelsData, faqHeaderData, seeITData, videoData } from "./data";

// Head tags and JSON-LD for /it-amc-dubai
const PATH = "/it-amc-dubai";
const PAGE_URL = `${SITE}${PATH}`; // og:url (unchanged)
const SCHEMA_URL = canonicalUrl(PATH); // schema url and @ids (live domain)

const OG_TITLE = "IT AMC Services in Dubai | GS IT";
const OG_DESCRIPTION =
  "Get reliable IT AMC services in Dubai with 24/7 IT support, 0–10 minute remote response, onsite engineers and SLA-backed annual maintenance contracts from GS IT.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function itAmcMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(BannerFormItem);
  return {
    alternates: { canonical: canonicalUrl(PATH) },
    metadataBase: new URL(SITE),
    title: "IT AMC Services in Dubai | IT Annual Maintenance Contract | GS IT",
    description:
      "GS IT offers IT AMC services in Dubai with 24/7 IT support, 0–10 minute remote response, onsite engineers and SLA-backed annual maintenance contracts. Get a quote.",
    openGraph: {
      siteName: "GS IT - IT Solutions Company Dubai",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      type: "website",
      url: PAGE_URL,
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// VideoObject from a video section's data: embed address from videoUrl, watch address from its YouTube ID
const videoObject = (
  video: { mobthumbnail: string; videoUrl: string },
  details: { name: string; description: string; uploadDate: string; duration: string },
) => ({
  "@type": "VideoObject",
  name: details.name,
  description: details.description,
  thumbnailUrl: `${SITE}${video.mobthumbnail}`,
  uploadDate: details.uploadDate,
  duration: details.duration,
  embedUrl: video.videoUrl,
  url: `https://www.youtube.com/watch?v=${video.videoUrl.split("/embed/")[1]}`,
  publisher: businessRef,
});

// Four separate JSON-LD blocks (Service, two VideoObjects, FAQPage), each printed in its own <script> tag.
// ProfessionalService comes from the shared layout (single source); items here point at it with businessRef
const blocks: Record<string, unknown>[] = [
  {
    "@type": "Service",
    "@id": `${SCHEMA_URL}#service`,
    name: "IT Annual Maintenance Contract (IT AMC) in Dubai",
    alternateName: "360° IT AMC Dubai",
    serviceType: "IT Annual Maintenance Contract (AMC)",
    category: "IT Annual Maintenance Services",
    url: SCHEMA_URL,
    description:
      "GS IT provides comprehensive 360° IT Annual Maintenance Contract services in Dubai, covering proactive IT maintenance, remote and onsite IT support, infrastructure monitoring, cybersecurity, cloud management and SLA-based technical support for businesses.",
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Small and medium-sized businesses and large enterprises",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IT AMC Service Offerings",
      // Built from the visible "Our Coverage Types" cards, so editing a card's title or text updates the schema too
      itemListElement: coverageModelsData.models.map((m) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: m.title, description: m.description },
      })),
    },
  },
  // Thumbnail and video address come from the page's video data, so swapping a video updates its schema too
  videoObject(videoData, {
    name: "IT AMC Dubai | Managed IT AMC Solutions in Dubai",
    description:
      "GS IT is a leading IT AMC service provider in Dubai with easy-to-manage and reliable IT support solutions for businesses of all sizes.",
    uploadDate: "2021-12-17",
    duration: "PT1M51S",
  }),
  videoObject(seeITData, {
    name: "How to contact GS IT for your IT AMC support",
    description: "We provide IT AMC support through on-site visit by engineers and help-desk portal services.",
    uploadDate: "2021-12-17",
    duration: "PT2M9S",
  }),
  {
    "@type": "FAQPage",
    "@id": `${SCHEMA_URL}#faq`,
    mainEntity: faqQuestions(faqHeaderData.faqData),
  },
];

/** One JSON string per block, each with its own @context; the page prints each in a separate script tag. */
export const itAmcJsonLd = () =>
  blocks.map((b) => JSON.stringify({ "@context": "https://schema.org", ...b }).replace(/</g, "\\u003c"));
