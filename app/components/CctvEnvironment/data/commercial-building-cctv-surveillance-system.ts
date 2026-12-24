import type { EnvPageData } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/commercial-building-cctv-surveillance-system`;
const TITLE = "Commercial Building CCTV Installation in Dubai | GS IT";
const DESCRIPTION =
  "Commercial building CCTV installation in Dubai for office towers, malls and mixed-use properties, with central monitoring, 4K cameras and support.";
const SERVICE_NAME = "Commercial Building CCTV Installation in Dubai";
const SERVICE_TYPE = "Commercial building CCTV installation";
const SERVICE_DESCRIPTION =
  "Building survey and camera layout, supply and installation, central monitoring, recording and storage, alarm and access control integration, and maintenance for office towers, malls and mixed-use buildings in Dubai.";
const OFFERS = [
  "Building Survey & Camera Layout",
  "Supply & Installation",
  "Central Monitoring & Alerts",
  "Recording & Storage",
  "Alarm & Access Control Integration",
  "Maintenance & 24/7 Support",
];

// Generated from the CCTV handoff page commercial-building-cctv-surveillance-system.html
export const data: EnvPageData = {
  "slug": "/commercial-building-cctv-surveillance-system",
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "CCTV for Commercial Buildings in Dubai: Towers, Malls & Mixed-Use | GS IT",
    "ogDescription": "Survey, install and monitor CCTV across lobbies, lifts, car parks and loading docks, with SIRA-approved engineers and 24/7 support for your building.",
    // Share image: app/(user)/commercial-building-cctv-surveillance-system/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-commercial-building/commercial-building-cctv-dubai-hero.jpg",
    "imageWidth": 920,
    "imageHeight": 765,
    "imageAlt": "Wall-mounted display on a media unit in a furnished room",
    "crumb": "Commercial Building CCTV"
  },
  // Schema from the SEO handoff, each block printed as its own script by the page.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // The Service image and primaryImageOfPage are set from the banner, and the FAQPage questions from the visible FAQ (envPageJsonLd in ../seo.ts).
  "jsonLd": [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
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
      serviceType: SERVICE_TYPE,
      url: URL,
      description: SERVICE_DESCRIPTION,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", name: "Building owners, landlords and facility managers in Dubai" },
      isRelatedTo: [
        { "@type": "Service", name: "CCTV Solutions and Installation in Dubai", url: `${CANONICAL_SITE}/cctv-solutions` },
        { "@type": "Service", name: "CCTV AMC services", url: `${CANONICAL_SITE}/cctv-amc-services-dubai` },
        { "@type": "Service", name: "Access control systems", url: `${CANONICAL_SITE}/access-control-systems` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Commercial Building CCTV services",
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
  bannerOverlayHideFrom:1550,
  "service": {
    "name": SERVICE_NAME,
    "serviceType": SERVICE_TYPE,
    "description": SERVICE_DESCRIPTION,
    "audience": {
      "type": "BusinessAudience",
      "name": "Building owners, landlords and facility managers in Dubai"
    },
    "related": [
      {
        "name": "CCTV Solutions and Installation in Dubai",
        "url": "/cctv-solutions"
      },
      {
        "name": "CCTV AMC services",
        "url": "/cctv-amc-services-dubai"
      },
      {
        "name": "Access control systems",
        "url": "/access-control-systems"
      }
    ],
    "offers": OFFERS
  },
  "banner": {
    "crumbs": [
      {
        "label": "Home",
        "href": "/"
      },
      {
        "label": "CCTV Solutions",
        "href": "/cctv-solutions"
      },
      {
        "label": "Commercial Building CCTV"
      }
    ],
    "tag": "CCTV Solutions · Commercial Buildings",
    "heading": "Commercial Building CCTV\n Installation in Dubai",
    "highlightLast": 3,
    "description": "Advanced surveillance for office towers, malls and mixed-use buildings, with wide coverage, clear visibility and 24/7 monitoring that helps detect issues early. Part of our CCTV solutions in Dubai.",
    "descriptionLinks": [
      {
        "text": "CCTV solutions in Dubai",
        "href": "/cctv-solutions"
      }
    ],
    "keypoints": [],
    "backgroundImage": "/assets/images/cctv-commercial-building/commercial-building-cctv-dubai-hero.webp",
    "mobbanner": "/assets/images/cctv-commercial-building/commercial-building-cctv-dubai-mob-banner.jpeg",
    "buttons": [
      {
        "text": "Get a Free Consultation",
        "icon": "ArrowRight",
        "bgButton": "bg-primary",
        "dark": true,
        "href": "#cb-quote",
        "hideUrl": true
      },
      {
        "text": "Call {phone}",
        "icon": "",
        "bgButton": "bg-white",
        "dark": false,
        "href": "{phone_href}"
      }
    ],
    "points": [
      {
        "value": "{years}+ years",
        "desc": "5,000+ projects in the UAE"
      },
      {
        "value": "SIRA approved",
        "desc": "Buildings, malls & ATMs"
      },
      {
        "value": "4K & HDR",
        "desc": "Clear evidence in any light"
      },
      {
        "value": "24/7 support",
        "desc": "Monitoring help & maintenance"
      }
    ]
  },
  "clients": true,
  "headVariant": "default",
  "sections": [
    {
      "type": "caps",
      "id": "cb-services",
      "head": {
        "tag": "Our services",
        "heading": "Reliable CCTV for\n Commercial Building Surveillance",
        "highlightLast": 3,
        "intro": {
          "text": "Busy towers and malls make blind spots risky. A well-designed system reduces theft and safety incidents, gives clear evidence for liability claims and cuts the need for on-site patrols."
        }
      },
      "items": [
        {
          "icon": "<path d=\"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z\"/><path d=\"M9 4v14M15 6v14\"/>",
          "title": "Building Survey & Camera Layout",
          "text": {
            "text": "We map lobbies, lifts, stairwells, car parks and loading areas, then plan a layout that meets SIRA and privacy rules."
          },
          "outcome": {
            "text": "You get: a camera plan for every common area."
          }
        },
        {
          "icon": "<path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z\"/>",
          "title": "Supply & Installation",
          "text": {
            "text": "4K and HDR cameras for high-contrast lobbies, and IP-rated, vandal-proof cameras outdoors, on wired PoE or wireless links."
          },
          "outcome": {
            "text": "You get: cabling through risers and floors, done by one team.",
            "links": [
              {
                "text": "cabling",
                "href": "/cctv-cabling"
              }
            ]
          }
        },
        {
          "icon": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"14\" rx=\"1.5\"/><path d=\"M12 4v14M3 11h18M9 21h6\"/>",
          "title": "Central Monitoring & Alerts",
          "text": {
            "text": "Every floor on one dashboard for your security desk, with AI motion alerts and real-time foot-traffic tracking."
          },
          "outcome": {
            "text": "You get: the whole building in view from one place."
          }
        },
        {
          "icon": "<ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"/>",
          "title": "Recording & Storage",
          "text": {
            "text": "On-site NVR recording with cloud backup, sized to SIRA retention with spare capacity and automatic restart after power cuts."
          },
          "outcome": {
            "text": "You get: footage that survives hardware damage."
          }
        },
        {
          "icon": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/><path d=\"M12 12.5V16\"/>",
          "title": "Alarm & Access Control Integration",
          "text": {
            "text": "Cameras linked to alarms and access control panels, so incidents are handled centrally from one dashboard."
          },
          "outcome": {
            "text": "You get: access control and CCTV working together.",
            "links": [
              {
                "text": "access control",
                "href": "/access-control-systems"
              }
            ]
          }
        },
        {
          "icon": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
          "title": "Maintenance & 24/7 Support",
          "text": {
            "text": "Scheduled maintenance checks across every floor, with 24/7 support from our team to prevent operational delays."
          },
          "outcome": {
            "text": "You get: an annual maintenance contract if you want one.",
            "links": [
              {
                "text": "annual maintenance contract",
                "href": "/cctv-amc-services-dubai"
              }
            ]
          }
        }
      ]
    },
    {
      "type": "coverage",
      "id": "cb-coverage",
      "head": {
        "tag": "Coverage zones",
        "heading": "Where Cameras Go in a\n Commercial Building",
        "highlightLast": 2,
        "intro": {
          "text": "Common areas carry the most risk and the most traffic. Each one gets a camera with a clear job."
        }
      },
      "plan": {
        "title": "Sample Building Camera Plan",
        "badge": "Illustrative example",
        "svg": "<svg viewBox=\"0 0 560 380\" width=\"100%\" role=\"img\" aria-labelledby=\"cb-plan-t\"><title id=\"cb-plan-t\">Illustrative commercial building ground floor: camera 1 covers the lobby and entrance, camera 2 the lift lobby, camera 3 the stairwell, camera 4 the ATM, camera 5 the loading dock, camera 6 reads plates at the car park barrier and camera 7 covers the car park. Tenant units have their own systems.</title><defs><pattern id=\"cb-marble\" width=\"16\" height=\"16\" patternUnits=\"userSpaceOnUse\"><rect width=\"16\" height=\"16\" fill=\"#F3F1EC\"/><path d=\"M16 0V16H0\" fill=\"none\" stroke=\"#E6E1D8\" stroke-width=\".7\"/></pattern><pattern id=\"cb-unit\" width=\"8\" height=\"8\" patternUnits=\"userSpaceOnUse\"><rect width=\"8\" height=\"8\" fill=\"#EEF1F5\"/><path d=\"M0 8L8 0\" stroke=\"#E0E5EC\" stroke-width=\".8\"/></pattern><radialGradient id=\"cb-g1\" gradientUnits=\"userSpaceOnUse\" cx=\"240\" cy=\"162\" r=\"100\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"cb-g2\" gradientUnits=\"userSpaceOnUse\" cx=\"290\" cy=\"104\" r=\"110\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"cb-g3\" gradientUnits=\"userSpaceOnUse\" cx=\"86\" cy=\"26\" r=\"80\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"cb-g4\" gradientUnits=\"userSpaceOnUse\" cx=\"360\" cy=\"172\" r=\"70\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"cb-g5\" gradientUnits=\"userSpaceOnUse\" cx=\"546\" cy=\"26\" r=\"230\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"cb-g6\" gradientUnits=\"userSpaceOnUse\" cx=\"500\" cy=\"330\" r=\"60\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"cb-g7\" gradientUnits=\"userSpaceOnUse\" cx=\"26\" cy=\"262\" r=\"450\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient></defs><rect width=\"560\" height=\"380\" fill=\"#E3EEDF\"/><rect x=\"20\" y=\"256\" width=\"532\" height=\"116\" fill=\"#D5DAE2\"/><path d=\"M40 262V292M40 340V370\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M88 262V292M88 340V370\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M136 262V292M136 340V370\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M184 262V292M184 340V370\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M232 262V292M232 340V370\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M280 262V292M280 340V370\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M328 262V292M328 340V370\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M376 262V292M376 340V370\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M424 262V292M424 340V370\" stroke=\"#fff\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"264\" width=\"17\" height=\"30\" rx=\"5\" fill=\"#2E5A9E\"/><rect x=\"55\" y=\"269\" width=\"11\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"55\" y=\"283\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"148\" y=\"264\" width=\"17\" height=\"30\" rx=\"5\" fill=\"#94A3B8\"/><rect x=\"151\" y=\"269\" width=\"11\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"151\" y=\"283\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"292\" y=\"264\" width=\"17\" height=\"30\" rx=\"5\" fill=\"#DC6B4A\"/><rect x=\"295\" y=\"269\" width=\"11\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"295\" y=\"283\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"100\" y=\"340\" width=\"17\" height=\"30\" rx=\"5\" fill=\"#475569\"/><rect x=\"103\" y=\"345\" width=\"11\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"103\" y=\"359\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"244\" y=\"340\" width=\"17\" height=\"30\" rx=\"5\" fill=\"#E2E8F0\"/><rect x=\"247\" y=\"345\" width=\"11\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"247\" y=\"359\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"388\" y=\"340\" width=\"17\" height=\"30\" rx=\"5\" fill=\"#2E5A9E\"/><rect x=\"391\" y=\"345\" width=\"11\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"391\" y=\"359\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/><path d=\"M40 318H460\" stroke=\"#fff\" stroke-width=\"2\" stroke-dasharray=\"10 8\" opacity=\".85\"/><rect x=\"476\" y=\"20\" width=\"76\" height=\"230\" fill=\"#D5DAE2\"/><rect x=\"490\" y=\"150\" width=\"34\" height=\"60\" rx=\"4\" fill=\"#fff\" stroke=\"#94A3B8\"/><rect x=\"494\" y=\"196\" width=\"26\" height=\"10\" rx=\"2\" fill=\"#9CC3F0\"/><rect x=\"20\" y=\"20\" width=\"450\" height=\"230\" fill=\"url(#cb-marble)\"/><rect x=\"90\" y=\"20\" width=\"100\" height=\"120\" fill=\"url(#cb-unit)\"/><rect x=\"300\" y=\"20\" width=\"80\" height=\"120\" fill=\"url(#cb-unit)\"/><rect x=\"380\" y=\"20\" width=\"90\" height=\"120\" fill=\"url(#cb-unit)\"/><path d=\"M26 32H82\" stroke=\"#94A3B8\" stroke-width=\"1.2\"/><path d=\"M26 40H82\" stroke=\"#94A3B8\" stroke-width=\"1.2\"/><path d=\"M26 48H82\" stroke=\"#94A3B8\" stroke-width=\"1.2\"/><path d=\"M26 56H82\" stroke=\"#94A3B8\" stroke-width=\"1.2\"/><path d=\"M26 64H82\" stroke=\"#94A3B8\" stroke-width=\"1.2\"/><path d=\"M26 72H82\" stroke=\"#94A3B8\" stroke-width=\"1.2\"/><path d=\"M26 80H82\" stroke=\"#94A3B8\" stroke-width=\"1.2\"/><rect x=\"204\" y=\"28\" width=\"20\" height=\"18\" rx=\"1\" fill=\"#94A3B8\"/><path d=\"M214 28V46\" stroke=\"#E5E7EB\"/><rect x=\"228\" y=\"28\" width=\"20\" height=\"18\" rx=\"1\" fill=\"#94A3B8\"/><path d=\"M238 28V46\" stroke=\"#E5E7EB\"/><rect x=\"252\" y=\"28\" width=\"20\" height=\"18\" rx=\"1\" fill=\"#94A3B8\"/><path d=\"M262 28V46\" stroke=\"#E5E7EB\"/><rect x=\"210\" y=\"196\" width=\"60\" height=\"14\" rx=\"7\" fill=\"#EAD9B9\" stroke=\"#C8B48F\"/><rect x=\"232\" y=\"199\" width=\"16\" height=\"5\" rx=\"1\" fill=\"#2B3445\"/><rect x=\"120\" y=\"186\" width=\"40\" height=\"14\" rx=\"5\" fill=\"#8EA3C2\"/><circle cx=\"140\" cy=\"214\" r=\"8\" fill=\"#CFE6D3\"/><rect x=\"320\" y=\"212\" width=\"18\" height=\"22\" rx=\"2\" fill=\"#0F3F8F\"/><rect x=\"323\" y=\"216\" width=\"12\" height=\"7\" rx=\"1\" fill=\"#9CC3F0\"/><g class=\"pl-cv\" data-z=\"1\"><polygon points=\"240,162 176,250 304,250\" fill=\"url(#cb-g1)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"2\"><polygon points=\"290,104 196,44 196,104\" fill=\"url(#cb-g2)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"3\"><polygon points=\"86,26 26,30 26,92 80,92\" fill=\"url(#cb-g3)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"4\"><polygon points=\"360,172 318,214 346,230\" fill=\"url(#cb-g4)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"5\"><polygon points=\"546,26 476,150 548,240\" fill=\"url(#cb-g5)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"6\"><polygon points=\"500,330 552,304 552,356\" fill=\"url(#cb-g6)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"7\"><polygon points=\"26,262 26,370 470,370 470,262\" fill=\"url(#cb-g7)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><path d=\"M200 250H20V20H470V160M470 200V250H280\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M90 20V140H190V20M300 20V140H470M380 20V140M20 96H90M190 104H300\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\"/><path d=\"M200 250h80\" stroke=\"#93C5FD\" stroke-width=\"3\"/><rect x=\"466\" y=\"162\" width=\"8\" height=\"36\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\".8\"/><path d=\"M552 300V356\" stroke=\"#DC2626\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><path d=\"M552 300V356\" stroke=\"#fff\" stroke-width=\"3\" stroke-dasharray=\"6 6\" stroke-dashoffset=\"6\"/><rect x=\"104.0\" y=\"76\" width=\"72\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"140\" y=\"87\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Tenant unit</text><rect x=\"314.0\" y=\"76\" width=\"140\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"384\" y=\"87\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Tenant units · own systems</text><rect x=\"21.0\" y=\"104\" width=\"66\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"54\" y=\"115\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Stairwell</text><rect x=\"205.0\" y=\"118\" width=\"70\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"240\" y=\"129\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Lift lobby</text><rect x=\"160.0\" y=\"226\" width=\"108\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"214\" y=\"237\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Lobby &amp; entrance</text><rect x=\"318.0\" y=\"242\" width=\"40\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"338\" y=\"253\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">ATM</text><rect x=\"471.0\" y=\"236\" width=\"82\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"512\" y=\"247\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Loading dock</text><rect x=\"218.0\" y=\"300\" width=\"64\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"250\" y=\"311\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Car park</text><rect x=\"458.0\" y=\"284\" width=\"84\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"500\" y=\"295\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Barrier · LPR</text><g class=\"pl-cm\" data-z=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 1: Lobby and entrance\"><circle class=\"pl-ring\" cx=\"256\" cy=\"172\" r=\"13\"/><circle cx=\"240\" cy=\"162\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"162\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"239\" cy=\"161\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"256\" cy=\"172\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"256\" y=\"175.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">1</text></g><g class=\"pl-cm\" data-z=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 2: Lift lobby\"><circle class=\"pl-ring\" cx=\"306\" cy=\"94\" r=\"13\"/><circle cx=\"290\" cy=\"104\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"290\" cy=\"104\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"289\" cy=\"103\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"306\" cy=\"94\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"306\" y=\"97.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">2</text></g><g class=\"pl-cm\" data-z=\"3\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 3: Stairwell\"><circle class=\"pl-ring\" cx=\"102\" cy=\"36\" r=\"13\"/><circle cx=\"86\" cy=\"26\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"86\" cy=\"26\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"85\" cy=\"25\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"102\" cy=\"36\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"102\" y=\"39.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">3</text></g><g class=\"pl-cm\" data-z=\"4\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 4: ATM\"><circle class=\"pl-ring\" cx=\"376\" cy=\"182\" r=\"13\"/><circle cx=\"360\" cy=\"172\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"360\" cy=\"172\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"359\" cy=\"171\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"376\" cy=\"182\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"376\" y=\"185.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">4</text></g><g class=\"pl-cm\" data-z=\"5\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 5: Loading dock\"><circle class=\"pl-ring\" cx=\"530\" cy=\"38\" r=\"13\"/><circle cx=\"546\" cy=\"26\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"546\" cy=\"26\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"545\" cy=\"25\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"530\" cy=\"38\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"530\" y=\"41.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">5</text></g><g class=\"pl-cm\" data-z=\"6\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 6: Car park barrier\"><circle class=\"pl-ring\" cx=\"486\" cy=\"344\" r=\"13\"/><circle cx=\"500\" cy=\"330\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"500\" cy=\"330\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"499\" cy=\"329\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"486\" cy=\"344\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"486\" y=\"347.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">6</text></g><g class=\"pl-cm\" data-z=\"7\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 7: Car park\"><circle class=\"pl-ring\" cx=\"42\" cy=\"276\" r=\"13\"/><circle cx=\"26\" cy=\"262\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"26\" cy=\"262\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"25\" cy=\"261\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"42\" cy=\"276\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"42\" y=\"279.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">7</text></g></svg>"
      },
      "hint": "Select a camera on the plan or a zone below to see its coverage.",
      "zones": [
        {
          "title": "Lobby & entrance",
          "verb": "Identify",
          "text": "everyone entering and leaving the building, at 25 fps."
        },
        {
          "title": "Lift lobby",
          "verb": "Observe",
          "text": "movement between floors and lift access."
        },
        {
          "title": "Stairwell",
          "verb": "Observe",
          "text": "stairs and fire exits, the usual blind spots."
        },
        {
          "title": "ATM",
          "verb": "Identify",
          "text": "each user with a recognition view, plus the cash slot and refilling angle."
        },
        {
          "title": "Loading dock",
          "verb": "Identify",
          "text": "deliveries, drivers and goods handling."
        },
        {
          "title": "Car park barrier",
          "verb": "Read",
          "text": "number plates of every vehicle entering the car park."
        },
        {
          "title": "Car park",
          "verb": "Observe",
          "text": "vehicles and people across the parking area."
        }
      ]
    },
    {
      "type": "formats",
      "id": "cb-formats",
      "head": {
        "tag": "Building types",
        "heading": "CCTV for Towers, Malls\n & Mixed-Use Buildings",
        "highlightLast": 3,
        "intro": {
          "text": "Every commercial building moves people differently. We plan coverage around how yours is used."
        }
      },
      "needLabel": "The challenge:",
      "doLabel": "What we do",
      "items": [
        {
          "icon": "<path d=\"M5 21V4h10v17M15 9h4v12M3 21h18M8 8h4M8 12h4M8 16h4\"/>",
          "title": "Office Towers",
          "need": "Constant foot traffic through lobbies, lifts and basements.",
          "do": {
            "text": "Lobby, lift and car park coverage on one central dashboard for the building’s security desk."
          }
        },
        {
          "icon": "<path d=\"M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6\"/>",
          "title": "Shopping Malls",
          "need": "Large crowds, many entrances and hidden corners.",
          "do": {
            "text": "Cameras placed at key access points and public routes, so security teams can follow movement and respond fast."
          }
        },
        {
          "icon": "<path d=\"M3 21V10l5-4 5 4v11M13 21V4h8v17M3 21h18\"/>",
          "title": "Mixed-Use Buildings",
          "need": "Shops, offices and homes sharing one structure.",
          "do": {
            "text": "Separate coverage for each use, managed together, with clear rules on who sees what."
          }
        },
        {
          "icon": "<circle cx=\"12\" cy=\"5\" r=\"2.5\"/><circle cx=\"5\" cy=\"19\" r=\"2.5\"/><circle cx=\"19\" cy=\"19\" r=\"2.5\"/><path d=\"M12 7.5v4M12 11.5L5 16.5M12 11.5l7 5\"/>",
          "title": "Business Parks & Complexes",
          "need": "Several buildings, gates and car parks on one site.",
          "do": {
            "text": "Multi-site management from a single dashboard, with weatherproof cameras outdoors."
          }
        }
      ]
    },
    {
      "type": "needs",
      "offset": true,
      "id": "cb-check",
      "head": {
        "tag": "Before you buy",
        "heading": "Commercial Building CCTV:\n The Essential Checklist",
        "highlightLast": 3,
        "intro": {
          "text": "We go beyond basic surveillance, helping you choose a system that gives the best return on your security spend."
        }
      },
      "needLabel": "The risk",
      "doLabel": "What we do",
      "rows": [
        {
          "icon": "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
          "title": "Privacy Compliance",
          "text": {
            "text": "Tenants, staff and visitors expect clear rules."
          },
          "solution": {
            "text": "We set up the camera layout, DVR/NVR recording and clear policies to regulatory standards."
          }
        },
        {
          "icon": "<path d=\"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01\"/>",
          "title": "Network Efficiency",
          "text": {
            "text": "HD cameras use a lot of bandwidth."
          },
          "solution": {
            "text": "We assess your network capacity and internet speeds to prevent system overload."
          }
        },
        {
          "icon": "<path d=\"M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\"/>",
          "title": "Cost Transparency",
          "text": {
            "text": "Hidden costs appear after installation."
          },
          "solution": {
            "text": "We factor in maintenance, licensing and upgrades, so you see costs for years ahead."
          }
        },
        {
          "icon": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>",
          "title": "Environment-Ready",
          "text": {
            "text": "Dust, harsh lighting and blind spots in busy spaces."
          },
          "solution": {
            "text": "Cameras specified for high-traffic commercial environments, indoors and out."
          }
        }
      ]
    },
    {
      "type": "positions",
      "id": "cb-tenants",
      "head": {
        "tag": "Landlords & tenants",
        "heading": "The Building System &\n Tenant Systems",
        "highlightLast": 2,
        "intro": {
          "text": "In a multi-tenant building, two kinds of CCTV work side by side. We plan both so nothing falls between them."
        }
      },
      "cards": [
        {
          "label": "Common areas",
          "title": [
            "The building’s",
            "system"
          ],
          "kind": "tick",
          "items": [
            "Lobbies, lifts, stairwells, car parks & loading areas",
            "Managed by the landlord or facility management",
            "One dashboard for the security desk",
            "SIRA rules usually apply to the building"
          ]
        },
        {
          "label": "Inside units",
          "title": [
            "Tenant",
            "systems"
          ],
          "kind": "tick",
          "items": [
            "Cameras inside each office or shop",
            "Run and viewed by the tenant",
            "Planned around the building’s cameras, with no gaps",
            "Shops & offices may have their own SIRA rules"
          ],
          "dark": true
        }
      ],
      "row": {
        "button": {
          "text": "Get a Free Consultation",
          "href": "#cb-quote",
          "hideUrl": true
        },
        "text": {
          "text": "Tenant looking for your own system? See office CCTV or retail CCTV.",
          "links": [
            {
              "text": "office CCTV",
              "href": "/office-cctv-installation-dubai"
            },
            {
              "text": "retail CCTV",
              "href": "/retail-store-cctv-solutions-dubai"
            }
          ]
        }
      }
    },
    {
      "type": "sira",
      "id": "cb-sira",
      "head": {
        "tag": "SIRA & maintenance",
        "heading": "SIRA Compliance\n & Ongoing Maintenance",
        "highlightLast": 3,
        "intro": {
          "text": "Commercial buildings and malls in Dubai must meet SIRA’s CCTV rules. A building-wide system needs regular care."
        }
      },
      "cards": [
        {
          "icon": {
            "src": "/assets/images/cctv-env/sira-logo.png",
            "alt": "SIRA logo",
            "width": 84,
            "height": 84
          },
          "title": [
            "What SIRA requires in",
            "commercial buildings"
          ],
          "chips": [
            "31 days retention",
            "75 days for ATMs",
            "10 fps minimum",
            "25 fps at entrances & ATMs",
            "20% storage buffer"
          ],
          "text": {
            "text": "Recorders must restart automatically after a power cut, and ATMs need a recognition view of the user, cash slot and refilling angle."
          },
          "button": {
            "text": "Explore  <uppercase>SIRA CCTV</uppercase> Services",
            "shortText": "<uppercase>SIRA CCTV</uppercase> Services",
            "href": "/sira-approved-cctv-company-dubai"
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-env/cctv-maintenance-icon.png",
            "alt": "",
            "width": 95,
            "height": 84
          },
          "title": [
            "Keep every floor",
            "recording"
          ],
          "text": {
            "text": "Our CCTV maintenance contract covers software updates, lens cleaning, connection checks and system health monitoring across the building, with 24/7 support."
          },
          "button": {
            "text": "Explore <uppercase>CCTV</uppercase> Maintenance",
            "shortText": "<uppercase>CCTV</uppercase> Maintenance",
            "href": "/cctv-amc-services-dubai"
          },
          "dark": true
        }
      ]
    },
    {
      "type": "process",
      "id": "cb-process",
      "head": {
        "tag": "How it works",
        "heading": "How We Install\n Commercial Building CCTV",
        "highlightLast": 3,
        "intro": {
          "text": "Real planning and compliance first, then a streamlined installation that keeps the building running."
        }
      },
      "columns": 5,
      "steps": [
        {
          "title": "Consultation & building survey",
          "text": {
            "text": "Our technicians review your building, risks and SIRA requirements, and suggest what each area needs."
          }
        },
        {
          "title": "Network & cost review",
          "text": {
            "text": "We check network capacity and include maintenance, licensing and upgrades in the plan, with no hidden fees."
          }
        },
        {
          "title": "Camera layout & quote",
          "text": {
            "text": "You see every camera on your floor plans, with an itemized quotation."
          }
        },
        {
          "title": "Installation & integration",
          "text": {
            "text": "Cameras are installed floor by floor without disrupting tenants, and linked with alarms and access control."
          }
        },
        {
          "title": "Testing & handover",
          "text": {
            "text": "We test recording and alerts, train your security team and start 24/7 support."
          }
        }
      ],
      "image": {
        "src": "/assets/images/cctv-commercial-building/commercial-building-bullet-cctv-cameras.webp",
        "alt": "Bullet CCTV cameras on a pole outside a glass commercial building",
        "caption": "Installed floor by floor, without disrupting tenants."
      },
      "panel": {
        "title": "Get a free building CCTV consultation",
        "titleTag": "h2",
        "text": "Tell us about your building, floors and car parks. Our SIRA-approved engineers will suggest the right system.",
        "buttons": [
          {
            "text": "Get a Consultation",
            "href": "#cb-quote",
            "hideUrl": true
          },
          {
            "text": "Call {phone}",
            "href": "{phone_href}"
          }
        ],
        "checklist": [
          "Survey of every common area",
          "Network & SIRA review",
          "Itemized quote, no hidden costs",
          "24/7 support after handover"
        ]
      }
    },
    {
      "type": "why",
      "id": "cb-why",
      "head": {
        "tag": "Why GS IT",
        "heading": "Why Choose GS IT for\n Commercial Building CCTV Installation?",
        "highlightLast": 4,
        "intro": {
          "text": "Customized CCTV for commercial buildings of every size in the UAE, backed by real planning and compliance."
        }
      },
      "items": [
        {
          "icon": {
            "src": "/assets/images/cctv-commercial-building/why-sira-approved-installation.png",
            "width": 88,
            "height": 68
          },
          "title": "SIRA-approved installation",
          "text": {
            "text": "As a SIRA-approved provider in Dubai, every installation for commercial buildings follows SIRA’s CCTV requirements."
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-commercial-building/why-custom-commercial-cctv.png",
            "width": 107,
            "height": 68
          },
          "title": "Custom commercial CCTV",
          "text": {
            "text": "From basic store monitoring to a large-scale surveillance network, the system is built for your building."
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-commercial-building/why-scalable-cctv-technology.png",
            "width": 93,
            "height": 68
          },
          "title": "Scalable CCTV technology",
          "text": {
            "text": "Systems are designed to grow, with easy integration of new technologies such as AI analytics."
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-commercial-building/why-24-7-support-maintenance.png",
            "width": 92,
            "height": 68
          },
          "title": "24/7 support & maintenance",
          "text": {
            "text": "Round-the-clock assistance and scheduled maintenance checks to prevent operational delays."
          }
        }
      ]
    },
    {
      "type": "related",
      "id": "cb-related",
      "head": {
        "tag": "Related services",
        "heading": "Related\n Services",
        "highlightLast": 1,
        "intro": {
          "text": "CCTV for the tenants and properties around your building."
        }
      },
      "items": [
        {
          "image": "/assets/images/cctv-env/cctv-install-new-page-main1.jpg",
          "alt": "Technician fitting a dome CCTV camera",
          "title": "All CCTV solutions",
          "text": "Installation for every type of property in Dubai.",
          "href": "/cctv-solutions"
        },
        {
          "image": "/assets/images/cctv-env/cctv-install-new-page-ss17.jpg",
          "alt": "Open-plan office with desks",
          "title": "Office CCTV",
          "text": "Cameras inside tenant offices.",
          "href": "/office-cctv-installation-dubai"
        },
        {
          "image": "/assets/images/cctv-env/cctv-install-new-page-ss14.jpg",
          "alt": "Supermarket aisle with shelves",
          "title": "Retail store CCTV",
          "text": "Shops and stores inside malls.",
          "href": "/retail-store-cctv-solutions-dubai"
        },
        {
          "image": "/assets/images/cctv-env/cctv-install-new-page-ss16.jpg",
          "alt": "Row of residential houses",
          "title": "Residential buildings",
          "text": "Lobbies, car parks and shared areas.",
          "href": "/residential-building-cctv-system"
        }
      ]
    }
  ],
  "faq": {
    "tag": "FAQs",
    "heading": "Commercial Building CCTV\n Questions",
    "highlightLast": 1,
    "subhead": "",
    "contact": true,
    "faqData": [
      {
        "question": "What are the best CCTV systems for commercial buildings in Dubai?",
        "answer": "The best systems are weatherproof, SIRA-compliant and built for busy spaces: high-definition cameras, strong night visibility, cloud and on-site storage, and 24/7 remote monitoring. When planned properly, they close security gaps without getting in the way of daily operations."
      },
      {
        "question": "How much does commercial security camera installation cost in Dubai?",
        "answer": "Cost depends on the size of the building, how the space is used and the level of monitoring you need: the number and type of cameras, recording method, cabling and whether you choose wired or wireless. We include maintenance, licensing and upgrades in the quote so there are no hidden fees."
      },
      {
        "question": "What is the difference between wireless and wired CCTV solutions for commercial buildings?",
        "answer": "Wireless cameras suit finished interiors where new cabling would be disruptive, and they deploy faster. Wired PoE systems give steadier monitoring with consistent power. For SIRA-regulated buildings, wired installation is preferred unless SIRA has given prior consent for wireless."
      },
      {
        "question": "Do I need cloud-based commercial CCTV security cameras for my business?",
        "answer": "Cloud storage makes monitoring easier for growing teams and keeps footage safe even if on-site hardware is damaged. Most buildings combine on-site NVR recording with cloud backup for remote access."
      },
      {
        "question": "What are the best outdoor CCTV cameras for commercial building surveillance in Dubai?",
        "answer": "Look for IP-rated weatherproof enclosures, night vision, HDR and vandal-proof construction designed for Dubai’s climate. Cameras over parking and loading areas add a visible layer of protection."
      },
      {
        "question": "What is the mandatory recording retention period for SIRA-regulated commercial security camera systems?",
        "answer": "SIRA requires at least 31 days of recording for commercial buildings and malls, and 75 days for ATM cameras. Footage must be recorded at 10 fps or more, and 25 fps at entrances, cash counters and ATMs. Storage should include a 20% buffer, and recorders must restart automatically after a power cut."
      },
      {
        "question": "What SIRA CCTV regulations apply to ATMs in commercial buildings and malls?",
        "answer": "ATMs need recognition-view coverage that captures the user clearly, plus the cash slot and the refilling angle. A face-only view is not enough, and ATM footage must be kept for at least 75 days."
      },
      {
        "question": "Can commercial CCTV systems integrate with existing alarm systems?",
        "answer": "Yes. Modern commercial CCTV integrates with alarms and access control panels, so the building’s security can be managed from one dashboard. This speeds up response during incidents, and we connect it without disrupting current operations."
      },
      {
        "question": "How many cameras does a mall need?",
        "answer": "It depends on the size of the mall and how people move through it. Cameras should focus on key access points and public routes rather than random areas, with each one placed to remove hidden corners. We plan the number during the site survey."
      },
      {
        "question": "What maintenance do commercial building security cameras require?",
        "answer": "Regular software updates, lens cleaning, connection checks and system health monitoring. GS IT provides scheduled maintenance through a CCTV AMC for consistent coverage and longer equipment life."
      },
      {
        "question": "What are the benefits of commercial building CCTV camera monitoring?",
        "answer": "Round-the-clock visibility, faster response to threats and fewer false alarms. Clear 4K footage helps resolve false liability claims and disputes, and central monitoring reduces the need for on-site patrols."
      }
    ]
  },
  "consult": {
    "id": "cb-quote",
    "tag": "Free consultation",
    "heading": "Seeking Smarter CCTV for\n Commercial Buildings?",
    "highlightLast": 2,
    "text": "Our SIRA-approved engineers can assist. We’ll review your building and recommend a system for every floor and car park.",
    "image": "/assets/images/cctv-commercial-building/commercial-building-cctv-dubai-hero.webp",
    "steps": [
      {
        "title": "Tell us about your building",
        "text": "Type, floors, car parks, tenants and any existing cameras."
      },
      {
        "title": "Building survey",
        "text": "We review common areas, network capacity and SIRA needs."
      },
      {
        "title": "Camera layout & quote",
        "text": "Every camera on your floor plans, with no hidden costs."
      }
    ],
    "form": {
      "title": "Get a Free Building CCTV Consultation",
      "sub": "We survey your building, then send a camera layout for every common area and an itemized quote.",
      "companyPlaceholder": "Company or building name",
      "serviceLabel": "What do you need?",
      "services": [
        {
          "value": "New building CCTV system",
          "label": "New building CCTV system"
        },
        {
          "value": "Mall CCTV",
          "label": "Shopping mall CCTV"
        },
        {
          "value": "Upgrade existing building CCTV",
          "label": "Upgrade existing system"
        },
        {
          "value": "SIRA-compliant building CCTV",
          "label": "SIRA-compliant building CCTV"
        },
        {
          "value": "Building CCTV maintenance or AMC",
          "label": "Maintenance or AMC"
        },
        {
          "value": "Other",
          "label": "Other"
        }
      ],
      "messageLabel": "Tell us about your building",
      "messagePlaceholder": "Office tower in JLT, 30 floors, 2 basement levels, ground-floor retail & an ATM…",
      "submitText": "Get a Free Consultation",
      "doneText": "Thanks. We have received your request and will be in touch shortly."
    }
  }
};
