import type { Metadata } from "next";
import Index from "../../components/NewOfficeITSetup/Index";
import { BannerFormItem, faqHeaderData } from "@/app/components/NewOfficeITSetup/data";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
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

// FAQPage (ProfessionalService comes from the shared layout)
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        url: URL,
        // Built from the visible FAQs, so the schema always matches the page
        mainEntity: faqHeaderData.faqData.map((faq) => ({
            "@type": "Question",
            name: faq.question.trim(),
            acceptedAnswer: { "@type": "Answer", text: faq.answer.trim() },
        })),
    },
];

const page = () => (
    <>
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }}
        />
        <Index />
    </>
);

export default page;
