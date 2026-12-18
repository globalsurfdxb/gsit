import { portfolioData } from "@/app/components/common/data";
import type { Metadata } from "next";
import Index from "../components/home/Index";
import { whatGsitData, faqHeaderData } from "../components/home/data";
import { SITE, canonicalUrl } from "../components/common/site";
import { footerData } from "@/public/data/data";

const title = "IT Solutions Company in Dubai | Complete IT Services | GS IT";
const description =
    "GS IT - Dubai’s trusted IT solutions partner since 2013. Infrastructure, IT Support, Cloud, Cybersecurity, AV & ELV solutions for UAE businesses. Get a consultation!";
const ogTitle = "Your Trusted Technology Partner for Business in Dubai | GS IT";
const ogDescription =
    "Partner with GS IT for reliable IT solutions in Dubai, helping businesses simplify technology, improve productivity and keep their operations running smoothly.";
const socialImage = {
    url: "/assets/images/home/banner.jpeg",
    alt: "GS IT Technology Solutions for Businesses in Dubai",
};

export const metadata: Metadata = {
    alternates: { canonical: canonicalUrl("/") },
    metadataBase: new URL(SITE),
    title,
    description,
    openGraph: {
        type: "website",
        siteName: "GS IT - IT Solutions Company Dubai",
        title: ogTitle,
        description: ogDescription,
        images: [socialImage],
    },
    twitter: {
        card: "summary_large_image",
        title: ogTitle,
        description: ogDescription,
        images: socialImage,
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "LocalBusiness",
            "@id": `${SITE}/#localbusiness`,
            name: "GS IT",
            legalName: "Global Surf IT Infrastructure",
            slogan: "One Partner. Every Layer of Your IT.",
            description:
                "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
            image: "https://www.gs-it.ae/images/logo.png",
            url: `${SITE}/`,
            telephone: footerData.contact.phone,
            email: footerData.contact.email,
            hasOfferCatalog: { "@id": `${SITE}/#services` },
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
                ratingCount: 77,
                reviewCount: 77,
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
                    reviewBody:
                        "GS-IT has proven to be an invaluable partner, far beyond the role of a mere vendor. They proactively address potential issues before they escalate, and swiftly manage any arising problems with remarkable efficiency. Special recognition goes to Ajmal (onsite support), Ajay, Jibino, Vishal, Saheer, Sandeep and Nidheesh and the entire support engineering team for their outstanding responsiveness and meticulous attention to detail. Their unwavering dedication ensures smooth operations and exceptional service. Highly recommended.",
                    reviewRating: {
                        "@type": "Rating",
                        bestRating: 5,
                        ratingValue: 5,
                    },
                },
            ],
        },
        {
            "@type": "OfferCatalog",
            "@id": `${SITE}/#services`,
            name: "GS IT Services & Solutions",
            url: `${SITE}/`,
            itemListElement: whatGsitData.items.map((service) => ({
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: service.title,
                    description: service.description,
                },
            })),
        },
        {
            "@type": "FAQPage",
            "@id": `${SITE}/#faq`,
            mainEntity: faqHeaderData.faqData.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
        },
    ],
};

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
