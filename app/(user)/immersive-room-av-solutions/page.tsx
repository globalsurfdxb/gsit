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
