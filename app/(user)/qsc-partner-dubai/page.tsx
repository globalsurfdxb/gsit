import type { Metadata } from "next";
import Index from "@/app/components/QscPartnerDubai/Index";
import { seo, faqHeaderData } from "@/app/components/QscPartnerDubai/data";
import { contactData } from "@/app/components/common/data";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}${seo.url}`;
const ogImage = { url: `${SITE}${seo.image}`, width: 2700, height: 1000, alt: seo.imageAlt };

export const metadata: Metadata = {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(URL) },
    robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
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

// Organization, WebPage, FAQ and breadcrumb structured data, as in the handoff
const orgId = `${SITE}/#organization`;
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": orgId,
        name: "GS IT",
        legalName: "Global Surf IT Infrastructure",
        url: SITE,
        telephone: contactData.phone,
        email: contactData.email,
        address: {
            "@type": "PostalAddress",
            streetAddress: "SIT Tower, Dubai Silicon Oasis",
            postOfficeBoxNumber: "13653",
            addressLocality: "Dubai",
            addressCountry: "AE",
        },
    },
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: seo.title,
        description: seo.description,
        inLanguage: "en-AE",
        about: { "@type": "Brand", name: "QSC" },
        mentions: [
            { "@type": "Brand", name: "Q-SYS" },
            { "@type": "Brand", name: "QSC Audio" },
        ],
        publisher: { "@id": orgId },
        primaryImageOfPage: ogImage.url,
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
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "QSC Partner Dubai", item: URL },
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
