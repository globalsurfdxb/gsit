import type { Metadata } from "next";
import Index from "../components/home/Index";
import { whatGsitData, faqHeaderData } from "../components/home/data";
import { SITE, canonicalUrl } from "../components/common/site";
import { businessNode } from "../components/common/businessSchema";

const title = "IT Solutions Company in Dubai | Complete IT Services | GS IT";
const description =
    "GS IT - Dubai’s trusted IT solutions partner since 2013. Infrastructure, IT Support, Cloud, Cybersecurity, AV & ELV solutions for UAE businesses. Get a consultation!";
const ogTitle = "Your Trusted Technology Partner for Business in Dubai | GS IT";
const ogDescription =
    "Partner with GS IT for reliable IT solutions in Dubai, helping businesses simplify technology, improve productivity and keep their operations running smoothly.";
const socialImage = {
    url: "/assets/images/home/banner.jpeg",
    alt: "GS IT Technology Solutions for Businesses in Dubai",
};

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/") },
    metadataBase: new URL(SITE),
    title,
    description,
    openGraph: {
        type: "website",
        siteName: "GS IT - IT Solutions Company Dubai",
        title: ogTitle,
        description: ogDescription,
        images: [socialImage],
    },
    twitter: {
        card: "summary_large_image",
        title: ogTitle,
        description: ogDescription,
        images: socialImage,
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        businessNode("LocalBusiness", { withRating: true, extra: { hasOfferCatalog: { "@id": `${SITE}/#services` } } }),
        {
            "@type": "OfferCatalog",
            "@id": `${SITE}/#services`,
            name: "GS IT Services & Solutions",
            url: `${SITE}/`,
            itemListElement: whatGsitData.items.map((service) => ({
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: service.title,
                    description: service.description,
                },
            })),
        },
        {
            "@type": "FAQPage",
            "@id": `${SITE}/#faq`,
            mainEntity: faqHeaderData.faqData.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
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
