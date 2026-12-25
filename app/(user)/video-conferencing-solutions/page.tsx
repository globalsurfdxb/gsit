import type { Metadata } from "next";
import Index from "../../components/VideoConferencing/Index";
import { seo, faqHeaderData } from "@/app/components/VideoConferencing/data";
import { faqQuestions } from "@/app/components/common/faqSchema";
import { CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/video-conferencing-solutions") },
    title: seo.title,
    description: seo.description,
    openGraph: {
        siteName: seo.openGraph.siteName,
        locale: seo.openGraph.locale,
        title: seo.openGraph.title,
        description: seo.openGraph.description,
        type: seo.openGraph.type,
        url: seo.openGraph.url,
        images: [seo.openGraph.image],
    },
    twitter: {
        card: "summary_large_image",
        title: seo.openGraph.title,
        description: seo.openGraph.description,
        images: [{ url: seo.openGraph.image.url, alt: seo.openGraph.image.alt }],
    },
};

// FAQPage (ProfessionalService comes from the shared layout); id on the live domain
const URL = `${CANONICAL_SITE}/video-conferencing-solutions`;

const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        // Built from the visible FAQ, so editing the FAQ updates the schema too
        mainEntity: faqQuestions(faqHeaderData.faqData),
    },
];

const page = async () => {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c"),
                }}
            />
            <Index />
        </>
    );
};

export default page;
