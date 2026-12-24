import type { Metadata } from "next";
import Index from "../../components/ItAmcDubai/Index";
import {
    faqHeaderData,
    seeITData,
    videoData,
} from "../../components/ItAmcDubai/data";
import { SITE, canonicalUrl } from "../../components/common/site";
import { businessRef } from "../../components/common/businessSchema";

const pageUrl = `${SITE}/it-amc-dubai`;
const socialImage = {
    url: "/assets/images/itamc/banner-mob1.jpeg",
    alt: "GS IT Managed IT AMC Services and Technical Support in Dubai",
};

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/it-amc-dubai") },
    metadataBase: new URL(SITE),
    title: "IT AMC Services in Dubai | IT Annual Maintenance Contract | GS IT",
    description:
        "GS IT offers IT AMC services in Dubai with 24/7 IT support, 0–10 minute remote response, onsite engineers and SLA-backed annual maintenance contracts. Get a quote.",
    openGraph: {
        siteName: "GS IT - IT Solutions Company Dubai",
        title: "IT AMC Services in Dubai | GS IT",
        description:
            "Get reliable IT AMC services in Dubai with 24/7 IT support, 0–10 minute remote response, onsite engineers and SLA-backed annual maintenance contracts from GS IT.",
        type: "website",
        url: pageUrl,
        images: [socialImage],
    },
    twitter: {
        card: "summary_large_image",
        title: "IT AMC Services in Dubai | GS IT",
        description:
            "Get reliable IT AMC services in Dubai with 24/7 IT support, 0–10 minute remote response, onsite engineers and SLA-backed annual maintenance contracts from GS IT.",
        images: socialImage,
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    // ProfessionalService comes from the shared layout (single source); items here point at it with businessRef
    "@graph": [
        {
            "@type": "Service",
            "@id": `${pageUrl}#service`,
            name: "IT Annual Maintenance Contract (IT AMC) in Dubai",
            alternateName: "360° IT AMC Dubai",
            serviceType: "IT Annual Maintenance Contract (AMC)",
            category: "IT Annual Maintenance Services",
            url: pageUrl,
            description:
                "GS IT provides comprehensive 360° IT Annual Maintenance Contract services in Dubai, covering proactive IT maintenance, remote and onsite IT support, infrastructure monitoring, cybersecurity, cloud management and SLA-based technical support for businesses.",
            provider: businessRef,
            areaServed: [
                { "@type": "City", name: "Dubai" },
                { "@type": "Country", name: "United Arab Emirates" },
            ],
            audience: {
                "@type": "BusinessAudience",
                audienceType: "Small and medium-sized businesses and large enterprises",
            },
            hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "IT AMC Service Offerings",
                // Fixed text from the SEO handoff (not the visible coverage cards)
                itemListElement: [
                    ["Comprehensive AMC", "Full coverage including hardware, software, labor, and parts, with one flat monthly cost and zero surprise bills."],
                    ["Non-Comprehensive AMC", "Covers labor and preventive maintenance, while parts and hardware are replaced at cost, ideal for newer environments."],
                    ["24/7 IT Monitoring & NOC", "Our in-house NOC watches your network, servers, cloud and backups, and fixes most issues remotely. Take it standalone or with your AMC."],
                    ["Resident Engineer AMC", "A dedicated GS IT engineer is stationed at your premises full time, giving your own IT department without the hiring cost."],
                    ["Remote Only Support", "Reliable off-site technical assistance with expert IT engineers available around the clock for support."],
                    ["Structured Handover", "Already under AMC elsewhere? Upgrade to GS IT in 3 days with no service gaps. Learn more."],
                ].map(([name, description]) => ({
                    "@type": "Offer",
                    itemOffered: { "@type": "Service", name, description },
                })),
            },
        },
        {
            "@type": "VideoObject",
            "@id": `${pageUrl}#video-overview`,
            name: "IT AMC Dubai | Managed IT AMC Solutions in Dubai",
            description:
                "GS IT is a leading IT AMC service provider in Dubai with easy-to-manage and reliable IT support solutions for businesses of all sizes.",
            thumbnailUrl: `${SITE}${videoData.mobthumbnail}`,
            uploadDate: "2021-12-17",
            duration: "PT1M51S",
            embedUrl: "https://www.youtube.com/embed/g7nOktN0Jas",
            url: "https://www.youtube.com/watch?v=g7nOktN0Jas",
            publisher: businessRef,
            about: { "@id": `${pageUrl}#service` },
            isPartOf: { "@type": "WebPage", "@id": pageUrl },
        },
        {
            "@type": "VideoObject",
            "@id": `${pageUrl}#video-demonstration`,
            name: "How to contact GS IT for your IT AMC support",
            description:
                "We provide IT AMC support through on-site visit by engineers and help-desk portal services.",
            thumbnailUrl: `${SITE}${seeITData.mobthumbnail}`,
            uploadDate: "2021-12-17",
            duration: "PT2M9S",
            embedUrl: "https://www.youtube.com/embed/2kVbUEsn8uk",
            url: "https://www.youtube.com/watch?v=2kVbUEsn8uk",
            publisher: businessRef,
            about: { "@id": `${pageUrl}#service` },
            isPartOf: { "@type": "WebPage", "@id": pageUrl },
        },
        {
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: faqHeaderData.faqData.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
                },
            })),
        },
    ],
};

const page = async () => {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
                }}
            />
            <Index />
        </>
    );
};

export default page;
