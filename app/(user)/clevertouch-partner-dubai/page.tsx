import type { Metadata } from "next";
import Index from "@/app/components/ClevertouchPartnerDubai/Index";
import { seo, faqHeaderData } from "@/app/components/ClevertouchPartnerDubai/data";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";

const URL = `${SITE}/clevertouch-partner-dubai`;

export const metadata: Metadata = {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(URL) },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
        type: "website",
        siteName: "GS IT",
        url: URL,
        title: seo.title,
        description: seo.description,
        images: [
            {
                url: `${SITE}${seo.ogImage}`,
                secureUrl: `${SITE}${seo.ogImage}`,
                type: "image/jpeg",
                width: 920,
                height: 765,
                alt: "Team meeting in front of a wall-mounted Clevertouch interactive display",
            },
        ],
    },
    twitter: { card: "summary_large_image" },
};

// WebPage and FAQ structured data
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: seo.title,
        url: URL,
        description: seo.description,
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <Index />
    </>
);

export default page;
