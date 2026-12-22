import type { Metadata } from "next";
import Index from "@/app/components/SiraCctv/Index";
import { seo, faqHeaderData } from "@/app/components/SiraCctv/data";
import { contactData } from "@/app/components/common/data";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}${seo.url}`;
const ogImage = { url: `${SITE}${seo.image.url}`, width: seo.image.width, height: seo.image.height, type: seo.image.type, alt: seo.imageAlt };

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
        description: seo.shareDescription,
        images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.shareDescription, images: [ogImage] },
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
            { "@type": "ListItem", position: 3, name: "SIRA-Approved CCTV", item: URL },
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "SIRA-Approved CCTV Installation in Dubai",
        serviceType: "SIRA-approved CCTV installation and certification",
        description:
            "GS IT takes Dubai businesses through SIRA CCTV approval: site survey, SPC drawings, installation with SIRA-approved equipment, VideoGuard integrity monitoring setup, SIRA audit attendance and corrections, Security System Certification and the required CCTV AMC.",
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
