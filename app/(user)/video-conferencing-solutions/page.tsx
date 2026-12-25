import type { Metadata } from "next";
import Index from "../../components/VideoConferencing/Index";
import { seo, faqHeaderData } from "@/app/components/VideoConferencing/data";
import { faqQuestions } from "@/app/components/common/faqSchema";
import { SITE, CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/video-conferencing-solutions") },
    title: seo.title,
    description: seo.description,
    openGraph: {
        siteName: seo.openGraph.siteName,
        locale: seo.openGraph.locale,
        title: seo.openGraph.title,
        description: seo.openGraph.description,
        type: seo.openGraph.type,
        url: seo.openGraph.url,
        images: [seo.openGraph.image],
    },
    twitter: {
        card: "summary_large_image",
        title: seo.openGraph.title,
        description: seo.openGraph.description,
        images: [{ url: seo.openGraph.image.url, alt: seo.openGraph.image.alt }],
    },
};

// Service, FAQPage and VideoObject (ProfessionalService comes from the shared layout), as in the SEO handoff:
// ids and page URLs on the live domain, images on SITE.
const URL = `${CANONICAL_SITE}/video-conferencing-solutions`;
const ORG = { "@id": `${CANONICAL_SITE}/#organization` };
const webPage = { "@type": "WebPage", "@id": URL };

const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "Video Conferencing Solutions in Dubai",
        serviceType: "Video Conferencing System Design, Supply, Installation and Support",
        url: URL,
        description:
            "GS IT designs, supplies, installs and supports video conferencing systems for meeting rooms, boardrooms, huddle rooms and training spaces in Dubai and the UAE.",
        image: `${SITE}/assets/images/video-conf/custom-solution/large-room.jpeg`,
        provider: ORG,
        areaServed: [
            { "@type": "City", name: "Dubai" },
            { "@type": "Country", name: "United Arab Emirates" },
        ],
        mainEntityOfPage: webPage,
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        // Built from the visible FAQ, so editing the FAQ updates the schema too
        mainEntity: faqQuestions(faqHeaderData.faqData),
    },
    {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "@id": `${URL}#video`,
        name: "Meeting Room Solutions in Dubai",
        description:
            "Discover GS IT's video conferencing and meeting room solutions designed to enable seamless communication and business collaboration.",
        thumbnailUrl: ["https://i.ytimg.com/vi/54vSCMJ7piE/hqdefault.jpg"],
        uploadDate: "2021-09-05",
        duration: "PT1M41S",
        embedUrl: "https://www.youtube.com/embed/54vSCMJ7piE",
        publisher: ORG,
        mainEntityOfPage: webPage,
    },
];

const page = async () => {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c"),
                }}
            />
            <Index />
        </>
    );
};

export default page;
