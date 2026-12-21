import type { Metadata } from "next";
import Index from "../../components/ItServices/Index";
import { SITE, CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerData, faqHeaderData } from "@/app/components/ItServices/data";
import { portfolioData, contactData } from "@/app/components/common/data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

// og:url on the live domain, same as the canonical
const URL = canonicalUrl("/it-services-dubai");
const OG_TITLE = "Complete IT Services for Dubai Businesses | GS IT";
// Years come from the shared counter (14+ in 2026), so the text stays current
const OG_DESCRIPTION = `One accountable team for IT support, maintenance, monitoring and office IT projects in Dubai, backed by written SLAs and ${portfolioData.years}+ years in the UAE.`;

// Share image: the mobile banner
const shareImage = {
  url: `${SITE}${bannerData.mobbanner}`,
  type: "image/jpeg",
  width: 716,
  height: 498,
  alt: "Team meeting around shared desks in a bright open-plan office",
};

export const metadata: Metadata = {
  title: "IT Services in Dubai | Business IT Services | GS IT",
  description:
    "GS IT provides professional IT services in Dubai, helping businesses improve operational efficiency, minimize downtime and maintain reliable IT infrastructure.",
  alternates: { canonical: canonicalUrl("/it-services-dubai") },
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_US",
    url: URL,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    site: "@gsituae",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [shareImage],
  },
};

// WebPage, Service, FAQPage and Organization, as in the SEO handoff:
// ids and page URLs on the live domain, images on SITE.
const LIVE = `${CANONICAL_SITE}/it-services-dubai`;
const ORG = { "@id": `${CANONICAL_SITE}/#organization` };
const SERVICE = { "@id": `${LIVE}#service` };

const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${LIVE}#webpage`,
        url: LIVE,
        name: "IT Services in Dubai | IT Support, AMC & Managed IT | GS IT",
        description:
            "GS IT delivers IT services in Dubai: managed IT, IT AMC, on-call and 24/7 support, NOC monitoring, outsourcing and on-site engineers. Book a free consultation.",
        inLanguage: "en-US",
        about: SERVICE,
        mainEntity: SERVICE,
        breadcrumb: { "@id": `${LIVE}#breadcrumb` },
        // Desktop banner, real file size
        primaryImageOfPage: { "@type": "ImageObject", url: `${SITE}${bannerData.backgroundImage}`, width: 3712, height: 1462 },
        publisher: ORG,
    },
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": SERVICE["@id"],
        name: "IT Services in Dubai",
        serviceType: "IT services",
        // Same text as the banner (years and engineer count from the shared counter)
        description: bannerData.description,
        url: LIVE,
        provider: ORG,
        areaServed: [
            { "@type": "City", name: "Dubai" },
            { "@type": "Country", name: "United Arab Emirates" },
        ],
        audience: {
            "@type": "BusinessAudience",
            audienceType: "SMEs, growing businesses, regional branches and multi-location organizations in the UAE",
        },
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "IT Services in Dubai",
            itemListElement: [
                {
                    "@type": "OfferCatalog",
                    name: "Support & Maintenance",
                    itemListElement: [
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Managed IT Services", description: "Complete management of your IT infrastructure by certified experts.", url: `${CANONICAL_SITE}/managed-it-services-dubai` } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "IT AMC", description: "Predictable IT support with fixed monthly costs and guaranteed response times.", url: `${CANONICAL_SITE}/it-amc-dubai` } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "IT Support - On-Call & 24/7", description: "Get help with urgent IT issues through on-call support or 24/7 coverage.", url: `${CANONICAL_SITE}/oncall-it-support-dubai` } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "24/7 IT Monitoring (NOC)", description: "Monitor networks and servers around the clock and flag issues early.", url: `${CANONICAL_SITE}/24-7-it-monitoring-noc-dubai` } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "IT Outsourcing", description: "Let our specialists manage your IT while you focus on growing your business.", url: `${CANONICAL_SITE}/it-outsourcing-dubai` } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Resident & On-Site Engineers", description: "Get a dedicated engineer at your site or arrange on-site support when you need it.", url: `${CANONICAL_SITE}/resident-it-engineer-amc` } },
                    ],
                },
                {
                    "@type": "OfferCatalog",
                    name: "Projects & Advisory",
                    itemListElement: [
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "New Office IT Setup", description: "Launch your new office with a fully ready and reliable IT environment.", url: `${CANONICAL_SITE}/new-office-it-setup-dubai` } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "IT Relocation", description: "Move your IT infrastructure safely with minimal disruption to business operations.", url: `${CANONICAL_SITE}/it-relocation` } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "IT Consulting", description: "Strategic guidance to align technology with your business goals.", url: `${CANONICAL_SITE}/it-consulting` } },
                    ],
                },
            ],
        },
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${LIVE}#faq`,
        url: LIVE,
        isPartOf: { "@id": `${LIVE}#webpage` },
        // Built from the visible FAQs, so the schema always matches the page
        mainEntity: faqHeaderData.faqData.map((f) => ({
            "@type": "Question",
            name: f.question.trim(),
            acceptedAnswer: { "@type": "Answer", text: f.answer.trim() },
        })),
    },
    {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": ORG["@id"],
        name: "GS IT",
        legalName: "Global Surf IT Infrastructure",
        url: `${CANONICAL_SITE}/`,
        logo: { "@type": "ImageObject", url: `${SITE}/assets/images/logo.svg`, width: 200, height: 61 },
        telephone: contactData.phone,
        email: contactData.email,
        address: {
            "@type": "PostalAddress",
            streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
            postOfficeBoxNumber: "13653",
            addressLocality: "Dubai",
            addressCountry: "AE",
        },
        sameAs: [
            "https://x.com/gsituae",
            "https://www.linkedin.com/company/gsituae/",
            "https://www.facebook.com/gsituae/",
            "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg",
        ],
    },
];

const page = async () => {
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
