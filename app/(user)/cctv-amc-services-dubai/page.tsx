import type { Metadata } from "next";
import Index from "@/app/components/CctvAmc/Index";
import { seo, faqHeaderData } from "@/app/components/CctvAmc/data";
import { contactData } from "@/app/components/common/data";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}${seo.url}`;
const ogImage = { url: `${SITE}${seo.image}`, width: 920, height: 765, alt: seo.imageAlt };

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

// ProfessionalService, WebPage, BreadcrumbList, Service and FAQPage, as in the handoff
const orgId = `${SITE}/#organization`;
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": orgId,
        name: "GS IT",
        legalName: "Global Surf IT Infrastructure",
        url: `${SITE}/`,
        telephone: contactData.phone,
        email: contactData.email,
        address: {
            "@type": "PostalAddress",
            streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
            addressLocality: "Dubai",
            addressRegion: "Dubai",
            postalCode: "13653",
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
        inLanguage: "en",
        publisher: { "@id": orgId },
        primaryImageOfPage: { "@type": "ImageObject", url: ogImage.url, width: ogImage.width, height: ogImage.height },
        breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${URL}#breadcrumb`,
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "CCTV Solutions", item: `${SITE}/cctv-solutions` },
            { "@type": "ListItem", position: 3, name: "CCTV AMC and Maintenance", item: URL },
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "CCTV AMC (Annual Maintenance Contract) in Dubai",
        serviceType: "CCTV annual maintenance contract",
        description:
            "GS IT provides CCTV preventive maintenance, recording and storage checks, DVR/NVR, network and power maintenance, and CCTV repair in Dubai, on one-time visits or under a comprehensive or non-comprehensive annual maintenance contract with a service report after every visit.",
        url: URL,
        image: ogImage.url,
        provider: { "@id": orgId },
        areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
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
