import type { Metadata } from "next";
import Index from "@/app/components/CommercialTvs/Index";
import { seo, faqHeaderData, itemList, PAGE_PATH } from "@/app/components/CommercialTvs/data";
import { SITE } from "@/app/components/common/site";

const URL = `${SITE}${PAGE_PATH}`;
const IMAGE = `${SITE}${seo.image}`;

export const metadata: Metadata = {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: URL },
    openGraph: {
        type: "website",
        siteName: "GS IT",
        locale: "en_AE",
        url: URL,
        title: seo.ogTitle,
        description: seo.ogDescription,
        images: [{ url: IMAGE, width: 2172, height: 724, alt: seo.imageAlt }],
    },
    twitter: {
        card: "summary_large_image",
        title: seo.ogTitle,
        description: seo.ogDescription,
        images: [IMAGE],
    },
};

// Breadcrumb, collection (plain ListItems: no product pages or offers yet) and FAQ structured data
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Commercial TVs", item: URL },
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Commercial TVs in Dubai",
        url: URL,
        description: seo.description,
        provider: {
            "@type": "Organization",
            name: "GS IT",
            url: `${SITE}/`,
            address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
        },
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
