import type { Metadata } from "next";
import Index from "@/app/components/ContactUs/Index";
import { seo, PAGE_PATH, socials } from "@/app/components/ContactUs/data";
import { contactData } from "@/app/components/common/data";
import { SITE, canonicalUrl } from "@/app/components/common/site";

const URL = `${SITE}${PAGE_PATH}`;

export const metadata: Metadata = {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: canonicalUrl(URL) },
    openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: URL, title: seo.title, description: seo.description },
};

// Contact page and organisation contact details
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact GS IT",
    url: URL,
    mainEntity: {
        "@type": "Organization",
        name: "GS IT",
        url: `${SITE}/`,
        telephone: contactData.phoneTel,
        email: contactData.email,
        address: {
            "@type": "PostalAddress",
            streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
            postOfficeBoxNumber: "13653",
            addressLocality: "Dubai",
            addressCountry: "AE",
        },
        sameAs: socials.map((s) => s.href),
    },
};

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <Index />
    </>
);

export default page;
