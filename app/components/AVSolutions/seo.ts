import { contactData, portfolioData } from "@/app/components/common/data";
import { SITE } from "../common/site";

const offer = (name: string, description: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description },
});

const category = (
  name: string,
  services: { name: string; description: string }[],
) => ({
  "@type": "OfferCatalog",
  name,
  itemListElement: services.map(({ name: serviceName, description }) =>
    offer(serviceName, description),
  ),
});

export const seo = {
  title: "Audio Video Solutions in Dubai | Audio Visual Company | GS IT",
  description:
    "Best audio video solution provider company in Dubai. Providing AV solutions for businesses & enterprises. Contact now to get advanced audio visual solutions.",
  openGraph: {
    siteName: "GS IT - IT Solutions Company Dubai",
    title: "Audio Video Solutions in Dubai | GS IT",
    description:
      "Enhance business communication and collaboration with professional audio video solutions in Dubai. GS IT provides AV design, installation, integration and consulting services for modern business environments.",
    type: "website" as const,
    url: `${SITE}/audio-video-solutions`,
    image: {
      url: "/assets/images/avsolution/smart-av.jpeg",
      alt: "GS IT Smart Audio Video Solutions and AV Integration Services in Dubai",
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
    offerCatalog: {
      "@context": "https://schema.org",
      "@type": "OfferCatalog",
      name: "Audio Video Solutions and Services",
      url: `${SITE}/audio-video-solutions`,
      description:
        "GS IT provides commercial audio video solutions, corporate AV solutions and audio visual systems across Dubai and the UAE.",
      itemListElement: [
        category("Professional AV Services", [
          {
            name: "AV Consulting & Design",
            description:
              "We assess your space, usage, and equipment needs to create practical AV designs that support communication, collaboration, and daily operations.",
          },
          {
            name: "AV Integration & Installation",
            description:
              "We integrate AV equipment and handle professional installation, connecting displays, audio, conferencing, and control systems for dependable day-to-day operation.",
          },
          {
            name: "AV Programming",
            description:
              "We program AV control systems to simplify device management, automate routine functions, and give users straightforward control over connected equipment.",
          },
          {
            name: "AV Annual Maintenance Contract (AMC)",
            description:
              "We program AV control systems to simplify device management, automate routine functions, and give users straightforward control over connected equipment.",
          },
        ]),
        category("Workplace Collaboration Solutions", [
          {
            name: "Meeting Room Solutions",
            description: "Modern meeting spaces for smarter teamwork and better communication.",
          },
          {
            name: "Video Conferencing Solutions",
            description: "High quality virtual collaboration for connected and productive business meetings.",
          },
          {
            name: "Audio Conferencing",
            description: "Advanced voice conferencing for productive discussions across any meeting environment.",
          },
          {
            name: "Boardroom AV",
            description: "Integrated boardroom AV for seamless meetings, presentations, and decision making.",
          },
        ]),
        category("Display & Visual Solutions", [
          {
            name: "Interactive Displays",
            description: "Smart touch displays designed for collaboration presentations and audience engagement.",
          },
          {
            name: "Video Wall Solutions",
            description: "Large scale display solutions delivering powerful and captivating visual experiences.",
          },
          {
            name: "Digital Signage Solutions",
            description: "Digital communication platforms for promotions announcements and real time updates.",
          },
          {
            name: "Projection Mapping",
            description: "Creative projection technology transforming surfaces into engaging visual experiences.",
          },
        ]),
        category("Audio & Control Systems", [
          {
            name: "PA & VA Systems",
            description: "Professional announcement systems for effective communication across multiple facilities.",
          },
          {
            name: "BGM Systems",
            description: "Background music solutions create comfortable and engaging business environments.",
          },
          {
            name: "AV Control Systems",
            description: "Centralized platforms simplify audio visual device monitoring and system control.",
          },
        ]),
        category("Venue & Experience Solutions", [
          {
            name: "Ballroom & Townhall",
            description: "Advanced AV setups for conferences, events, and corporate communication spaces.",
          },
          {
            name: "Smart Classroom Solutions",
            description: "Technology-driven classrooms supporting interactive learning and student participation.",
          },
          {
            name: "Home Cinema Solutions",
            description: "Premium home theater systems deliver cinematic entertainment and powerful sound.",
          },
          {
            name: "Gaming Zone Solutions",
            description: "High performance AV environments built for modern gaming and entertainment.",
          },
          {
            name: "Podcast Room",
            description: "Professional recording spaces supporting content creation and high-quality production.",
          },
          {
            name: "Crisis Room Solution",
            description: "Advanced communication systems supporting rapid response and operational decision making.",
          },
          {
            name: "Auditorium Solutions",
            description: "Dynamic audio-video setups for presentations and live events.",
          },
          {
            name: "Command & Control Centers",
            description: "Centralized control environments for monitoring operations and managing critical activities.",
          },
          {
            name: "Immersive Room Solutions",
            description: "Interactive AV spaces designed for engaging and technology focused experiences.",
          },
        ]),
      ],
    },
  },
};
