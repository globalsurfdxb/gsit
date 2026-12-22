import type { Metadata } from "next";
import Index from "@/app/components/CctvSolutions/Index";
import data from "@/app/components/CctvSolutions/data.json";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}/cctv-solutions`;
// og:url and the Service schema on the live domain, same as the canonical
const PAGE_URL = canonicalUrl("/cctv-solutions");
const OG_TITLE = "CCTV Systems Designed Around Your Site | GS IT";
const OG_DESCRIPTION =
    "Protect your Dubai business with expertly designed CCTV systems, professional installation, remote monitoring and ongoing maintenance from GS IT.";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
    const shareImage = await bannerShareImage(data.bannerData);
    const images = shareImage ? [shareImage] : undefined;
    return {
        title: "CCTV Company in Dubai | CCTV Solutions & Installation | GS IT",
        description:
            "GS IT designs, supplies and installs CCTV in Dubai for offices, retail, warehouses, hotels and more: site survey, cameras, recording and remote viewing, SIRA-compliant where required.",
        alternates: { canonical: PAGE_URL },
        openGraph: {
            type: "website",
            siteName: "GS IT",
            locale: "en_US",
            url: PAGE_URL,
            title: OG_TITLE,
            description: OG_DESCRIPTION,
            images,
        },
        twitter: {
            card: "summary_large_image",
            site: "@gsituae",
            title: OG_TITLE,
            description: OG_DESCRIPTION,
            images,
        },
    };
}

// Service (from the SEO handoff), breadcrumb and FAQ structured data
// (ProfessionalService comes from the shared layout; the Service points to it with businessRef)
type ShareImage = Awaited<ReturnType<typeof bannerShareImage>>;
const buildJsonLd = (shareImage: ShareImage) => ({
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            "@id": `${PAGE_URL}#service`,
            name: "CCTV Solutions and Installation in Dubai",
            serviceType: "CCTV system design, supply and installation",
            description:
                "GS IT provides CCTV system design, installation, recording, monitoring and maintenance solutions for businesses in Dubai and the UAE.",
            url: PAGE_URL,
            mainEntityOfPage: PAGE_URL,
            // Schema image: the same image as the share image
            image: shareImage?.url,
            provider: businessRef,
            areaServed: [
                { "@type": "City", name: "Dubai" },
                { "@type": "Country", name: "United Arab Emirates" },
            ],
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
                { "@type": "ListItem", position: 2, name: "ELV & Physical Security", item: `${SITE}/elv-company-in-dubai` },
                { "@type": "ListItem", position: 3, name: "CCTV Solutions", item: URL },
            ],
        },
        {
            "@type": "FAQPage",
            // Built from the visible FAQs, so the schema always matches the page
            mainEntity: data.faqHeaderData.faqData.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
        },
    ],
});

const page = async () => {
    const jsonLd = buildJsonLd(await bannerShareImage(data.bannerData));
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
            <Index />
        </>
    );
};

export default page;
