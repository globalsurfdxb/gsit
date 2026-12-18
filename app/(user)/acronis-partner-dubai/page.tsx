import type { Metadata } from "next";
import Index from "@/app/components/AcronisPartnerDubai/Index";
import { seo, faqHeaderData } from "@/app/components/AcronisPartnerDubai/data";
import { acronisJsonLd } from "@/app/components/common/acronics/shared";
import { SITE, canonicalUrl } from "@/app/components/common/site";

const URL = `${SITE}/acronis-partner-dubai`;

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
        images: [`${SITE}${seo.image}`],
    },
};

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: acronisJsonLd(faqHeaderData.faqData) }} />
        <Index />
    </>
);

export default page;
