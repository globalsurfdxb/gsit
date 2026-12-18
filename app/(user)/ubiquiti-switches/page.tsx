import type { Metadata } from "next";
import Index from "@/app/components/UbiquitiCategory/Switches";
import { seo, faqHeaderData, itemList, PAGE_PATH, HERO } from "@/app/components/UbiquitiCategory/switches-data";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}${PAGE_PATH}`;
const IMAGE = `${SITE}${HERO}`;

export const metadata: Metadata = {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(URL) },
    openGraph: {
        type: "website",
        siteName: "GS IT",
        locale: "en_AE",
        url: URL,
        title: seo.title,
        description: seo.description,
        images: [{ url: IMAGE, width: 1794, height: 794, alt: seo.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [IMAGE] },
};

// Collection (every access point), breadcrumb and FAQ structured data
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Ubiquiti Switches in Dubai",
        url: URL,
        description: seo.description,
        about: { "@type": "Brand", name: "Ubiquiti" },
        primaryImageOfPage: IMAGE,
        mainEntity: {
            "@type": "ItemList",
            numberOfItems: itemList.length,
            itemListElement: itemList.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: `${SITE}${it.path}` })),
        },
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "GS IT Store", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Ubiquiti", item: URL },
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
