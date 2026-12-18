import type { Metadata } from "next";
import Index from "@/app/components/QnapPartnerDubai/Index";
import { seo, faqHeaderData } from "@/app/components/QnapPartnerDubai/data";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}/qnap-partner-dubai`;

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
        images: [{ url: `${SITE}${seo.image}`, width: 1920, height: 450, alt: seo.imageAlt }],
    },
    twitter: {
        card: "summary_large_image",
        title: seo.title,
        description: seo.description,
        images: [`${SITE}${seo.image}`],
    },
};

// Breadcrumb, service and FAQ structured data
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "QNAP Partner in Dubai", item: URL },
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "QNAP NAS and cloud storage supply, installation and support",
        url: URL,
        brand: { "@type": "Brand", name: "QNAP" },
        provider: { "@type": "Organization", "@id": `${SITE}/#organization`, name: "GS IT", url: `${SITE}/` },
        areaServed: [
            { "@type": "City", name: "Dubai" },
            { "@type": "Country", name: "United Arab Emirates" },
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
