import { contactData, portfolioData } from "@/app/components/common/data";
import type { Metadata } from "next";
import Index from "@/app/components/ImmersiveRoomSolutions/Index";
import immersiveRoomData from "@/app/components/ImmersiveRoomSolutions/data.json";
import { SITE, canonicalUrl } from "@/app/components/common/site";

const pageUrl = `${SITE}/immersive-room-av-solutions`;
const ogImage =
    "/assets/images/immersive-room/20.jpeg";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/immersive-room-av-solutions") },
    title: "Immersive Room Solutions in Dubai | GS IT",
    description:
        "GS IT designs and delivers immersive room solutions in Dubai, integrating advanced displays, audio-visual systems and interactive technologies. Transform your space. Get a quote.",
    openGraph: {
        siteName: "GS IT - IT Solutions Company Dubai",
        title: "Immersive Room Solutions in Dubai | GS IT",
        description:
            "Create engaging and interactive environments with immersive room solutions from GS IT. We provide advanced audio visual technologies, interactive displays, projection systems and integrated AV solutions for businesses in Dubai.",
        type: "website",
        url: pageUrl,
        images: [
            {
                url: ogImage,
                type: "image/jpeg",
                width: 920,
                height: 765,
                alt: "Three people standing before a purple-lit waterfall projection in an immersive room",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Immersive Room Solutions in Dubai | GS IT",
        description:
            "Create engaging and interactive environments with immersive room solutions from GS IT. We provide advanced audio visual technologies, interactive displays, projection systems and integrated AV solutions for businesses in Dubai.",
        images: [{ url: ogImage, type: "image/jpeg", width: 920, height: 765, alt: "Three people standing before a purple-lit waterfall projection in an immersive room" }],
    },
};

const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: immersiveRoomData.faqHeaderData.faqData.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
    },
    {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "GS IT",
        legalName: "Global Surf IT Infrastructure",
        slogan: "One Partner. Every Layer of Your IT.",
        description:
            "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
        image: `${SITE}/images/logo.png`,
        url: `${SITE}/`,
        telephone: contactData.phone,
        email: "hello@gs-it.ae",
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
            dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
            ],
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
            ratingCount: 82,
            reviewCount: 82,
        },
        review: [
            {
                "@type": "Review",
                author: {
                    "@type": "Person",
                    name: "Mark Jestony Catolos",
                    jobTitle: "AV & Theatre Technical Team",
                    worksFor: {
                        "@type": "Organization",
                        name: "Raha International School",
                    },
                },
                reviewBody:
                    "From the initial site visit to final commissioning, GS IT delivered a flawless audiovisual setup on schedule. Our IB Diploma Drama & Theatre facility at Raha International School is now fully equipped with state-of-the-art lighting and sound infrastructure.",
            },
        ],
    },
];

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
