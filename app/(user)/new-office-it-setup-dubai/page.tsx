import { contactData, portfolioData } from "@/app/components/common/data";
import type { Metadata } from "next";
import Index from "../../components/NewOfficeITSetup/Index";
import { faqHeaderData } from "@/app/components/NewOfficeITSetup/data";
import { SITE, canonicalUrl } from "@/app/components/common/site";

const pageUrl = `${SITE}/new-office-it-setup-dubai`;
const ogImage = `${SITE}/assets/images/new-office-it-setup/new-office-mob.jpg`;

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/new-office-it-setup-dubai") },
    title: "New Office IT Infrastructure Setup Solutions in Dubai | GS IT",
    description: "Equip your new office in Dubai with professional IT setup solutions. Get our new office IT infrastructure solutions for expert support and services. Contact now!",
    openGraph: {
        siteName: "GS IT - IT Solutions Company Dubai",
        title: "New Office IT Setup in Dubai | GS IT",
        description: "Set up your new office with reliable IT solutions in Dubai. GS IT provides complete office IT setup, network infrastructure, structured cabling, Wi-Fi, security and IT equipment installation for businesses.",
        type: "website",
        url: pageUrl,
        images: [{
            url: ogImage,
            alt: "GS IT New Office IT Setup and Infrastructure Solutions in Dubai",
        }],
    },
};

const jsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqHeaderData.faqData.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
    },
    {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "GS IT",
        legalName: "Global Surf IT Infrastructure",
        slogan: "One Partner. Every Layer of Your IT.",
        description: "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
        image: `${SITE}/images/logo.png`,
        url: `${SITE}/`,
        telephone: contactData.phone,
        email: "hello@gs-it.ae",
        address: {
            "@type": "PostalAddress",
            streetAddress: "SIT Tower, Dubai Silicon Oasis",
            addressLocality: "Dubai",
            postalCode: "13653",
            addressCountry: "UAE",
        },
        areaServed: {
            "@type": "Place",
            hasMap: "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
            geo: {
                "@type": "GeoCoordinates",
                latitude: 25.117789,
                longitude: 55.390675,
            },
        },
        openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:30",
            closes: "17:30",
        },
        sameAs: [
            "https://twitter.com/gsituae",
            "https://www.facebook.com/gsituae/",
            "https://www.linkedin.com/company/gsituae/",
            "https://www.instagram.com/gsituae/",
        ],
        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(portfolioData.google_score),
            ratingCount: 82,
            reviewCount: 82,
        },
        review: [
            {
                "@type": "Review",
                author: {
                    "@type": "Person",
                    name: "Sreejesh Sasikumar",
                    jobTitle: "IT Manager",
                    worksFor: {
                        "@type": "Organization",
                        name: "Chesterton",
                    },
                },
                reviewBody: "GS IT has proven to be an invaluable partner, far beyond the role of a mere vendor. They proactively address potential issues before they escalate, and swiftly manage any arising problems with remarkable efficiency. Special recognition goes to Ajmal (onsite support), Ajay, Jibino, Vishal, Saheer, Sandeep and Nidheesh and the entire support engineering team for their outstanding responsiveness and meticulous attention to detail. Their unwavering dedication ensures smooth operations and exceptional service. Highly recommended.",
                reviewRating: {
                    "@type": "Rating",
                    bestRating: 5,
                    ratingValue: 5,
                },
            },
        ],
    },
];

const page = async () => {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
                }}
            />
            <Index />
        </>
    );
};

export default page;
