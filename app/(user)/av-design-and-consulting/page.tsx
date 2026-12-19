import type { Metadata } from "next";
import Index from "@/app/components/AvConsultingDesign/Index";
import rawData from "@/app/components/AvConsultingDesign/data.json";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { contactData } from "@/app/components/common/data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// Same data the page renders ({years}-style tokens filled), so the schema matches what visitors see
const data = fillPortfolio(rawData);

const URL = `${SITE}/av-design-and-consulting`;
const title = "AV Consulting & Design Services in Dubai | GS IT";
// Open Graph and Twitter text (the meta description below is separate)
const socialDescription =
    "GS IT designs, installs and supports AV consulting & design dubai, with one accountable team from survey to handover. Get a free consultation.";
// The mobile banner (716×740, its real size)
const ogImage = {
    url: `${SITE}${data.bannerData.mobbanner}`,
    width: 716,
    height: 740,
    alt: data.bannerData.heading.replace(/\s+/g, " ").trim(),
};

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/av-design-and-consulting") },
    title,
    description:
        "GS IT delivers AV design and consulting for your AV environment in Dubai, with one accountable team from survey to handover. Get a free consultation.",
    openGraph: {
        type: "website",
        siteName: "GS IT",
        locale: "en_AE",
        url: URL,
        title,
        description: socialDescription,
        images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description: socialDescription, images: [ogImage.url] },
};

// LocalBusiness, Service and FAQPage, as in the SEO handoff. The FAQ comes from the visible FAQ, so the two cannot drift.
const orgId = `${SITE}/#organization`;
const areaServed = [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
];
const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": orgId,
        name: "GS IT",
        legalName: "Global Surf IT Infrastructure",
        url: `${SITE}/`,
        logo: `${SITE}/assets/images/logo.svg`,
        telephone: contactData.phone,
        email: contactData.email,
        address: {
            "@type": "PostalAddress",
            streetAddress: "SIT Tower, Dubai Silicon Oasis",
            addressLocality: "Dubai",
            postalCode: "13653",
            addressCountry: "AE",
        },
        areaServed,
        sameAs: [
            "https://twitter.com/gsituae",
            "https://www.facebook.com/gsituae/",
            "https://www.linkedin.com/company/gsituae/",
            "https://www.instagram.com/gsituae/",
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "AV Consulting & Design Services in Dubai",
        alternateName: "Audio Visual Consulting and System Design",
        serviceType: "AV Consulting and Design",
        category: "Audio Visual Consulting and Design Services",
        url: URL,
        description:
            "GS IT provides professional AV consulting and design services in Dubai, covering needs assessment, space evaluation, technology selection, AV system design, audio and video planning, control system planning, infrastructure and IT compatibility, and design documentation for implementation.",
        provider: {
            "@type": "LocalBusiness",
            "@id": orgId,
            name: "GS IT",
            legalName: "Global Surf IT Infrastructure",
            url: `${SITE}/`,
        },
        areaServed,
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        url: URL,
        inLanguage: "en",
        mainEntity: data.faqHeaderData.faqData.map((f) => ({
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
