import type { Metadata } from "next";
import Index from "@/app/components/SophosPartnerDubai/Index";
import { seo, faqHeaderData } from "@/app/components/SophosPartnerDubai/data";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}/sophos-partner-dubai`;

export const metadata: Metadata = {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(URL) },
    openGraph: {
        type: "website",
        siteName: "GS IT",
        url: URL,
        title: seo.title,
        description: seo.description,
        images: [`${SITE}${seo.image}`],
    },
};

// Organization, breadcrumb and FAQ structured data
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "GS IT",
        legalName: "Global Surf IT Infrastructure",
        url: `${SITE}/`,
        logo: `${SITE}/assets/images/logo.svg`,
        address: {
            "@type": "PostalAddress",
            streetAddress: "SIT Tower, Dubai Silicon Oasis",
            postOfficeBoxNumber: "13653",
            addressLocality: "Dubai",
            addressCountry: "AE",
        },
        slogan: "One Partner. Every Layer of Your IT.",
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Sophos Partner in Dubai", item: URL },
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqHeaderData.faqData.map((f) => ({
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
