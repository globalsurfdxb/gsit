import type { Metadata } from "next";
import Index from "@/app/components/BoseProfessionalPartnerDubai/Index";
import { seo, faqHeaderData } from "@/app/components/BoseProfessionalPartnerDubai/data";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}/bose-professional-partner-dubai`;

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
        images: [
            {
                url: `${SITE}${seo.image}`,
                secureUrl: `${SITE}${seo.image}`,
                type: "image/jpeg",
                width: 920,
                height: 765,
                alt: "Two black Bose Professional loudspeakers",
            },
        ],
    },
};

// Breadcrumb and FAQ structured data
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Bose Professional Partner Dubai", item: URL },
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
