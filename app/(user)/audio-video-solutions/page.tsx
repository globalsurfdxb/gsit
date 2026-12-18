import type { Metadata } from "next";
import Index from "../../components/AVSolutions/Index";
import { faqHeaderData } from "@/app/components/AVSolutions/data";
import { seo } from "@/app/components/AVSolutions/seo";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/audio-video-solutions") },
    title: seo.title,
    description: seo.description,
    openGraph: {
        siteName: seo.openGraph.siteName,
        title: seo.openGraph.title,
        description: seo.openGraph.description,
        type: seo.openGraph.type,
        url: seo.openGraph.url,
        images: [{ url: seo.openGraph.image.url, alt: seo.openGraph.image.alt }],
    },
};

const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqHeaderData.faqData.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
    },
    seo.structuredData.localBusiness,
    seo.structuredData.offerCatalog,
];

const page = async () => {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
                }}
            />
            <Index />
        </>
    );
};

export default page;
