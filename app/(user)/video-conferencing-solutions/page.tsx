import type { Metadata } from "next";
import Index from "../../components/VideoConferencing/Index";
import { seo } from "@/app/components/VideoConferencing/data";
import { SITE, CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { contactData } from "@/app/components/common/data";
import { schemaFilter } from "@/app/components/common/schemaFilter";

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/video-conferencing-solutions") },
    title: seo.title,
    description: seo.description,
    openGraph: {
        siteName: seo.openGraph.siteName,
        locale: seo.openGraph.locale,
        title: seo.openGraph.title,
        description: seo.openGraph.description,
        type: seo.openGraph.type,
        url: seo.openGraph.url,
        images: [seo.openGraph.image],
    },
    twitter: {
        card: "summary_large_image",
        title: seo.openGraph.title,
        description: seo.openGraph.description,
        images: [{ url: seo.openGraph.image.url, alt: seo.openGraph.image.alt }],
    },
};

// Service, ProfessionalService, FAQPage and VideoObject, as in the SEO handoff:
// ids and page URLs on the live domain, images on SITE.
const URL = `${CANONICAL_SITE}/video-conferencing-solutions`;
const ORG = { "@id": `${CANONICAL_SITE}/#organization` };
const webPage = { "@type": "WebPage", "@id": URL };

// The FAQ answers are the handoff's wording, which differs from the visible FAQ text.
const faqs: [string, string][] = [
    [
        "What hardware does GS IT recommend for a small office video conferencing setup?",
        "For rooms seating two to four people, GS IT recommends compact video bars from brands such as Logitech or Yealink, with integrated cameras, microphones and speakers. The required computing hardware depends on the selected conferencing system and platform.",
    ],
    [
        "Can GS IT install video conferencing equipment for a large conference room?",
        "Yes. GS IT installs video conferencing systems for large conference rooms and provides boardroom AV solutions with suitable cameras, distributed microphone arrays and multi-screen configurations. Room acoustics and seating layouts are assessed before equipment is specified.",
    ],
    [
        "How does GS IT size a video conference camera for a large room?",
        "GS IT selects video conferencing cameras based on room depth, seating layout, viewing angles and required image clarity. Larger rooms may benefit from PTZ cameras with optical zoom, auto-framing or multi-camera configurations.",
    ],
    [
        "How much does a video conference setup at the office typically cost?",
        "Video conferencing installation costs depend on room size, equipment selection, platform licensing, cabling and integration requirements. GS IT provides an itemized quotation after assessing your meeting space and business requirements.",
    ],
    [
        "What is a wireless video conference system and is it reliable for business use?",
        "A wireless video conferencing system allows compatible devices to connect to room conferencing hardware without a wired connection. Unlike wireless presentation systems that primarily share content, supported wireless conferencing systems can also provide access to room cameras, microphones and speakers. Reliability depends on the network and equipment configuration.",
    ],
    [
        "How long does a video conferencing installation take?",
        "Simple single-room installations may be completed within one business day, while larger systems require additional configuration and testing. GS IT schedules AV installation and integration around your business requirements, with phased deployment available for multi-room projects.",
    ],
    [
        "Do you offer video conferencing solutions for small offices in Dubai?",
        "Yes. GS IT provides compact video conferencing solutions for small offices in Dubai using suitable video bars, USB cameras, microphones and speakers. Systems can be configured for platforms such as Microsoft Teams or Zoom based on your hardware and licensing requirements.",
    ],
    [
        "What is the difference between a video bar and a traditional camera and speaker setup?",
        "A video bar combines a camera, microphones and speakers in one device, simplifying installation and reducing cabling. Separate camera, microphone and speaker systems offer greater flexibility for larger rooms with more demanding audio and video coverage requirements.",
    ],
    [
        "Can GS IT set up video conferencing in a room that another company originally installed?",
        "Yes. Through our AV consulting and design services, GS IT assesses existing equipment, configurations and room infrastructure to identify reusable components and necessary upgrades. We provide the recommended improvements and associated costs before taking responsibility for the system.",
    ],
    [
        "What is included in GS IT's AMC for video conferencing systems?",
        "GS IT's AV annual maintenance contracts include scheduled maintenance, firmware management, remote diagnostics and on-site technical support according to the agreed SLA. Coverage can include video conferencing systems installed by GS IT or another provider, following a technical assessment.",
    ],
];

const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${URL}#service`,
        name: "Video Conferencing Solutions in Dubai",
        serviceType: "Video Conferencing System Design, Supply, Installation and Support",
        url: URL,
        description:
            "GS IT designs, supplies, installs and supports video conferencing systems for meeting rooms, boardrooms, huddle rooms and training spaces in Dubai and the UAE.",
        image: `${SITE}/assets/images/video-conf/custom-solution/large-room.jpeg`,
        provider: ORG,
        areaServed: [
            { "@type": "City", name: "Dubai" },
            { "@type": "Country", name: "United Arab Emirates" },
        ],
        mainEntityOfPage: webPage,
    },
    {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": ORG["@id"],
        name: "GS IT",
        legalName: "Global Surf IT Infrastructure",
        url: `${CANONICAL_SITE}/`,
        logo: { "@type": "ImageObject", url: `${SITE}/assets/images/logo.svg`, width: 200, height: 61 },
        image: `${SITE}/assets/images/logo.svg`,
        telephone: contactData.phone,
        email: contactData.email,
        address: {
            "@type": "PostalAddress",
            streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
            postOfficeBoxNumber: "13653",
            addressLocality: "Dubai",
            addressRegion: "Dubai",
            addressCountry: "AE",
        },
        areaServed: { "@type": "Country", name: "United Arab Emirates" },
        contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: contactData.phone,
            email: contactData.email,
        },
        sameAs: [
            "https://x.com/gsituae",
            "https://www.facebook.com/gsituae/",
            "https://www.linkedin.com/company/gsituae/",
            "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg",
        ],
    },
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqs.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
        })),
    },
    {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "@id": `${URL}#video`,
        name: "Meeting Room Solutions in Dubai",
        description:
            "Discover GS IT's video conferencing and meeting room solutions designed to enable seamless communication and business collaboration.",
        thumbnailUrl: ["https://i.ytimg.com/vi/54vSCMJ7piE/hqdefault.jpg"],
        uploadDate: "2021-09-05",
        duration: "PT1M41S",
        embedUrl: "https://www.youtube.com/embed/54vSCMJ7piE",
        publisher: ORG,
        mainEntityOfPage: webPage,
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
