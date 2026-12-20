import type { Metadata } from "next";
import Index from "@/app/components/HpPolyVideoConferencing/Index";
import { seo, faqHeaderData, itemList, PAGE_PATH } from "@/app/components/HpPolyVideoConferencing/data";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}${PAGE_PATH}`;
const IMAGE = `${SITE}${seo.image}`;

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
        images: [{ url: IMAGE, width: 920, height: 765, alt: "Video meeting in a conference room with a Poly video bar and touch controller" }],
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [IMAGE] },
};

// Collection (every phone), breadcrumb and FAQ structured data
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "HP Poly Video Conferencing in Dubai",
        url: URL,
        description: seo.description,
        about: { "@type": "Brand", name: "HP Poly" },
        mainEntity: {
            "@type": "ItemList",
            numberOfItems: itemList.length,
            itemListElement: itemList.map((it, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: it.name,
                url: `${URL}${it.anchor}`,
                image: `${SITE}${it.image}`,
            })),
        },
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "HP Poly Video Conferencing", item: URL },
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
