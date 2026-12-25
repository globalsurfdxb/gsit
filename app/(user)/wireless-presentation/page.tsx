import type { Metadata } from "next";
import Index from "../../components/WirelessPresentation/Index";
import { faqHeaderData } from "../../components/WirelessPresentation/data";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}/wireless-presentation`;

const socialTitle = "Wireless Screen Sharing for Dubai Meeting Rooms | GS IT";
const socialDescription =
  "Share content from compatible laptops and mobile devices without a wired display connection. Explore wireless presentation solutions for your meeting rooms.";
// The mobile banner (716×724, its real size)
const ogImage = {
  url: `${SITE}/assets/images/wireless-presetation/wireless-presentationmob1.jpeg`,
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

// FAQPage (ProfessionalService comes from the shared layout).
// The FAQ comes from the visible FAQ, so the two cannot drift.
const jsonLd = [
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
