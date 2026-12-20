import type { Metadata } from "next";
import Index from "@/app/components/CiscoWirelessAccessPoints/Index";
import { seo, faqHeaderData } from "@/app/components/CiscoWirelessAccessPoints/data";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}/cisco-wireless-access-points`;

export const metadata: Metadata = {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(URL) },
    openGraph: {
        type: "website",
        siteName: "GS IT",
        url: URL,
        title: seo.ogTitle,
        description: seo.ogDescription,
        images: [
            {
                url: `${SITE}${seo.image}`,
                secureUrl: `${SITE}${seo.image}`,
                type: "image/jpeg",
                width: 920,
                height: 765,
                alt: "Cisco Wi-Fi access point",
            },
        ],
    },
};

// Breadcrumb and FAQ structured data
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "GS IT Store", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Cisco Wireless Access Points", item: URL },
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqHeaderData.faqData.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
    },
];

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <Index />
    </>
);

export default page;
