import { contactData, portfolioData } from "@/app/components/common/data";
import { SITE } from "../common/site";

export const seo = {
  title: "Meeting Room Solutions Dubai | Modern Meeting Room Technology",
  description:
    "Upgrade to AI-driven, modern meeting room solutions for any size room. Experience Dubai’s leading virtual meeting setup solutions for remote teams.",
  openGraph: {
    siteName: "GS IT - IT Solutions Company Dubai",
    title: "Meeting Room Solutions in Dubai | GS IT",
    description:
      "Transform your meeting spaces with professional meeting room solutions in Dubai. GS IT provides smart meeting room technology, video conferencing systems, interactive displays and AV integration for businesses.",
    type: "website" as const,
    url: `${SITE}/meeting-room-solutions`,
    image: {
      url: "/assets/images/meetingroom/banner.jpeg",
      alt: "GS IT Meeting Room Solutions in Dubai",
    },
  },
  structuredData: {
    localBusiness: {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      slogan: "One Partner. Every Layer of Your IT.",
      description:
        "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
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
        hasMap:
          "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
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
            name: "Mark Jestony Catolos",
            jobTitle: "AV & Theatre Technical Team",
            worksFor: {
              "@type": "Organization",
              name: "Raha International School",
            },
          },
          reviewBody:
            "From the initial site visit to final commissioning, GS IT delivered a flawless audiovisual setup on schedule. Our IB Diploma Drama & Theatre facility at Raha International School is now fully equipped with state-of-the-art lighting and sound infrastructure.",
        },
      ],
    },
    serviceCatalog: {
      "@context": "https://schema.org/",
      "@type": "Service",
      serviceType: "Meeting Room Solutions",
      provider: { "@type": "Organization", name: "GS IT" },
      areaServed: { "@type": "Country", name: "UAE" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Meeting Room Services",
        itemListElement: [
          "Video Conferencing Systems",
          "Interactive Display Solutions",
          "Meeting Room Schedulers",
          "Wireless Presentation Systems",
          "Retractable Monitor Systems",
          "Projectors & Large-Format Displays",
          "Professional Audio Systems",
          "Meeting Room Automation Solutions",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    service: {
      "@context": "http://schema.org",
      "@type": "Service",
      description:
        "Upgrade to AI-driven, modern meeting room solutions for any size room. Experience Dubai’s leading virtual meeting setup solutions for remote teams.",
      url: `${SITE}/meeting-room-solutions`,
      name: "Meeting Room Solutions Dubai",
      alternateName: "Modern Meeting Room Solutions",
      image: `${SITE}/images/gsit-logo.svg`,
      slogan: "Complete IT Solutions",
      areaServed: {
        "@type": "City",
        name: "Dubai",
        "@id": `${SITE}/contact-it-services-dubai#City`,
      },
      provider: {
        "@type": "Organization",
        contactPoint: {
          "@type": "ContactPoint",
          availableLanguage: "English",
          telephone: contactData.phone,
          email: "support@gs-it.ae",
          name: "GS IT Support Contact Point",
          "@id": `${SITE}/contact-it-services-dubai#ContactPoint`,
        },
        url: `${SITE}/`,
        sameAs: [
          "https://twitter.com/gsituae",
          "https://www.facebook.com/gsituae/",
          "https://www.linkedin.com/company/gsituae/",
        ],
        telephone: contactData.phone,
        description:
          "GS IT is one of the outstanding IT Company in Dubai. We offer full-fledged IT support in Dubai",
        address: "SIT Tower, Dubai Silicon Oasis P.O. Box 13653, Dubai, UAE",
        logo: `${SITE}/images/gsit-logo.svg`,
        name: "GS IT",
        knowsLanguage: "English",
        slogan: "Complete IT Solutions ",
        "@id": `${SITE}/#Organization`,
      },
    },
  },
};
