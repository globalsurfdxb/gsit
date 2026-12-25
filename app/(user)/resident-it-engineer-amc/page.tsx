import type { Metadata } from "next";
import Index from "../../components/ResidentItEngineerAmc/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { bannerData, faqHeaderData } from "@/app/components/ResidentItEngineerAmc/data";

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

// FAQPage (ProfessionalService comes from the shared layout)
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    mainEntity: faqHeaderData.faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
];

const page = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }}
    />
    <Index />
  </>
);

export default page;
