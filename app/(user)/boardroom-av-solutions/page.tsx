import type { Metadata } from "next";
import Index from "@/app/components/BoardroomAvSolutions/Index";
import rawData from "@/app/components/BoardroomAvSolutions/data.json";
import { seo } from "@/app/components/BoardroomAvSolutions/seo";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";

const data = fillPortfolio(rawData);

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
    const shareImage = await bannerShareImage(data.bannerData);
    return {
        alternates: { canonical: canonicalUrl("/boardroom-av-solutions") },
        title: seo.title,
        description: seo.description,
        openGraph: {
            type: "website",
            siteName: seo.social.siteName,
            locale: "en_US",
            title: seo.social.title,
            description: seo.social.description,
            url: seo.url,
            images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined,
        },
        twitter: {
            card: "summary_large_image",
            title: seo.social.title,
            description: seo.social.description,
            images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
        },
    };
}

const page = async () => {
    // The page's own schema from the handoff; the FAQPage questions follow the visible FAQ
    const jsonLd = withVisibleFaq(seo.jsonLd(await bannerShareImage(data.bannerData)), data.faqHeaderData.faqData);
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
