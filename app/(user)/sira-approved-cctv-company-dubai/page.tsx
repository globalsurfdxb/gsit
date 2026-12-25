import type { Metadata } from "next";
import Index from "@/app/components/SiraCctv/Index";
import { seo, bannerData, faqHeaderData } from "@/app/components/SiraCctv/data";
import { CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { withVisibleFaq } from "@/app/components/common/faqSchema";

// Page address on the live domain: canonical, og:url and the schema ids, as in the SEO handoff
const URL = canonicalUrl(seo.url);

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
    const shareImage = await bannerShareImage(bannerData);
    const images = shareImage ? [shareImage] : undefined;
    return {
        title: seo.title,
        description: seo.description,
        alternates: { canonical: URL },
        robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
        openGraph: {
            type: "website",
            siteName: "GS IT",
            locale: "en_AE",
            url: URL,
            title: seo.shareTitle,
            description: seo.shareDescription,
            images,
        },
        twitter: {
            card: "summary_large_image",
            site: "@gsituae",
            title: seo.shareTitle,
            description: seo.shareDescription,
            images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
        },
    };
}

// BreadcrumbList and FAQPage, as in the handoff
// (ProfessionalService comes from the shared layout; the FAQPage questions are filled from the visible FAQ)
const jsonLd = withVisibleFaq<Record<string, unknown>>(
        [
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "@id": `${URL}#breadcrumb`,
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
                    { "@type": "ListItem", position: 2, name: "SIRA-Approved CCTV Installation in Dubai", item: URL },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "@id": `${URL}#faq`,
                url: URL,
            },
        ],
        faqHeaderData.faqData,
    );

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <Index />
    </>
);

export default page;
