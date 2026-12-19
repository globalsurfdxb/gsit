import type { Metadata } from "next";
import Index from "../../components/WirelessPresentation/Index";
import { faqHeaderData, overviewData } from "../../components/WirelessPresentation/data";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { businessSchema, businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}/wireless-presentation`;

const socialTitle = "Wireless Screen Sharing for Dubai Meeting Rooms | GS IT";
const socialDescription =
  "Share content from compatible laptops and mobile devices without a wired display connection. Explore wireless presentation solutions for your meeting rooms.";
// The mobile banner (716×724, its real size)
const ogImage = {
  url: "https://gsit-pink.vercel.app/assets/images/wireless-presetation/wireless-presentationmob1.jpeg",
  width: 716,
  height: 724,
  type: "image/jpeg",
  alt: "Laptop and wall-mounted display in a wireless presentation meeting room",
};

export const metadata: Metadata = {
  title: "Wireless Presentation Systems in Dubai | GS IT",
  description:
    "GS IT supplies, installs and supports wireless presentation systems in Dubai for meeting rooms, with secure screen sharing and BYOM integration. Get a quote.",
  alternates: { canonical: canonicalUrl("/wireless-presentation") },
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_AE",
    url: "https://www.gs-it.ae/wireless-presentation",
    title: socialTitle,
    description: socialDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
  },
};

// ProfessionalService, Service and FAQPage, as in the SEO handoff.
// The FAQ comes from the visible FAQ, so the two cannot drift.
const jsonLd = [
  businessSchema("ProfessionalService", {
    extra: {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "GS IT Wireless Presentation Solutions",
        itemListElement: [{ "@type": "Offer", itemOffered: { "@id": `${URL}#service` } }],
      },
    },
  }),
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${URL}#service`,
    name: "Wireless Presentation Systems",
    serviceType: "Wireless Presentation System Design, Installation and Support",
    url: URL,
    description:
      "GS IT designs, supplies, installs and supports wireless presentation systems for meeting rooms, boardrooms and training rooms across Dubai and the UAE.",
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    image: `${SITE}${overviewData.backgroundImage}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    mainEntity: faqHeaderData.faqData.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: f.answer.trim() },
    })),
  },
];

const page = async () => {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <Index />
      </>
    );
};

export default page;
