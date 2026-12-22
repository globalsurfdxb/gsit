import type { Metadata } from "next";
import Index from "@/app/components/OneScreenCategory/Index";
import { seo, rangeData, faqHeaderData } from "@/app/components/OneScreenCategory/data";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}${seo.url}`;
const ogImage = { url: `${SITE}${seo.image}`, width: seo.imageWidth, height: seo.imageHeight, type: seo.imageType, alt: seo.imageAlt };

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
        images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [ogImage] },
};

// CollectionPage (every display in the range), FAQ and breadcrumb structured data
const products = rangeData.tiers.flatMap((t) => t.products);
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "OneScreen Touchscreens & LED Video Walls in Dubai",
        url: URL,
        description: seo.description,
        isPartOf: { "@type": "WebSite", name: "GS IT", url: `${SITE}/` },
        mainEntity: {
            "@type": "ItemList",
            numberOfItems: products.length,
            itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}${p.href}`, name: `OneScreen ${p.name}` })),
        },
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
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "GS IT Store", item: `${SITE}/store` },
            { "@type": "ListItem", position: 2, name: "OneScreen", item: URL },
        ],
    },
];

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <Index />
    </>
);

export default page;
