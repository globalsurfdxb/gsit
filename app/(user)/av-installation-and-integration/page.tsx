import type { Metadata } from "next";
import Index from "@/app/components/AvInstallationIntegration/Index";
import rawData from "@/app/components/AvInstallationIntegration/data.json";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { contactData } from "@/app/components/common/data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Same data the page renders ({years}-style tokens filled), so the schema matches what visitors see
const data = fillPortfolio(rawData);

const URL = canonicalUrl("/av-installation-and-integration");
const title = "AV Installation & Integration in Dubai | GS IT";
// Open Graph and Twitter text (the meta description below is separate)
const socialDescription =
    "Professional AV installation & integration in Dubai. We mount, connect, and program your systems for seamless meetings. Get your quote today.";
// The mobile banner (716×732, its real size)
const ogImage = {
    url: `${SITE}${data.bannerData.mobbanner}`,
    width: 716,
    height: 732,
    alt: data.bannerData.heading.replace(/\s+/g, " ").trim(),
};

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title,
  description:
    // "GS IT mounts and installs displays, audio, cameras and control, makes the interior modifications they need, and integrates everything with your network and meeting platform. Every room is tested before handover.",
    "GS IT provides AV installation and integration in Dubai, including equipment mounting, cabling, system programming, testing and commissioning.",
  openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
      title,
      description: socialDescription,
      images: [ogImage],
  },
  twitter: { card: "summary_large_image", title, description: socialDescription, images: [ogImage.url] },
};

// LocalBusiness, Service and FAQPage, as in the SEO handoff. The FAQ comes from the visible FAQ, so the two cannot drift.
const orgId = `${SITE}/#organization`;
const areaServed = [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
];
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": orgId,
        name: "GS IT",
        legalName: "Global Surf IT Infrastructure",
        url: `${SITE}/`,
        logo: `${SITE}/assets/images/gs-it.svg`,
        telephone: contactData.phone,
        email: contactData.email,
        address: {
            "@type": "PostalAddress",
            streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
            addressLocality: "Dubai",
            addressRegion: "Dubai",
            postOfficeBoxNumber: "13653",
            addressCountry: "AE",
        },
        areaServed,
        sameAs: [
            "https://twitter.com/gsituae",
            "https://www.facebook.com/gsituae/",
            "https://www.linkedin.com/company/gsituae/",
            "https://www.instagram.com/gsituae/",
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "AV Installation & Integration Services in Dubai",
        alternateName: "Audio Visual Installation and Integration",
        serviceType: "AV Installation and Integration",
        category: "Audio Visual Installation and Integration Services",
        url: URL,
        description:
            "GS IT provides professional AV installation and integration services in Dubai, covering equipment mounting, interior modifications, structured cabling, device connectivity, signal routing, audio processing, control system programming, meeting platform integration, testing and handover.",
        provider: {
            "@type": "LocalBusiness",
            "@id": orgId,
            name: "GS IT",
            legalName: "Global Surf IT Infrastructure",
            url: `${SITE}/`,
        },
        areaServed,
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        url: URL,
        inLanguage: "en",
        mainEntity: data.faqHeaderData.faqData.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
    },
];

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <Index />
    </>
);

export default page;
