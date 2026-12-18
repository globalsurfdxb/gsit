import type { Metadata } from "next";
import Index from "@/app/components/CctvSolutions/Index";
import data from "@/app/components/CctvSolutions/data.json";
import { contactData } from "@/app/components/common/data";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

const URL = `${SITE}/cctv-solutions`;

export const metadata: Metadata = {
    title: "CCTV Company in Dubai | CCTV Solutions & Installation | GS IT",
    description:
        "GS IT designs, supplies and installs CCTV in Dubai for offices, retail, warehouses, hotels and more: site survey, cameras, recording and remote viewing, SIRA-compliant where required.",
    alternates: { canonical: canonicalUrl(URL) },
};

// Service, breadcrumb and FAQ structured data (from the redesign preview)
const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            name: "CCTV Company in Dubai",
            serviceType: "CCTV system design, supply and installation",
            provider: {
                "@type": "Organization",
                name: "GS IT",
                legalName: "Global Surf IT Infrastructure",
                url: SITE,
                telephone: contactData.phone,
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
                    postOfficeBoxNumber: "13653",
                    addressLocality: "Dubai",
                    addressCountry: "AE",
                },
            },
            areaServed: { "@type": "Country", name: "United Arab Emirates" },
            url: URL,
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
            mainEntity: data.faqHeaderData.faqData.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
        },
    ],
};

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <Index />
    </>
);

export default page;
