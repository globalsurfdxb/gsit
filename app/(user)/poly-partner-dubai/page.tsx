import type { Metadata } from "next";
import Index from "@/app/components/PolyPartnerDubai/Index";
import { seo, faqHeaderData, PAGE_PATH } from "@/app/components/PolyPartnerDubai/data";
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
        images: [{ url: IMAGE, width: 1200, height: 630, alt: "HP Poly meeting room supplied by GS IT in Dubai" }],
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [IMAGE] },
};

// Organization, breadcrumb and FAQ structured data
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "GS IT",
        url: `${SITE}/`,
        logo: `${SITE}/assets/images/gs-it.svg`,
        address: { "@type": "PostalAddress", streetAddress: "901, SIT Tower, Dubai Silicon Oasis", addressLocality: "Dubai", addressCountry: "AE" },
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "HP Poly Partner Dubai", item: URL },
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
