import { portfolioData } from "@/app/components/common/data";
import type { Metadata } from "next";
import Index from "../../components/ItAmcDubai/Index";
import {
    coverageModelsData,
    faqHeaderData,
    seeITData,
    videoData,
} from "../../components/ItAmcDubai/data";
import { SITE, canonicalUrl } from "../../components/common/site";
import { footerData } from "@/public/data/data";

const pageUrl = `${SITE}/it-amc-dubai`;
const socialImage = {
    url: "/assets/images/itamc/banner.jpeg",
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

const organization = {
    "@type": "Organization",
    "@id": `${SITE}/#organization`,
    name: "GS IT",
    legalName: "Global Surf IT Infrastructure",
    url: `${SITE}/`,
};

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "LocalBusiness",
            "@id": `${SITE}/#localbusiness`,
            name: "GS IT",
            legalName: "Global Surf IT Infrastructure",
            slogan: "One Partner. Every Layer of Your IT.",
            description:
                "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
            image: "https://www.gs-it.ae/images/logo.png",
            url: `${SITE}/`,
            telephone: footerData.contact.phone,
            email: footerData.contact.email,
            priceRange: "AED",
            address: {
                "@type": "PostalAddress",
                streetAddress: "SIT Tower, Dubai Silicon Oasis",
                addressLocality: "Dubai",
                postalCode: "13653",
                addressCountry: "UAE",
            },
            areaServed: {
                "@type": "Place",
                hasMap: "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: 25.117789,
                    longitude: 55.390675,
                },
            },
            openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "08:30",
                closes: "17:30",
            },
            sameAs: [
                "https://twitter.com/gsituae",
                "https://www.facebook.com/gsituae/",
                "https://www.linkedin.com/company/gsituae/",
                "https://www.instagram.com/gsituae/",
            ],
            aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: Number(portfolioData.google_score),
                ratingCount: 81,
                reviewCount: 81,
            },
            review: [
                {
                    "@type": "Review",
                    author: {
                        "@type": "Person",
                        name: "Sreejesh Sasikumar",
                        jobTitle: "IT Manager",
                        worksFor: {
                            "@type": "Organization",
                            name: "Chesterton",
                        },
                    },
                    reviewBody:
                        "GS-IT has proven to be an invaluable partner, far beyond the role of a mere vendor. They proactively address potential issues before they escalate, and swiftly manage any arising problems with remarkable efficiency. Special recognition goes to onsite support and the entire support engineering team for their outstanding responsiveness and meticulous attention to detail. Their unwavering dedication ensures smooth operations and exceptional service. Highly recommended.",
                },
            ],
        },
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
            provider: organization,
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
                itemListElement: coverageModelsData.models.map((model) => ({
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: model.title,
                        description: model.description,
                    },
                })),
            },
        },
        {
            "@type": "VideoObject",
            "@id": `${pageUrl}#video-overview`,
            name: "IT AMC Dubai | Managed IT AMC Solutions in Dubai",
            description:
                "GS-IT is a leading IT AMC service provider in Dubai with easy-to-manage and reliable IT support solutions for businesses of all sizes.",
            thumbnailUrl: `${SITE}${videoData.mobthumbnail}`,
            uploadDate: "2021-12-17",
            duration: "PT1M51S",
            embedUrl: "https://www.youtube.com/embed/g7nOktN0Jas",
            url: "https://www.youtube.com/watch?v=g7nOktN0Jas",
            publisher: organization,
            about: { "@id": `${pageUrl}#service` },
            isPartOf: { "@type": "WebPage", "@id": pageUrl },
        },
        {
            "@type": "VideoObject",
            "@id": `${pageUrl}#video-demonstration`,
            name: "How to contact GS-IT for your IT AMC support",
            description:
                "We provide IT AMC support through on-site visit by engineers and help-desk portal services.",
            thumbnailUrl: `${SITE}${seeITData.mobthumbnail}`,
            uploadDate: "2021-12-17",
            duration: "PT2M9S",
            embedUrl: "https://www.youtube.com/embed/2kVbUEsn8uk",
            url: "https://www.youtube.com/watch?v=2kVbUEsn8uk",
            publisher: organization,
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
