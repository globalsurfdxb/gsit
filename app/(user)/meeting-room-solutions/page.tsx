import type { Metadata } from "next";
import Index from "../../components/MeetingRoom/Index";
import { bannerData, faqHeaderData } from "@/app/components/MeetingRoom/data";
import { seo } from "@/app/components/MeetingRoom/seo";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
    const shareImage = await bannerShareImage(bannerData);
    return {
        alternates: { canonical: canonicalUrl("/meeting-room-solutions") },
        title: seo.title,
        description: seo.description,
        openGraph: {
            ...seo.openGraph,
            images: shareImage ? [shareImage] : undefined,
        },
        twitter: {
            card: "summary_large_image",
            ...seo.twitter,
            images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
        },
    };
}

const page = async () => {
    const img = await bannerShareImage(bannerData);
    const jsonLd = [
        seo.structuredData.webSite,
        {
            ...seo.structuredData.webPage,
            ...(img && {
                primaryImageOfPage: {
                    "@type": "ImageObject",
                    "@id": `${seo.url}#primaryimage`,
                    url: img.url,
                    contentUrl: img.url,
                    width: img.width,
                    height: img.height,
                    caption: img.alt,
                },
            }),
        },
        seo.structuredData.service,
        seo.structuredData.breadcrumb,
        {
            // Questions and answers come from the visible FAQ, so the two always match
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${seo.url}#faq`,
            url: seo.url,
            mainEntity: faqHeaderData.faqData.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
        },
    ];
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
