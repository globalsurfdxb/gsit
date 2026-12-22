import type { Metadata } from "next";
import Index from "@/app/components/NeatVideoConferencing/Index";
import { seo, catalogueData, faqHeaderData } from "@/app/components/NeatVideoConferencing/data";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}${seo.url}`;
const ogImage = { url: `${SITE}${seo.image}`, width: 920, height: 765, alt: seo.imageAlt };

export const metadata: Metadata = {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(URL) },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
        type: "website",
        siteName: "GS IT",
        locale: "en_AE",
        url: URL,
        title: seo.title,
        description: seo.description,
        images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [ogImage.url] },
};

// CollectionPage (every Neat device), breadcrumb and FAQ structured data
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Neat video conferencing systems",
        url: URL,
        description: seo.description,
        mainEntity: {
            "@type": "ItemList",
            numberOfItems: catalogueData.products.length,
            itemListElement: catalogueData.products.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: p.title,
                url: `${SITE}${p.href}`,
            })),
        },
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "GS IT Store" },
            { "@type": "ListItem", position: 2, name: "Video Conferencing" },
            { "@type": "ListItem", position: 3, name: "Neat", item: URL },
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
