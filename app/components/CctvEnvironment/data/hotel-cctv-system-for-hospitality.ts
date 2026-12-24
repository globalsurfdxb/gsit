import type { EnvPageData } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/hotel-cctv-system-for-hospitality`;
const TITLE = "Hotel CCTV System in Dubai | Hospitality Security Cameras | GS IT";
const DESCRIPTION =
  "Hotel CCTV installation in Dubai for lobbies, entrances, parking and shared areas, with SIRA-compliant design, AI analytics and 24/7 support.";
const SERVICE_NAME = "Hotel and Hospitality CCTV Solutions in Dubai";
const SERVICE_DESCRIPTION =
  "Property survey and zone planning, hotel security camera supply and installation, AI analytics, control room and mobile monitoring, SIRA compliance and maintenance for hotels and resorts in Dubai.";
const OFFERS = [
  "Property Survey & Zone Plan",
  "Total Coverage Systems",
  "Dim-Light & Discreet Cameras",
  "AI Analytics & Smart Search",
  "Control Room & Mobile Monitoring",
  "Maintenance & 24/7 Support",
];

// Generated from the CCTV handoff page hotel-cctv-system-for-hospitality.html
export const data: EnvPageData = {
  slug: "/hotel-cctv-system-for-hospitality",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    ogTitle: "Hotel & Hospitality CCTV in Dubai | SIRA-Ready Surveillance | GS IT",
    ogDescription:
      "Protect guests and property with discreet, SIRA-ready CCTV for hotels and resorts in Dubai, planned zone by zone around guest privacy.",
    // Share image: app/(user)/hotel-cctv-system-for-hospitality/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/cctv-hotel/hotel-cctv-system-dubai-hero.jpg",
    imageWidth: 920,
    imageHeight: 765,
    imageAlt:
      "Hotel reception desk in a bright lobby with a dome security camera on the wall",
    crumb: "Hotel CCTV",
  },
  // Schema from the SEO handoff, each block printed as its own script by the page.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // The Service image and primaryImageOfPage are set from the banner, and the FAQPage questions from the visible FAQ (envPageJsonLd in ../seo.ts).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: "GS IT", url: `${CANONICAL_SITE}/` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: SERVICE_NAME,
      serviceType: "Hotel CCTV installation",
      description: SERVICE_DESCRIPTION,
      url: URL,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", name: "Hotels and resorts in Dubai" },
      isRelatedTo: [
        { "@type": "Service", name: "CCTV Solutions and Installation in Dubai", url: `${CANONICAL_SITE}/cctv-solutions` },
        { "@type": "Service", name: "CCTV AMC services", url: `${CANONICAL_SITE}/cctv-amc-services-dubai` },
        { "@type": "Service", name: "Access control systems", url: `${CANONICAL_SITE}/access-control-systems` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Hotel CCTV services",
        itemListElement: OFFERS.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      isPartOf: { "@id": `${URL}#webpage` },
    },
  ],

  service: {
    name: SERVICE_NAME,
    serviceType: "Hotel CCTV installation",
    description: SERVICE_DESCRIPTION,
    audience: {
      type: "BusinessAudience",
      name: "Hotels and resorts in Dubai",
    },
    related: [
      {
        name: "CCTV Solutions and Installation in Dubai",
        url: "/cctv-solutions",
      },
      {
        name: "CCTV AMC services",
        url: "/cctv-amc-services-dubai",
      },
      {
        name: "Access control systems",
        url: "/access-control-systems",
      },
    ],
    offers: OFFERS,
  },
  bannerOverlayHideFrom: 1450, // no fade over the banner photo from 1400px up
  banner: {
    crumbs: [
      {
        label: "Home",
        href: "/",
      },
      {
        label: "CCTV Solutions",
        href: "/cctv-solutions",
      },
      {
        label: "Hotel CCTV",
      },
    ],
    tag: "CCTV Solutions · Hotels & Hospitality",
    heading: "Hotel & Hospitality CCTV\n Solutions in Dubai",
    highlightLast: 3,
    description:
      "SIRA-approved hotel CCTV systems that protect guests and property while working quietly in the background, from parking and lobbies to restaurants and back-of-house. Part of our CCTV solutions in Dubai.",
    descriptionLinks: [
      {
        text: "CCTV solutions in Dubai",
        href: "/cctv-solutions",
      },
    ],
    keypoints: [],
    backgroundImage:
      "/assets/images/cctv-hotel/hotel-cctv-system-dubai-hero.webp",
    mobbanner:
      "/assets/images/cctv-hotel/mob-hotel-cctv-system-dubai-hero.webp",
    backgroundImageAlt:
      "Hotel reception desk in a bright lobby with a dome security camera on the wall",
    buttons: [
      {
        text: "Get a Free Consultation",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#ht-quote",
        hideUrl: true,
      },
      {
        text: "Call {phone}",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "{phone_href}",
      },
    ],
    points: [
      {
        value: "{years}+ years",
        desc: "Security projects in the UAE",
      },
      {
        value: "SIRA approved",
        desc: "CCTV partner for hotels",
      },
      {
        value: "1080p to 4K",
        desc: "360° & low-light cameras",
      },
      {
        value: "24/7 support",
        desc: "Dubai-based team",
      },
    ],
  },
  clients: true,
  headVariant: "default", // section headings in the site's default SectionHeader look
  sections: [
    {
      type: "caps",
      id: "ht-services",
      head: {
        tag: "Our services",
        heading: "Hotel Surveillance for Security\n & Service Excellence",
        highlightLast: 3,
        intro: {
          text: "Beyond guest safety, hotel CCTV improves operational efficiency, protects your inventory and gives clear evidence when disputes arise.",
        },
      },
      items: [
        {
          icon: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
          title: "Property Survey & Zone Plan",
          text: {
            text: "We assess every zone of the hotel, from parking to back-of-house, and plan coverage around your layout, style and risk areas.",
          },
          outcome: {
            text: "You get: a zone-by-zone camera plan for your property.",
          },
        },
        {
          icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
          title: "Total Coverage Systems",
          text: {
            text: "360-degree, dome, bullet and fisheye cameras with 1080p to 4K imaging, so every public and staff area is covered.",
          },
          outcome: {
            text: "You get: cabling and cameras from one team.",
            links: [
              {
                text: "cabling",
                href: "/cctv-cabling",
              },
            ],
          },
        },
        {
          icon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
          title: "Dim-Light & Discreet Cameras",
          text: {
            text: "Infrared cameras for dark lawns and stairwells, and discreet designs that blend with your interiors in high-traffic areas.",
          },
          outcome: {
            text: "You get: protection that guests barely notice.",
          },
        },
        {
          icon: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
          title: "AI Analytics & Smart Search",
          text: {
            text: "Analytics flag unusual activity, tell people, animals and objects apart to cut false alarms, and help find footage fast.",
          },
          outcome: {
            text: "You get: faster response with fewer false alerts.",
          },
        },
        {
          icon: '<rect x="3" y="4" width="18" height="14" rx="1.5"/><path d="M12 4v14M3 11h18M9 21h6"/>',
          title: "Control Room & Mobile Monitoring",
          text: {
            text: "Every camera feeds an integrated VMS in your security office, with secure mobile access for managers and owners.",
          },
          outcome: {
            text: "You get: the whole property in view, on site or away.",
          },
        },
        {
          icon: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
          title: "Maintenance & 24/7 Support",
          text: {
            text: "Onsite maintenance from our Dubai team and 24/7 technical support. SIRA also requires an active maintenance contract.",
          },
          outcome: {
            text: "You get: an annual maintenance contract that keeps you compliant.",
            links: [
              {
                text: "annual maintenance contract",
                href: "/cctv-amc-services-dubai",
              },
            ],
          },
        },
      ],
    },
    {
      type: "coverage",
      id: "ht-coverage",
      head: {
        tag: "Coverage zones",
        heading: "Zone-by-Zone\n Hotel CCTV Coverage Map",
        highlightLast: 4,
        intro: {
          text: "Each zone gets the camera type that suits it, and every feed goes to your control room.",
        },
      },
      plan: {
        title: "Sample Hotel Camera Plan",
        badge: "Illustrative example",
        svg: '<svg viewBox="0 0 560 380" width="100%" role="img" aria-labelledby="ht-plan-t"><title id="ht-plan-t">Illustrative hotel ground floor: camera 1 covers parking and drop-off, camera 2 the entrance and lobby, camera 3 reception, camera 4 the corridor and elevators, camera 5 the restaurant, camera 6 the pool and gym, and camera 7 inventory and back-of-house. All feeds go to the control room.</title><defs><pattern id="ht-marble" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#F3F1EC"/><path d="M16 0V16H0" fill="none" stroke="#E6E1D8" stroke-width=".7"/></pattern><pattern id="ht-wood" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#EFE3D0"/><path d="M0 5H10" stroke="#E2D2B8" stroke-width=".8"/></pattern><pattern id="ht-deck" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#EADFCB"/><path d="M0 0V8" stroke="#DCCDB2" stroke-width=".8"/></pattern><radialGradient id="ht-g1" gradientUnits="userSpaceOnUse" cx="546" cy="278" r="230"><stop offset="0" stop-color="#114A9F" stop-opacity=".38"/><stop offset="1" stop-color="#114A9F" stop-opacity=".06"/></radialGradient><radialGradient id="ht-g2" gradientUnits="userSpaceOnUse" cx="214" cy="160" r="100"><stop offset="0" stop-color="#114A9F" stop-opacity=".38"/><stop offset="1" stop-color="#114A9F" stop-opacity=".06"/></radialGradient><radialGradient id="ht-g3" gradientUnits="userSpaceOnUse" cx="130" cy="176" r="110"><stop offset="0" stop-color="#114A9F" stop-opacity=".38"/><stop offset="1" stop-color="#114A9F" stop-opacity=".06"/></radialGradient><radialGradient id="ht-g4" gradientUnits="userSpaceOnUse" cx="296" cy="90" r="130"><stop offset="0" stop-color="#114A9F" stop-opacity=".38"/><stop offset="1" stop-color="#114A9F" stop-opacity=".06"/></radialGradient><radialGradient id="ht-g5" gradientUnits="userSpaceOnUse" cx="96" cy="80" r="90"><stop offset="0" stop-color="#114A9F" stop-opacity=".38"/><stop offset="1" stop-color="#114A9F" stop-opacity=".06"/></radialGradient><radialGradient id="ht-g6" gradientUnits="userSpaceOnUse" cx="412" cy="26" r="220"><stop offset="0" stop-color="#114A9F" stop-opacity=".38"/><stop offset="1" stop-color="#114A9F" stop-opacity=".06"/></radialGradient><radialGradient id="ht-g7" gradientUnits="userSpaceOnUse" cx="316" cy="26" r="130"><stop offset="0" stop-color="#114A9F" stop-opacity=".38"/><stop offset="1" stop-color="#114A9F" stop-opacity=".06"/></radialGradient></defs><rect width="560" height="380" fill="#E3EEDF"/><rect x="20" y="262" width="532" height="110" fill="#D5DAE2"/><path d="M300 300V330" stroke="#fff" stroke-width="1.5"/><path d="M340 300V330" stroke="#fff" stroke-width="1.5"/><path d="M380 300V330" stroke="#fff" stroke-width="1.5"/><path d="M420 300V330" stroke="#fff" stroke-width="1.5"/><path d="M460 300V330" stroke="#fff" stroke-width="1.5"/><path d="M500 300V330" stroke="#fff" stroke-width="1.5"/><path d="M540 300V330" stroke="#fff" stroke-width="1.5"/><path d="M40 318H260" stroke="#fff" stroke-width="2" stroke-dasharray="10 8" opacity=".85"/><rect x="312" y="304" width="17" height="30" rx="5" fill="#2E5A9E"/><rect x="392" y="304" width="17" height="30" rx="5" fill="#DC6B4A"/><rect x="472" y="304" width="17" height="30" rx="5" fill="#94A3B8"/><rect x="120" y="300" width="34" height="17" rx="5" fill="#475569"/><rect x="420" y="20" width="132" height="230" fill="url(#ht-deck)"/><rect x="444" y="58" width="84" height="104" rx="10" fill="#9CC3F0" stroke="#5C9BDC" stroke-width="1.5"/><path d="M452 84h68M452 110h68M452 136h68" stroke="#CFE6F8" stroke-width="1.2"/><rect x="440" y="196" width="20" height="10" rx="3" fill="#fff" stroke="#C8B48F"/><rect x="470" y="196" width="20" height="10" rx="3" fill="#fff" stroke="#C8B48F"/><rect x="500" y="196" width="20" height="10" rx="3" fill="#fff" stroke="#C8B48F"/><rect x="20" y="20" width="390" height="230" fill="url(#ht-marble)"/><rect x="20" y="20" width="150" height="130" fill="url(#ht-wood)"/><circle cx="50" cy="48" r="7" fill="#fff" stroke="#C8B48F"/><circle cx="50" cy="104" r="7" fill="#fff" stroke="#C8B48F"/><circle cx="90" cy="48" r="7" fill="#fff" stroke="#C8B48F"/><circle cx="90" cy="104" r="7" fill="#fff" stroke="#C8B48F"/><circle cx="130" cy="48" r="7" fill="#fff" stroke="#C8B48F"/><circle cx="130" cy="104" r="7" fill="#fff" stroke="#C8B48F"/><rect x="196" y="28" width="20" height="18" rx="1" fill="#94A3B8"/><path d="M206 28V46" stroke="#E5E7EB"/><rect x="222" y="28" width="20" height="18" rx="1" fill="#94A3B8"/><path d="M232 28V46" stroke="#E5E7EB"/><rect x="248" y="28" width="20" height="18" rx="1" fill="#94A3B8"/><path d="M258 28V46" stroke="#E5E7EB"/><rect x="330" y="40" width="10" height="56" rx="1" fill="#C7CFDB"/><rect x="350" y="40" width="10" height="56" rx="1" fill="#C7CFDB"/><rect x="370" y="40" width="10" height="56" rx="1" fill="#C7CFDB"/><rect x="390" y="40" width="10" height="56" rx="1" fill="#C7CFDB"/><rect x="320" y="200" width="36" height="12" rx="2" fill="#0F3F8F"/><rect x="362" y="200" width="36" height="12" rx="2" fill="#0F3F8F"/><rect x="324" y="202" width="28" height="7" rx="1" fill="#9CC3F0"/><rect x="366" y="202" width="28" height="7" rx="1" fill="#9CC3F0"/><rect x="40" y="206" width="90" height="14" rx="7" fill="#EAD9B9" stroke="#C8B48F"/><rect x="74" y="209" width="16" height="5" rx="1" fill="#2B3445"/><circle cx="230" cy="200" r="10" fill="#CFE6D3"/><rect x="250" y="190" width="30" height="12" rx="5" fill="#8EA3C2"/><rect x="170" y="262" width="88" height="6" rx="2" fill="#94A3B8"/><g class="pl-cv" data-z="1"><polygon points="546,278 330,368 548,368" fill="url(#ht-g1)" stroke="#114A9F" stroke-opacity=".45" stroke-width="1" stroke-dasharray="4 3"/></g><g class="pl-cv" data-z="2"><polygon points="214,160 176,246 296,246" fill="url(#ht-g2)" stroke="#114A9F" stroke-opacity=".45" stroke-width="1" stroke-dasharray="4 3"/></g><g class="pl-cv" data-z="3"><polygon points="130,176 26,244 120,246" fill="url(#ht-g3)" stroke="#114A9F" stroke-opacity=".45" stroke-width="1" stroke-dasharray="4 3"/></g><g class="pl-cv" data-z="4"><polygon points="296,90 176,30 176,146" fill="url(#ht-g4)" stroke="#114A9F" stroke-opacity=".45" stroke-width="1" stroke-dasharray="4 3"/></g><g class="pl-cv" data-z="5"><polygon points="96,80 40,30 160,30 160,120 30,120" fill="url(#ht-g5)" stroke="#114A9F" stroke-opacity=".45" stroke-width="1" stroke-dasharray="4 3"/></g><g class="pl-cv" data-z="6"><polygon points="412,26 548,40 548,244 430,244" fill="url(#ht-g6)" stroke="#114A9F" stroke-opacity=".45" stroke-width="1" stroke-dasharray="4 3"/></g><g class="pl-cv" data-z="7"><polygon points="316,26 404,30 404,144 320,144" fill="url(#ht-g7)" stroke="#114A9F" stroke-opacity=".45" stroke-width="1" stroke-dasharray="4 3"/></g><path d="M220 250H20V20H410V250H280" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round"/><path d="M170 20V60M170 100V250M20 150H140M300 20V150M300 150H410M300 150V226M300 226H410M170 150H190" fill="none" stroke="#475569" stroke-width="3"/><path d="M220 250h60" stroke="#93C5FD" stroke-width="3"/><path d="M410 60V100" stroke="#93C5FD" stroke-width="3"/><rect x="59.0" y="128" width="74" height="15" rx="7.5" fill="#fff" fill-opacity=".94" stroke="#DCE3EE"/><text x="96" y="139" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9.5" font-weight="500" fill="#2E2E2E">Restaurant</text><rect x="177.0" y="106" width="114" height="15" rx="7.5" fill="#fff" fill-opacity=".94" stroke="#DCE3EE"/><text x="234" y="117" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9.5" font-weight="500" fill="#2E2E2E">Elevators &amp; corridor</text><rect x="322.0" y="106" width="66" height="15" rx="7.5" fill="#fff" fill-opacity=".94" stroke="#DCE3EE"/><text x="355" y="117" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9.5" font-weight="500" fill="#2E2E2E">Inventory</text><rect x="303.0" y="182" width="104" height="15" rx="7.5" fill="#fff" fill-opacity=".94" stroke="#DCE3EE"/><text x="355" y="193" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9.5" font-weight="500" fill="#2E2E2E">Control room · VMS</text><rect x="42.0" y="182" width="68" height="15" rx="7.5" fill="#fff" fill-opacity=".94" stroke="#DCE3EE"/><text x="76" y="193" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9.5" font-weight="500" fill="#2E2E2E">Reception</text><rect x="275.0" y="240" width="50" height="15" rx="7.5" fill="#fff" fill-opacity=".94" stroke="#DCE3EE"/><text x="300" y="251" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9.5" font-weight="500" fill="#2E2E2E">Lobby</text><rect x="442.0" y="178" width="76" height="15" rx="7.5" fill="#fff" fill-opacity=".94" stroke="#DCE3EE"/><text x="480" y="189" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9.5" font-weight="500" fill="#2E2E2E">Pool &amp; gym</text><rect x="385.0" y="352" width="110" height="15" rx="7.5" fill="#fff" fill-opacity=".94" stroke="#DCE3EE"/><text x="440" y="363" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9.5" font-weight="500" fill="#2E2E2E">Parking &amp; drop-off</text><g class="pl-cm" data-z="1" role="button" tabindex="0" aria-label="Camera 1: Parking and drop-off"><circle class="pl-ring" cx="530" cy="292" r="13"/><circle cx="546" cy="278" r="8" fill="#fff" stroke="#2E3B52" stroke-width="1.5"/><circle cx="546" cy="278" r="3.5" fill="#1F2937"/><circle cx="545" cy="277" r="1" fill="#9CC3F0"/><circle cx="530" cy="292" r="8" fill="#114A9F" stroke="#fff" stroke-width="1.5"/><text x="530" y="295.5" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="600" fill="#fff">1</text></g><g class="pl-cm" data-z="2" role="button" tabindex="0" aria-label="Camera 2: Entrance and lobby"><circle class="pl-ring" cx="230" cy="170" r="13"/><circle cx="214" cy="160" r="8" fill="#fff" stroke="#2E3B52" stroke-width="1.5"/><circle cx="214" cy="160" r="3.5" fill="#1F2937"/><circle cx="213" cy="159" r="1" fill="#9CC3F0"/><circle cx="230" cy="170" r="8" fill="#114A9F" stroke="#fff" stroke-width="1.5"/><text x="230" y="173.5" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="600" fill="#fff">2</text></g><g class="pl-cm" data-z="3" role="button" tabindex="0" aria-label="Camera 3: Reception"><circle class="pl-ring" cx="146" cy="186" r="13"/><circle cx="130" cy="176" r="8" fill="#fff" stroke="#2E3B52" stroke-width="1.5"/><circle cx="130" cy="176" r="3.5" fill="#1F2937"/><circle cx="129" cy="175" r="1" fill="#9CC3F0"/><circle cx="146" cy="186" r="8" fill="#114A9F" stroke="#fff" stroke-width="1.5"/><text x="146" y="189.5" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="600" fill="#fff">3</text></g><g class="pl-cm" data-z="4" role="button" tabindex="0" aria-label="Camera 4: Corridors and elevators"><circle class="pl-ring" cx="280" cy="78" r="13"/><circle cx="296" cy="90" r="8" fill="#fff" stroke="#2E3B52" stroke-width="1.5"/><circle cx="296" cy="90" r="3.5" fill="#1F2937"/><circle cx="295" cy="89" r="1" fill="#9CC3F0"/><circle cx="280" cy="78" r="8" fill="#114A9F" stroke="#fff" stroke-width="1.5"/><text x="280" y="81.5" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="600" fill="#fff">4</text></g><g class="pl-cm" data-z="5" role="button" tabindex="0" aria-label="Camera 5: Restaurant"><circle class="pl-ring" cx="112" cy="90" r="13"/><circle cx="96" cy="80" r="8" fill="#fff" stroke="#2E3B52" stroke-width="1.5"/><circle cx="96" cy="80" r="3.5" fill="#1F2937"/><circle cx="95" cy="79" r="1" fill="#9CC3F0"/><circle cx="112" cy="90" r="8" fill="#114A9F" stroke="#fff" stroke-width="1.5"/><text x="112" y="93.5" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="600" fill="#fff">5</text></g><g class="pl-cm" data-z="6" role="button" tabindex="0" aria-label="Camera 6: Pool and gym"><circle class="pl-ring" cx="428" cy="38" r="13"/><circle cx="412" cy="26" r="8" fill="#fff" stroke="#2E3B52" stroke-width="1.5"/><circle cx="412" cy="26" r="3.5" fill="#1F2937"/><circle cx="411" cy="25" r="1" fill="#9CC3F0"/><circle cx="428" cy="38" r="8" fill="#114A9F" stroke="#fff" stroke-width="1.5"/><text x="428" y="41.5" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="600" fill="#fff">6</text></g><g class="pl-cm" data-z="7" role="button" tabindex="0" aria-label="Camera 7: Inventory and back-of-house"><circle class="pl-ring" cx="334" cy="42" r="13"/><circle cx="316" cy="26" r="8" fill="#fff" stroke="#2E3B52" stroke-width="1.5"/><circle cx="316" cy="26" r="3.5" fill="#1F2937"/><circle cx="315" cy="25" r="1" fill="#9CC3F0"/><circle cx="334" cy="42" r="8" fill="#114A9F" stroke="#fff" stroke-width="1.5"/><text x="334" y="45.5" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="600" fill="#fff">7</text></g></svg>',
      },
      hint: "Select a camera on the plan or a zone below to see its coverage.",
      zones: [
        {
          title: "Parking & drop-off",
          verb: "Read",
          text: "license plates with ANPR, and the perimeter with long-range bullet cameras.",
        },
        {
          title: "Entrance & lobby",
          verb: "Identify",
          text: "people entering the lobby with dome cameras that suit the interior.",
        },
        {
          title: "Reception & front desk",
          verb: "Identify",
          text: "cash handling and guest interactions at the desk.",
        },
        {
          title: "Corridors & elevators",
          verb: "Observe",
          text: "hallways and lifts, including the floor indicator, without looking into rooms.",
        },
        {
          title: "Restaurant",
          verb: "Observe",
          text: "guest flow across the floor from one ceiling fisheye.",
        },
        {
          title: "Pool & gym",
          verb: "Observe",
          text: "leisure areas with weather-rated cameras.",
        },
        {
          title: "Inventory & back-of-house",
          verb: "Observe",
          text: "stock movement and staff-only zones.",
        },
      ],
    },
    {
      type: "formats",
      id: "ht-challenges",
      head: {
        tag: "Operational challenges",
        heading: "How Hospitality CCTV Resolves\n Operational Challenges",
        highlightLast: 2,
        intro: {
          text: "Hotel surveillance addresses the full range of hospitality security risks, day and night.",
        },
      },
      needLabel: "The challenge:",
      doLabel: "What we do",
      items: [
        {
          icon: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
          title: "Theft & Break-Ins",
          need: "Guest belongings, inventory and cash are all targets.",
          do: {
            text: "24/7 monitoring of guest areas, stores and cash-handling zones.",
          },
        },
        {
          icon: '<circle cx="12" cy="7" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2M4 4l16 16"/>',
          title: "Trespassing & Disruptive Conduct",
          need: "Unauthorized entry, conflicts in lobbies or bars, problem guests.",
          do: {
            text: "Cameras deter entry, alert staff to altercations and track movement in crowded areas.",
          },
        },
        {
          icon: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
          title: "Threats & Emergencies",
          need: "Unattended packages, visible weapons, medical emergencies.",
          do: {
            text: "AI spots suspicious objects early, and real-time views help staff respond fast.",
          },
        },
        {
          icon: '<path d="M5 17h14M5 17v-5l2-5h10l2 5v5M5 12h14"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/>',
          title: "Vehicle Incidents & False Claims",
          need: "Vandalism in valet areas, accident and damage claims.",
          do: {
            text: "Parking, valet and delivery areas recorded in HD, so claims are resolved fairly.",
          },
        },
      ],
    },
    {
      type: "positions",
      id: "ht-privacy",
      head: {
        tag: "Guest privacy",
        heading: "Where Hotel Cameras Go &\n Where They Never Go",
        highlightLast: 4,
        intro: {
          text: "Under UAE privacy laws, some hotel spaces must never be recorded. We design every system around that line.",
        },
      },
      cards: [
        {
          label: "Covered",
          title: ["Public &", "staff areas"],
          kind: "tick",
          items: [
            "Lobbies, entrances & reception",
            "Corridors & elevators",
            "Restaurants, bars & pool decks",
            "Parking, service entrances & back-of-house",
          ],
        },
        {
          label: "Never covered",
          title: ["Private", "guest spaces"],
          kind: "cross",
          items: [
            "Guest rooms",
            "Bathrooms & toilets",
            "Spa & treatment rooms",
            "Changing areas",
          ],
          dark: true,
        },
      ],
    },
    {
      type: "checklist",
      id: "ht-inspection",
      head: {
        tag: "SIRA inspection",
        heading: "Why Hotel CCTV\n Fails SIRA Inspection",
        highlightLast: 3,
        intro: {
          text: "These are the most common reasons. We check every one before your inspection, to give you the best chance of passing first time.",
        },
      },
      items: [
        {
          text: "Cameras not on SIRA’s approved list, or below 1080p",
        },
        {
          text: "Outdoor cameras without IP66 or the required WDR level",
        },
        {
          text: "Service entrances or generator rooms not covered",
        },
        {
          text: "Camera angles wrong or views partly blocked",
        },
        {
          text: "Elevator cameras not showing the floor indicator",
        },
        {
          text: "No UPS backup, or runtime under 30 minutes",
        },
        {
          text: "CCTV on a shared hotel network",
        },
        {
          text: "Cabling below Cat 6",
        },
        {
          text: "No active maintenance contract",
        },
        {
          text: "Drawings that don’t match the installation",
        },
        {
          text: "Coded camera names instead of locations",
        },
        {
          text: "Time and date not synced with SIRA systems",
        },
        {
          text: "No footage extraction log",
        },
      ],
      row: {
        button: {
          text: "Get a Free Consultation",
          href: "#ht-quote",
          hideUrl: true,
        },
        text: {
          text: "Already failed an inspection? We can review the observations and fix them.",
        },
      },
    },
    {
      type: "sira",
      id: "ht-sira",
      head: {
        tag: "SIRA & maintenance",
        heading: "SIRA Compliance\n & Ongoing Maintenance",
        highlightLast: 3,
        intro: {
          text: "Hotel CCTV in Dubai is a legal requirement, and it must stay maintained to stay compliant.",
        },
      },
      cards: [
        {
          icon: {
            src: "/assets/images/cctv-env/sira-logo.png",
            alt: "SIRA logo",
            width: 84,
            height: 84,
          },
          title: ["Hotel CCTV is", "mandatory in Dubai"],
          chips: [
            "Luxury hotels",
            "Tourist hotels",
            "Administrative Resolution No. 13 of 2025",
          ],
          text: {
            text: "The Preventive Systems Manual sets the minimum standard, and a SIRA NOC is needed before the building completion certificate is issued.",
          },
          button: {
            text: "Explore  <uppercase>SIRA CCTV</uppercase> Services",
            shortText: "<uppercase>SIRA CCTV</uppercase> Services",
            href: "/sira-approved-cctv-company-dubai",
          },
        },
        {
          icon: {
            src: "/assets/images/cctv-env/cctv-maintenance-icon.png",
            alt: "",
            width: 95,
            height: 84,
          },
          title: ["Keep your hotel compliant", "& recording"],
          text: {
            text: "SIRA requires an active maintenance contract. Ours covers scheduled visits, recording checks and repairs, with 24/7 support from our Dubai team.",
          },
          button: {
            text: "Explore <uppercase>CCTV</uppercase> Maintenance",
            shortText: "<uppercase>CCTV</uppercase> Maintenance",
            href: "/cctv-amc-services-dubai",
          },
          dark: true,
        },
      ],
    },
    {
      type: "process",
      id: "ht-process",
      head: {
        tag: "How it works",
        heading: "How We Install\n Hotel CCTV",
        highlightLast: 2,
        intro: {
          text: "A clear, step-by-step timeline built around your hotel’s layout and guests.",
        },
      },
      columns: 5,
      steps: [
        {
          title: "Property survey & zone plan",
          text: {
            text: "We assess every zone and agree coverage with your security and operations teams.",
          },
        },
        {
          title: "SIRA-ready design & drawings",
          text: {
            text: "Cameras, network, UPS and storage are designed to the Preventive Systems Manual, with matching drawings.",
          },
        },
        {
          title: "Phased installation",
          text: {
            text: "Work is planned zone by zone within the agreed timeline, keeping the impact on guests to a minimum.",
          },
        },
        {
          title: "Control room & mobile setup",
          text: {
            text: "All cameras feed the VMS in your security office, with named views and secure mobile access.",
          },
        },
        {
          title: "Testing, inspection & handover",
          text: {
            text: "We test every camera against SIRA’s checklist, support the inspection and train your team.",
          },
        },
      ],
      image: {
        src: "/assets/images/cctv-hotel/hotel-entrance-lobby-cctv.webp",
        alt: "Guests walking through a hotel entrance lobby",
        caption: "Every camera feeds your security office.",
        position: "center 62%",
      },
      panel: {
        title: "Get a free hotel CCTV consultation",
        titleTag: "h2",
        text: "Tell us your property size, zones and inspection dates. We’ll plan a SIRA-ready system around them.",
        buttons: [
          {
            text: "Get a Consultation",
            href: "#ht-quote",
            hideUrl: true,
          },
          {
            text: "Call {phone}",
            href: "{phone_href}",
          },
        ],
        checklist: [
          "Survey of every hotel zone",
          "SIRA-ready design & drawings",
          "Phased work around your guests",
          "Inspection support & 24/7 help",
        ],
      },
    },
    {
      type: "why",
      id: "ht-why",
      head: {
        tag: "Why GS IT",
        heading: "Why Choose GS IT for\n Hospitality CCTV Installation?",
        highlightLast: 3,
        intro: {
          text: "We understand the security challenges hotels face, and design systems that also give management real-time insight.",
        },
      },
      items: [
        {
          icon: {
            src: "/assets/images/cctv-hotel/why-sira-certified-cctv-partner.png",
            width: 88,
            height: 68,
          },
          title: "SIRA-approved CCTV partner",
          text: {
            text: "High-performance hotel CCTV that meets Dubai’s hospitality standards and SIRA requirements.",
          },
        },
        {
          icon: {
            src: "/assets/images/cctv-hotel/why-hospitality-specific-expertise.png",
            width: 107,
            height: 68,
          },
          title: "Hospitality-specific expertise",
          text: {
            text: "Surveillance designed around each hotel’s size, style and zones, not a generic layout.",
          },
        },
        {
          icon: {
            src: "/assets/images/cctv-hotel/why-customizable-solutions.png",
            width: 93,
            height: 68,
          },
          title: "Customizable solutions",
          text: {
            text: "From compact wireless cameras to large-scale hotel systems that grow with your property.",
          },
        },
        {
          icon: {
            src: "/assets/images/cctv-hotel/why-local-presence-24-7-support.png",
            width: 92,
            height: 68,
          },
          title: "Local presence & 24/7 support",
          text: {
            text: "Dubai-based installation, maintenance and support, with rapid responses to any issue.",
          },
        },
      ],
    },
    {
      type: "related",
      id: "ht-related",
      head: {
        tag: "Related services",
        heading: "Related\n Services",
        highlightLast: 1,
        intro: {
          text: "Other GS IT services that hotel projects often need.",
        },
      },
      items: [
        {
          image: "/assets/images/cctv-env/cctv-install-new-page-main1.jpg",
          alt: "Technician fitting a dome CCTV camera",
          title: "All CCTV solutions",
          text: "Installation for every type of property in Dubai.",
          href: "/cctv-solutions",
        },
        {
          image: "/assets/images/cctv-env/cctv-install-new-page-ss10.jpg",
          alt: "Commercial office towers",
          title: "Commercial buildings",
          text: "Towers, malls and mixed-use buildings.",
          href: "/commercial-building-cctv-surveillance-system",
        },
        {
          image: "/assets/images/cctv-env/cctv-install-new-page-ss20.jpg",
          alt: "Outdoor bullet CCTV camera on a pole",
          title: "Outdoor & perimeter CCTV",
          text: "Parking, gates and grounds in heat and dust.",
          href: "/outdoor-cctv-camera-setup-dubai",
        },
        {
          image: "/assets/images/cctv-env/cctv-install-new-page-ss16.jpg",
          alt: "Row of residential houses",
          title: "Residential buildings",
          text: "Hotel apartments and residential towers.",
          href: "/residential-building-cctv-system",
        },
      ],
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "Hotel CCTV\n Questions",
    highlightLast: 1,
    subhead: "",
    contact: true,
    faqData: [
      {
        question: "Is CCTV mandatory for hotels in Dubai?",
        answer:
          "Yes. Hotels in Dubai, including luxury and tourist hotels, must install CCTV that meets SIRA’s Preventive Systems Manual. A SIRA NOC is needed before the building completion certificate is issued, and the system must stay maintained under an active maintenance contract.",
      },
      {
        question: "Where can cameras be installed in a hotel?",
        answer:
          "Cameras can cover public and staff areas: entrances, lobbies, reception, corridors, elevators, restaurants, bars, pool decks, parking, service entrances and back-of-house. They must never cover guest rooms, bathrooms, spa or treatment rooms, or changing areas.",
      },
      {
        question: "How much does hotel CCTV installation cost in Dubai?",
        answer:
          "Cost depends on the size of the property, the number of zones, the camera types and the storage and control room setup. After a property survey we send a zone-by-zone plan with an itemized quote.",
      },
      {
        question: "Why do hotel CCTV systems fail SIRA inspection?",
        answer:
          "Common reasons include cameras not on SIRA’s approved list, missing coverage at service entrances, elevator cameras that don’t show the floor indicator, no UPS backup, CCTV on a shared network, drawings that don’t match the installation and no active maintenance contract. We check every point before your inspection.",
      },
      {
        question: "Can you fix a hotel CCTV system that failed inspection?",
        answer:
          "Yes. We review the inspection observations, correct the cameras, network, drawings or documentation as needed, and support you through the re-inspection.",
      },
      {
        question: "Which cameras work best in hotels?",
        answer:
          "Discreet dome cameras suit lobbies and corridors, fisheye cameras cover restaurants from one point, weather-rated bullet cameras cover pools and perimeters, and ANPR cameras read plates at parking and drop-off. Infrared and low-light models handle dark areas at night.",
        links: [{ text: "ANPR cameras", href: "/ai-video-analytics-anpr" }],
      },
      {
        question: "Will installation disturb our guests?",
        answer:
          "We plan the work zone by zone within an agreed timeline, schedule noisy tasks for quiet hours and keep guest areas tidy, so the impact on guests stays minimal.",
      },
      {
        question: "Can managers view hotel cameras remotely?",
        answer:
          "Yes. Every camera feeds an integrated VMS in your security office, and managers and owners get secure mobile access to live and recorded footage.",
      },
      {
        question: "How does AI analytics help hotel security?",
        answer:
          "AI analytics flag unusual activity and unattended objects, tell people, animals and objects apart to cut false alarms, and let your team search footage quickly instead of scrolling through hours of video.",
      },
      {
        question: "Can you upgrade our existing hotel CCTV?",
        answer:
          "Yes. We assess your current cameras, recorders and cabling, keep what still meets SIRA requirements and replace or add what’s needed, often in phases.",
      },
      {
        question: "What maintenance does hotel CCTV need?",
        answer:
          "Scheduled visits for cleaning, recording and storage checks, firmware updates and repairs. SIRA requires an active maintenance contract, and our CCTV AMC covers this with 24/7 support.",
      },
      {
        question: "How does a hotel CCTV system work?",
        answer:
          "Cameras in public and staff areas record to secure storage and stream to a video management system (VMS) in your security office. AI analytics flag unusual activity, and managers get secure mobile access to live and recorded footage.",
      },
      {
        question: "How is hotel CCTV different from regular CCTV?",
        answer:
          "Hotel CCTV is planned around guest privacy and hospitality layouts. Discreet cameras cover public and staff areas only, never guest rooms, bathrooms, spa or changing areas, and the design follows SIRA requirements.",
      },
    ],
  },
  consult: {
    id: "ht-quote",
    tag: "Free consultation",
    heading: "Ready to Secure Your\n Hotel or Resort?",
    highlightLast: 3,
    text: "Talk to our hospitality CCTV team. We’ll review your property and recommend a SIRA-ready system that protects guests without intruding.",
    image: "/assets/images/cctv-hotel/hotel-cctv-system-dubai-cta-banner.webp",
    steps: [
      {
        title: "Tell us about your hotel",
        text: "Size, zones, existing cameras and inspection dates.",
      },
      {
        title: "Property survey",
        text: "We review every zone, risk area and SIRA requirement.",
      },
      {
        title: "Zone plan & quote",
        text: "Every camera on your plans, with an itemized price.",
      },
    ],
    form: {
      title: "Get a Free Hotel CCTV Consultation",
      sub: "We survey your property, then send a zone-by-zone camera plan and an itemized quote.",
      companyPlaceholder: "Hotel or company name",
      serviceLabel: "What do you need?",
      services: [
        {
          value: "New hotel CCTV system",
          label: "New hotel CCTV system",
        },
        {
          value: "SIRA inspection fixes",
          label: "Fix a failed SIRA inspection",
        },
        {
          value: "Upgrade existing hotel CCTV",
          label: "Upgrade existing system",
        },
        {
          value: "SIRA-compliant hotel CCTV",
          label: "SIRA-compliant hotel CCTV",
        },
        {
          value: "Hotel CCTV maintenance or AMC",
          label: "Maintenance or AMC",
        },
        {
          value: "Other",
          label: "Other",
        },
      ],
      messageLabel: "Tell us about your hotel",
      messagePlaceholder:
        "4-star hotel in Deira, 180 rooms, 2 restaurants, pool & basement parking…",
      submitText: "Get a Free Consultation",
      doneText:
        "Thanks. We have received your request and will be in touch shortly.",
    },
  },
};
