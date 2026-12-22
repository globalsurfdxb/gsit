import type { Metadata } from "next";
import Index from "../../components/NewOfficeITSetup/Index";
import { BannerFormItem, faqHeaderData, servicesGridData } from "@/app/components/NewOfficeITSetup/data";
import { CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { businessRef } from "@/app/components/common/businessSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// og:url on the live domain, same as the canonical
const URL = canonicalUrl("/new-office-it-setup-dubai");
const OG_TITLE = "New Office IT Setup in Dubai: One Team from Survey to Go-Live";
const OG_DESCRIPTION =
    "Network, cabling, Wi-Fi, security, AV, ELV and cloud for your new Dubai office, planned, installed, tested and handed over by one GS IT project team.";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
    const shareImage = await bannerShareImage(BannerFormItem);
    const images = shareImage ? [shareImage] : undefined;
    return {
        title: "New Office IT Setup in Dubai | Complete IT Setup | GS IT",
        description:
            "GS IT provides complete new office IT setup services in Dubai, from infrastructure planning and installation to system integration and ongoing support. Get a quote",
        alternates: { canonical: URL },
        openGraph: {
            type: "website",
            siteName: "GS IT",
            locale: "en_US",
            url: URL,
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

// Schema from the SEO handoff: WebSite, WebPage, Service and FAQPage
// (ProfessionalService comes from the shared layout; pages point to it with businessRef)
const WEBSITE_ID = `${CANONICAL_SITE}/#website`;
const areaServed = [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
];

// Schema image: the same image as the share image
type ShareImage = Awaited<ReturnType<typeof bannerShareImage>>;
const buildJsonLd = (shareImage: ShareImage) => [
    {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${CANONICAL_SITE}/`,
        name: "GS IT",
        inLanguage: "en-US",
        publisher: businessRef,
    },
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: "New Office IT Infrastructure Setup Solutions in Dubai | GS IT",
        description:
            "New office IT setup in Dubai: cabling, network, Wi-Fi, security, Microsoft 365, AV, CCTV and access control, delivered by one GS IT team from survey to go-live.",
        inLanguage: "en-US",
        isPartOf: { "@id": WEBSITE_ID },
        publisher: businessRef,
        about: { "@id": `${URL}#service` },
        mainEntity: { "@id": `${URL}#service` },
        primaryImageOfPage: shareImage && {
            "@type": "ImageObject",
            "@id": `${URL}#primaryimage`,
            url: shareImage.url,
            contentUrl: shareImage.url,
            width: shareImage.width,
            height: shareImage.height,
            caption: shareImage.alt,
        },
    },
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "New Office IT Setup in Dubai",
        serviceType: ["New office IT setup", "Office IT infrastructure setup", "Branch office IT setup"],
        description:
            "GS IT plans, supplies, installs, configures, tests and hands over the complete technology environment for new offices in Dubai: structured cabling, racks and power, network, Wi-Fi, firewall, Microsoft 365, workplace devices, IP phones, CCTV and access control, meeting-room AV and digital signage, with optional IT AMC support after go-live.",
        url: URL,
        image: shareImage?.url,
        mainEntityOfPage: { "@id": `${URL}#webpage` },
        provider: businessRef,
        areaServed,
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Complete IT services for your new office",
            // The eight "Complete IT Services for Your New Office" cards
            itemListElement: servicesGridData.cards.map((card) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: card.title },
            })),
        },
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        url: URL,
        isPartOf: { "@id": `${URL}#webpage` },
        // Built from the visible FAQs, so the schema always matches the page
        mainEntity: faqHeaderData.faqData.map((faq) => ({
            "@type": "Question",
            name: faq.question.trim(),
            acceptedAnswer: { "@type": "Answer", text: faq.answer.trim() },
        })),
    },
];

const page = async () => {
    const jsonLd = buildJsonLd(await bannerShareImage(BannerFormItem));
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }}
            />
            <Index />
        </>
    );
};

export default page;
