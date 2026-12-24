import type { EnvPageData } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/outdoor-cctv-camera-setup-dubai`;
const TITLE = "Outdoor CCTV Camera Installation in Dubai | GS IT";
const DESCRIPTION =
  "Outdoor CCTV installation in Dubai for gates, car parks, perimeters and yards, with weatherproof cameras, night vision, AI alerts and remote monitoring.";
const SERVICE_NAME = "Outdoor CCTV Installation in Dubai";
const SERVICE_TYPE = "Outdoor and perimeter CCTV installation";
const SERVICE_DESCRIPTION =
  "Site survey, perimeter and gate surveillance, parking and vehicle monitoring, weatherproof outdoor cameras, storage and remote viewing, integration, maintenance and 24/7 remote support in Dubai.";
const AUDIENCE = "Facility managers and property owners in Dubai";
const OFFERS = [
  "Site Survey & Risk Assessment",
  "Perimeter & Gate Surveillance",
  "Parking & Vehicle Monitoring",
  "Upgrades & Integration",
  "Recording, Storage & Remote Viewing",
  "Maintenance & 24/7 Support",
];
// The banner photo was replaced (two bullet cameras on a pole), so this alt describes the new photo, not the handoff's old one
const BANNER_ALT = "Two outdoor bullet CCTV cameras mounted on a pole against a blue sky";

// Generated from the CCTV handoff page outdoor-cctv-camera-setup-dubai.html
export const data: EnvPageData = {
  "slug": "/outdoor-cctv-camera-setup-dubai",
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "Outdoor CCTV in Dubai: Fences, Gates & Car Parks Covered | GS IT",
    "ogDescription": "Weatherproof outdoor cameras, thermal detection and AI alerts for your perimeter. Book a free site audit and get an itemized camera, pole and cable plan.",
    // Share image: app/(user)/outdoor-cctv-camera-setup-dubai/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-outdoor/outdoor-cctv-camera-setup-dubai-mob-banner.jpg",
    "imageWidth": 900,
    "imageHeight": 865,
    "imageAlt": BANNER_ALT,
    "crumb": "Outdoor CCTV"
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
      inLanguage: "en",
      publisher: businessRef,
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      mainEntity: { "@id": `${URL}#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: SERVICE_NAME,
      serviceType: SERVICE_TYPE,
      description: SERVICE_DESCRIPTION,
      url: URL,
      provider: businessRef,
      areaServed: {
        "@type": "City",
        name: "Dubai",
        containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
      },
      audience: { "@type": "BusinessAudience", name: AUDIENCE },
      isRelatedTo: [
        { "@type": "Service", name: "CCTV Solutions and Installation in Dubai", url: `${CANONICAL_SITE}/cctv-solutions` },
        { "@type": "Service", name: "CCTV AMC services", url: `${CANONICAL_SITE}/cctv-amc-services-dubai` },
        { "@type": "Service", name: "CCTV cabling", url: `${CANONICAL_SITE}/cctv-cabling` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Outdoor CCTV services",
        itemListElement: OFFERS.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      inLanguage: "en",
    },
  ],
  "service": {
    "name": SERVICE_NAME,
    "serviceType": SERVICE_TYPE,
    "description": SERVICE_DESCRIPTION,
    "audience": {
      "type": "BusinessAudience",
      "name": AUDIENCE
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
        "name": "CCTV cabling",
        "url": "/cctv-cabling"
      }
    ],
    "offers": OFFERS
  },

  "bannerDark": false,
  "bannerAccentPrimary": true,
  "banner": {

    "tag": "CCTV Solutions · Outdoor & Perimeter",
    "heading": "Outdoor CCTV\n Installation in Dubai",
    "highlightLast": 3,
    "description": "GS IT handles outdoor CCTV camera setup and installation across Dubai for facilities that need stable perimeter monitoring, weather-resistant surveillance and clear visibility around exposed external areas. Part of our CCTV solutions in Dubai.",

    "backgroundImage": "/assets/images/cctv-outdoor/outdoor-cctv-camera-setup-dubai-banner.jpg",
    "mobbanner": "/assets/images/cctv-outdoor/outdoor-cctv-camera-setup-dubai-mob-banner.jpg",
    "backgroundImageAlt": BANNER_ALT,
    "buttons": [
      {
        "text": "Book a Free Site Audit",
        "icon": "ArrowRight",
        "bgButton": "bg-primary",
        "dark": true,
        "href": "#od-quote",
        "hideUrl": true
      },
      {
        "text": "Call {phone}",
        "icon": "",
        "bgButton": "bg-transparent !border-white",
        "hoverBg": "bg-white/10",
        "dark": true,
        "href": "{phone_href}"
      }
    ],
    "points": [
      {
        "value": "{years}+ years",
        "desc": "Deployments across the UAE"
      },
      {
        "value": "SIRA approved",
        "desc": "Engineers for regulated sites"
      },
      {
        "value": "IP66/IP67 rated",
        "desc": "Sealed against dust & water"
      },
      {
        "value": "24/7 support",
        "desc": "Remote technicians on call"
      }
    ]
  },
  "clients": true,
  "headVariant": "default",
  "sections": [
    {
      "type": "caps",
      "id": "od-services",
      "head": {
        "tag": "Our services",
        "heading": "Our Outdoor CCTV\n Services",
        "highlightLast": 1,
        "intro": {
          "text": "We deliver outdoor CCTV solutions that combine intelligent cameras with recording systems built for demanding outdoor environments, cutting manual patrols, speeding up response and giving clear evidence for incidents and claims."
        }
      },
      "items": [
        {
          "icon": "<path d=\"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z\"/><path d=\"M9 4v14M15 6v14\"/>",
          "title": "Site Survey & Risk Assessment",
          "text": {
            "text": "We walk your boundary, gates, car parks and yards, check sun direction and exposure, and confirm whether SIRA requirements apply."
          },
          "outcome": {
            "text": "You get: a camera plan for every outdoor zone."
          }
        },
        {
          "icon": "<path d=\"M4 21V7l2-3 2 3v14M10 21V7l2-3 2 3v14M16 21V7l2-3 2 3v14M2 11h20M2 17h20\"/>",
          "title": "Perimeter & Gate Surveillance",
          "text": {
            "text": "Cameras along fence lines and at every entry point, with AI line-crossing and intrusion alerts for after-hours movement."
          },
          "outcome": {
            "text": "You get: an alert the moment someone crosses the boundary."
          }
        },
        {
          "icon": "<path d=\"M5 17h14M6 17l1.5-5h9L18 17\"/><circle cx=\"8\" cy=\"17.5\" r=\"1.5\"/><circle cx=\"16\" cy=\"17.5\" r=\"1.5\"/><path d=\"M4 12h16\"/>",
          "title": "Parking & Vehicle Monitoring",
          "text": {
            "text": "Car parks, driveways and dock areas covered for daily vehicle movement, with LPR cameras logging plates at the gates."
          },
          "outcome": {
            "text": "You get: vehicles and plates on record for every entry."
          }
        },
        {
          "icon": "<path d=\"M21 12a9 9 0 1 1-3-6.7L21 8\"/><path d=\"M21 3v5h-5\"/>",
          "title": "Upgrades & Integration",
          "text": {
            "text": "We add or replace outdoor cameras on an existing system and link them to your access control platform for one monitoring dashboard."
          },
          "outcome": {
            "text": "You get: access control and CCTV managed together.",
            "links": [
              {
                "text": "access control",
                "href": "/access-control-systems"
              }
            ]
          }
        },
        {
          "icon": "<rect x=\"2\" y=\"4\" width=\"14\" height=\"10\" rx=\"1.5\"/><path d=\"M6 18h6M9 14v4\"/><rect x=\"17\" y=\"9\" width=\"5\" height=\"11\" rx=\"1\"/>",
          "title": "Recording, Storage & Remote Viewing",
          "text": {
            "text": "On-premises and cloud storage sized to your retention needs, with live and recorded viewing on phone or PC."
          },
          "outcome": {
            "text": "You get: remote access limited to authorized users."
          }
        },
        {
          "icon": "<path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z\"/>",
          "title": "Maintenance & 24/7 Support",
          "text": {
            "text": "Scheduled onsite maintenance to clear dust and check every view, plus 24/7 remote support when a camera goes offline."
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
      "id": "od-coverage",
      "head": {
        "tag": "Camera coverage",
        "heading": "Where Outdoor CCTV Makes\n the Biggest Difference",
        "highlightLast": 3,
        "intro": {
          "text": "Entrances, parking lots and perimeter boundaries are often left exposed. A properly planned outdoor CCTV installation brings continuous visibility to these spaces."
        }
      },
      "plan": {
        "title": "Sample Outdoor Camera Plan",
        "badge": "Illustrative example",
        "svg": "<svg viewBox=\"0 0 560 380\" width=\"100%\" role=\"img\" aria-labelledby=\"od-plan-t\"><title id=\"od-plan-t\">Illustrative outdoor site plan: camera 1 reads plates at the main gate, camera 2 covers the car park, camera 3 the main entrance, camera 4 the north fence line, thermal camera 5 the unlit west fence, camera 6 the service gate and dock, and camera 7 the equipment yard.</title><defs><pattern id=\"od-pave\" width=\"12\" height=\"12\" patternUnits=\"userSpaceOnUse\"><rect width=\"12\" height=\"12\" fill=\"#E4E7EC\"/><path d=\"M12 0V12H0\" fill=\"none\" stroke=\"#D5DAE2\" stroke-width=\".7\"/></pattern><pattern id=\"od-roof\" width=\"10\" height=\"10\" patternUnits=\"userSpaceOnUse\"><rect width=\"10\" height=\"10\" fill=\"#C9D1DE\"/><path d=\"M0 10L10 0\" stroke=\"#BCC5D3\" stroke-width=\".8\"/></pattern><radialGradient id=\"od-g1\" gradientUnits=\"userSpaceOnUse\" cx=\"64\" cy=\"292\" r=\"70\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"od-g2\" gradientUnits=\"userSpaceOnUse\" cx=\"294\" cy=\"362\" r=\"280\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"od-g3\" gradientUnits=\"userSpaceOnUse\" cx=\"290\" cy=\"186\" r=\"90\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"od-g4\" gradientUnits=\"userSpaceOnUse\" cx=\"546\" cy=\"22\" r=\"300\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"od-g5\" gradientUnits=\"userSpaceOnUse\" cx=\"22\" cy=\"22\" r=\"300\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"od-g6\" gradientUnits=\"userSpaceOnUse\" cx=\"538\" cy=\"168\" r=\"120\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"od-g7\" gradientUnits=\"userSpaceOnUse\" cx=\"172\" cy=\"30\" r=\"150\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient></defs><rect width=\"560\" height=\"380\" fill=\"#E3EEDF\"/><rect x=\"14\" y=\"290\" width=\"532\" height=\"76\" fill=\"#D5DAE2\"/><rect x=\"290\" y=\"206\" width=\"256\" height=\"160\" fill=\"#D5DAE2\"/><rect x=\"400\" y=\"60\" width=\"146\" height=\"90\" fill=\"url(#od-pave)\"/><rect x=\"24\" y=\"24\" width=\"140\" height=\"130\" fill=\"url(#od-pave)\"/><path d=\"M40 328H280\" stroke=\"#fff\" stroke-width=\"2\" stroke-dasharray=\"10 8\" opacity=\".85\"/><path d=\"M306 236V272M306 300V336\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M335 236V272M335 300V336\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M364 236V272M364 300V336\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M393 236V272M393 300V336\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M422 236V272M422 300V336\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M451 236V272M451 300V336\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M480 236V272M480 300V336\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M509 236V272M509 300V336\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M538 236V272M538 300V336\" stroke=\"#fff\" stroke-width=\"1.5\"/><g transform=\"rotate(0 321 254)\"><rect x=\"312\" y=\"239\" width=\"18\" height=\"30\" rx=\"5\" fill=\"#2E5A9E\"/><rect x=\"315\" y=\"245\" width=\"12\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"315\" y=\"258\" width=\"12\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/></g><g transform=\"rotate(0 379 254)\"><rect x=\"370\" y=\"239\" width=\"18\" height=\"30\" rx=\"5\" fill=\"#94A3B8\"/><rect x=\"373\" y=\"245\" width=\"12\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"373\" y=\"258\" width=\"12\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/></g><g transform=\"rotate(0 437 254)\"><rect x=\"428\" y=\"239\" width=\"18\" height=\"30\" rx=\"5\" fill=\"#DC6B4A\"/><rect x=\"431\" y=\"245\" width=\"12\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"431\" y=\"258\" width=\"12\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/></g><g transform=\"rotate(0 495 254)\"><rect x=\"486\" y=\"239\" width=\"18\" height=\"30\" rx=\"5\" fill=\"#475569\"/><rect x=\"489\" y=\"245\" width=\"12\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"489\" y=\"258\" width=\"12\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/></g><g transform=\"rotate(0 350 318)\"><rect x=\"341\" y=\"303\" width=\"18\" height=\"30\" rx=\"5\" fill=\"#E2E8F0\"/><rect x=\"344\" y=\"309\" width=\"12\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"344\" y=\"322\" width=\"12\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/></g><g transform=\"rotate(0 466 318)\"><rect x=\"457\" y=\"303\" width=\"18\" height=\"30\" rx=\"5\" fill=\"#2E5A9E\"/><rect x=\"460\" y=\"309\" width=\"12\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"460\" y=\"322\" width=\"12\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/></g><g transform=\"rotate(0 524 318)\"><rect x=\"515\" y=\"303\" width=\"18\" height=\"30\" rx=\"5\" fill=\"#94A3B8\"/><rect x=\"518\" y=\"309\" width=\"12\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"518\" y=\"322\" width=\"12\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/></g><rect x=\"180\" y=\"40\" width=\"220\" height=\"130\" fill=\"url(#od-roof)\" stroke=\"#475569\" stroke-width=\"4\"/><rect x=\"214\" y=\"70\" width=\"26\" height=\"18\" rx=\"2\" fill=\"#AEB8C8\"/><rect x=\"330\" y=\"104\" width=\"34\" height=\"22\" rx=\"2\" fill=\"#AEB8C8\"/><text x=\"290\" y=\"128\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"500\" fill=\"#475569\">Office building</text><rect x=\"272\" y=\"170\" width=\"36\" height=\"10\" rx=\"2\" fill=\"#94A3B8\"/><rect x=\"400\" y=\"84\" width=\"10\" height=\"40\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\".8\"/><rect x=\"440\" y=\"72\" width=\"60\" height=\"22\" rx=\"1\" fill=\"#2E5A9E\"/><path d=\"M444 74V92\" stroke=\"#00000022\"/><path d=\"M448 74V92\" stroke=\"#00000022\"/><path d=\"M452 74V92\" stroke=\"#00000022\"/><path d=\"M456 74V92\" stroke=\"#00000022\"/><path d=\"M460 74V92\" stroke=\"#00000022\"/><path d=\"M464 74V92\" stroke=\"#00000022\"/><path d=\"M468 74V92\" stroke=\"#00000022\"/><path d=\"M472 74V92\" stroke=\"#00000022\"/><path d=\"M476 74V92\" stroke=\"#00000022\"/><path d=\"M480 74V92\" stroke=\"#00000022\"/><path d=\"M484 74V92\" stroke=\"#00000022\"/><path d=\"M488 74V92\" stroke=\"#00000022\"/><path d=\"M492 74V92\" stroke=\"#00000022\"/><path d=\"M496 74V92\" stroke=\"#00000022\"/><rect x=\"440\" y=\"104\" width=\"60\" height=\"22\" rx=\"1\" fill=\"#C2410C\"/><path d=\"M444 106V124\" stroke=\"#00000022\"/><path d=\"M448 106V124\" stroke=\"#00000022\"/><path d=\"M452 106V124\" stroke=\"#00000022\"/><path d=\"M456 106V124\" stroke=\"#00000022\"/><path d=\"M460 106V124\" stroke=\"#00000022\"/><path d=\"M464 106V124\" stroke=\"#00000022\"/><path d=\"M468 106V124\" stroke=\"#00000022\"/><path d=\"M472 106V124\" stroke=\"#00000022\"/><path d=\"M476 106V124\" stroke=\"#00000022\"/><path d=\"M480 106V124\" stroke=\"#00000022\"/><path d=\"M484 106V124\" stroke=\"#00000022\"/><path d=\"M488 106V124\" stroke=\"#00000022\"/><path d=\"M492 106V124\" stroke=\"#00000022\"/><path d=\"M496 106V124\" stroke=\"#00000022\"/><rect x=\"36\" y=\"40\" width=\"50\" height=\"20\" rx=\"1\" fill=\"#4D7C5B\"/><path d=\"M40 42V58\" stroke=\"#00000022\"/><path d=\"M44 42V58\" stroke=\"#00000022\"/><path d=\"M48 42V58\" stroke=\"#00000022\"/><path d=\"M52 42V58\" stroke=\"#00000022\"/><path d=\"M56 42V58\" stroke=\"#00000022\"/><path d=\"M60 42V58\" stroke=\"#00000022\"/><path d=\"M64 42V58\" stroke=\"#00000022\"/><path d=\"M68 42V58\" stroke=\"#00000022\"/><path d=\"M72 42V58\" stroke=\"#00000022\"/><path d=\"M76 42V58\" stroke=\"#00000022\"/><path d=\"M80 42V58\" stroke=\"#00000022\"/><rect x=\"36\" y=\"66\" width=\"50\" height=\"20\" rx=\"1\" fill=\"#2E5A9E\"/><path d=\"M40 68V84\" stroke=\"#00000022\"/><path d=\"M44 68V84\" stroke=\"#00000022\"/><path d=\"M48 68V84\" stroke=\"#00000022\"/><path d=\"M52 68V84\" stroke=\"#00000022\"/><path d=\"M56 68V84\" stroke=\"#00000022\"/><path d=\"M60 68V84\" stroke=\"#00000022\"/><path d=\"M64 68V84\" stroke=\"#00000022\"/><path d=\"M68 68V84\" stroke=\"#00000022\"/><path d=\"M72 68V84\" stroke=\"#00000022\"/><path d=\"M76 68V84\" stroke=\"#00000022\"/><path d=\"M80 68V84\" stroke=\"#00000022\"/><rect x=\"100\" y=\"40\" width=\"52\" height=\"20\" rx=\"1\" fill=\"#C2410C\"/><path d=\"M104 42V58\" stroke=\"#00000022\"/><path d=\"M108 42V58\" stroke=\"#00000022\"/><path d=\"M112 42V58\" stroke=\"#00000022\"/><path d=\"M116 42V58\" stroke=\"#00000022\"/><path d=\"M120 42V58\" stroke=\"#00000022\"/><path d=\"M124 42V58\" stroke=\"#00000022\"/><path d=\"M128 42V58\" stroke=\"#00000022\"/><path d=\"M132 42V58\" stroke=\"#00000022\"/><path d=\"M136 42V58\" stroke=\"#00000022\"/><path d=\"M140 42V58\" stroke=\"#00000022\"/><path d=\"M144 42V58\" stroke=\"#00000022\"/><path d=\"M148 42V58\" stroke=\"#00000022\"/><rect x=\"104\" y=\"96\" width=\"34\" height=\"22\" rx=\"3\" fill=\"#F59E0B\"/><rect x=\"108\" y=\"88\" width=\"14\" height=\"10\" rx=\"2\" fill=\"#475569\"/><circle cx=\"110\" cy=\"120\" r=\"4\" fill=\"#1F2937\"/><circle cx=\"132\" cy=\"120\" r=\"4\" fill=\"#1F2937\"/><circle cx=\"210\" cy=\"20\" r=\"9\" fill=\"#9CC9A4\"/><circle cx=\"208\" cy=\"18\" r=\"5.0\" fill=\"#B7DABD\"/><circle cx=\"250\" cy=\"22\" r=\"9\" fill=\"#9CC9A4\"/><circle cx=\"248\" cy=\"20\" r=\"5.0\" fill=\"#B7DABD\"/><circle cx=\"190\" cy=\"206\" r=\"9\" fill=\"#9CC9A4\"/><circle cx=\"188\" cy=\"204\" r=\"5.0\" fill=\"#B7DABD\"/><circle cx=\"240\" cy=\"214\" r=\"9\" fill=\"#9CC9A4\"/><circle cx=\"238\" cy=\"212\" r=\"5.0\" fill=\"#B7DABD\"/><circle cx=\"24\" cy=\"190\" r=\"9\" fill=\"#9CC9A4\"/><circle cx=\"22\" cy=\"188\" r=\"5.0\" fill=\"#B7DABD\"/><circle cx=\"26\" cy=\"236\" r=\"9\" fill=\"#9CC9A4\"/><circle cx=\"24\" cy=\"234\" r=\"5.0\" fill=\"#B7DABD\"/><circle cx=\"546\" cy=\"196\" r=\"9\" fill=\"#9CC9A4\"/><circle cx=\"544\" cy=\"194\" r=\"5.0\" fill=\"#B7DABD\"/><rect x=\"44\" y=\"258\" width=\"26\" height=\"20\" rx=\"2\" fill=\"#C9D1DE\" stroke=\"#94A3B8\"/><rect x=\"48\" y=\"262\" width=\"18\" height=\"6\" fill=\"#9CC3F0\"/><path d=\"M14 300V356\" stroke=\"#DC2626\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><path d=\"M14 300V356\" stroke=\"#fff\" stroke-width=\"3\" stroke-dasharray=\"6 6\" stroke-dashoffset=\"6\"/><g class=\"pl-cv\" data-z=\"1\"><polygon points=\"64,292 16,302 16,352\" fill=\"url(#od-g1)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"2\"><polygon points=\"294,362 300,212 544,212 544,366\" fill=\"url(#od-g2)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"3\"><polygon points=\"290,186 246,262 334,262\" fill=\"url(#od-g3)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"4\"><polygon points=\"546,22 300,12 300,36\" fill=\"url(#od-g4)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"5\"><polygon points=\"22,22 12,280 36,280\" fill=\"url(#od-g5)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"6\"><polygon points=\"538,168 548,60 404,96\" fill=\"url(#od-g6)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"7\"><polygon points=\"172,30 30,60 110,150\" fill=\"url(#od-g7)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><path d=\"M14 300V8H552V52M552 112V372H14V356\" fill=\"none\" stroke=\"#7A8699\" stroke-width=\"2\" stroke-dasharray=\"3 3\"/><circle cx=\"14\" cy=\"8\" r=\"3\" fill=\"#7A8699\"/><circle cx=\"552\" cy=\"8\" r=\"3\" fill=\"#7A8699\"/><circle cx=\"552\" cy=\"372\" r=\"3\" fill=\"#7A8699\"/><circle cx=\"14\" cy=\"372\" r=\"3\" fill=\"#7A8699\"/><circle cx=\"283\" cy=\"8\" r=\"3\" fill=\"#7A8699\"/><path d=\"M552 52V112\" stroke=\"#DC2626\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"25.0\" y=\"236\" width=\"64\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"57\" y=\"247\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Main gate</text><rect x=\"411.0\" y=\"344\" width=\"58\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"440\" y=\"355\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Car park</text><rect x=\"247.5\" y=\"268\" width=\"85\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"290\" y=\"279\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Main entrance</text><rect x=\"363.0\" y=\"26\" width=\"74\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"400\" y=\"37\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">North fence</text><rect x=\"20.0\" y=\"200\" width=\"112\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"76\" y=\"211\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">West fence · thermal</text><rect x=\"418.0\" y=\"158\" width=\"108\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"472\" y=\"169\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Service gate &amp; dock</text><rect x=\"49.0\" y=\"160\" width=\"90\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"94\" y=\"171\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Equipment yard</text><g class=\"pl-cm\" data-z=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 1: Main gate\"><circle class=\"pl-ring\" cx=\"80\" cy=\"306\" r=\"13\"/><circle cx=\"64\" cy=\"292\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"64\" cy=\"292\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"63\" cy=\"291\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"80\" cy=\"306\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"80\" y=\"309.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">1</text></g><g class=\"pl-cm\" data-z=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 2: Car park\"><circle class=\"pl-ring\" cx=\"312\" cy=\"350\" r=\"13\"/><circle cx=\"294\" cy=\"362\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"294\" cy=\"362\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"293\" cy=\"361\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"312\" cy=\"350\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"312\" y=\"353.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">2</text></g><g class=\"pl-cm\" data-z=\"3\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 3: Main entrance\"><circle class=\"pl-ring\" cx=\"306\" cy=\"196\" r=\"13\"/><circle cx=\"290\" cy=\"186\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"290\" cy=\"186\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"289\" cy=\"185\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"306\" cy=\"196\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"306\" y=\"199.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">3</text></g><g class=\"pl-cm\" data-z=\"4\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 4: North fence\"><circle class=\"pl-ring\" cx=\"530\" cy=\"36\" r=\"13\"/><circle cx=\"546\" cy=\"22\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"546\" cy=\"22\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"545\" cy=\"21\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"530\" cy=\"36\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"530\" y=\"39.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">4</text></g><g class=\"pl-cm\" data-z=\"5\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 5: West fence\"><circle class=\"pl-ring\" cx=\"38\" cy=\"36\" r=\"13\"/><circle cx=\"22\" cy=\"22\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"22\" cy=\"22\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"21\" cy=\"21\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"38\" cy=\"36\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"38\" y=\"39.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">5</text></g><g class=\"pl-cm\" data-z=\"6\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 6: Service gate and dock\"><circle class=\"pl-ring\" cx=\"522\" cy=\"178\" r=\"13\"/><circle cx=\"538\" cy=\"168\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"538\" cy=\"168\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"537\" cy=\"167\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"522\" cy=\"178\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"522\" y=\"181.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">6</text></g><g class=\"pl-cm\" data-z=\"7\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 7: Equipment yard\"><circle class=\"pl-ring\" cx=\"190\" cy=\"40\" r=\"13\"/><circle cx=\"172\" cy=\"30\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"172\" cy=\"30\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"171\" cy=\"29\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"190\" cy=\"40\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"190\" y=\"43.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">7</text></g></svg>"
      },
      "hint": "Select a camera on the plan or a zone below to see its coverage.",
      "zones": [
        {
          "title": "Main gate",
          "verb": "Read",
          "text": "number plates and drivers as vehicles arrive and leave."
        },
        {
          "title": "Car park",
          "verb": "Observe",
          "text": "vehicle movement and people walking to and from cars."
        },
        {
          "title": "Main entrance",
          "verb": "Identify",
          "text": "everyone entering the building with a clear view of the face."
        },
        {
          "title": "North fence",
          "verb": "Detect",
          "text": "anyone approaching or climbing the fence line."
        },
        {
          "title": "West fence",
          "verb": "Detect",
          "text": "movement on the unlit side with a thermal camera, day or night."
        },
        {
          "title": "Service gate & dock",
          "verb": "Identify",
          "text": "deliveries, drivers and goods at the side entrance."
        },
        {
          "title": "Equipment yard",
          "verb": "Observe",
          "text": "machinery, containers and stored materials."
        }
      ]
    },
    {
      "type": "formats",
      "id": "od-climate",
      "head": {
        "tag": "Built for Dubai",
        "heading": "Outdoor CCTV Systems Designed\n for Dubai Climate",
        "highlightLast": 3,
        "intro": {
          "text": "Outdoor camera systems in the UAE must operate through heat, dust and harsh weather. We deploy cameras engineered for stable monitoring across external spaces."
        }
      },
      "needLabel": "The challenge:",
      "doLabel": "What we do",
      "items": [
        {
          "icon": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>",
          "title": "Extreme Temperature Operation",
          "need": "Intense heat pushes standard cameras past their limits.",
          "do": {
            "text": "Cameras designed to perform in intense heat capture stable video even during peak summer."
          }
        },
        {
          "icon": "<path d=\"M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h8\"/>",
          "title": "IP66/IP67 Dust & Weather Sealing",
          "need": "Airborne sand, dust and rain get into housings and electronics.",
          "do": {
            "text": "Sealed IP66/IP67 housings block dust and rainwater for consistent surveillance on desert-exposed sites."
          }
        },
        {
          "icon": "<path d=\"M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z\"/>",
          "title": "Sunlight, Glare & Night Vision",
          "need": "Strong sun, deep shadows and dark corners hide faces and plates.",
          "do": {
            "text": "WDR balances glare and shadow automatically, and built-in infrared captures clear images of dark premises."
          }
        },
        {
          "icon": "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M12 8v5M12 16h.01\"/>",
          "title": "Vandal-Resistant Construction",
          "need": "Cameras in open or public areas are easy targets.",
          "do": {
            "text": "Reinforced outer housings discourage tampering and shield cameras from physical impact."
          }
        }
      ]
    },
    {
      "type": "positions",
      "id": "od-detect",
      "head": {
        "tag": "Detect or identify",
        "heading": "Detection Along the Fence,\n Identification at the Gate",
        "highlightLast": 4,
        "intro": {
          "text": "A long perimeter and a busy entrance need different cameras. We match each one to what you need to see."
        }
      },
      "cards": [
        {
          "label": "Fence lines & open ground",
          "title": [
            "Detect movement",
            "early"
          ],
          "kind": "tick",
          "items": [
            "Bullet cameras looking along the fence line",
            "Thermal cameras on unlit boundaries",
            "AI line-crossing & intrusion alerts",
            "Operators alerted during unusual activity"
          ]
        },
        {
          "label": "Gates, entrances & car parks",
          "title": [
            "Identify people",
            "& vehicles"
          ],
          "kind": "tick",
          "items": [
            "4K cameras for faces at close range",
            "LPR cameras angled for each gate lane",
            "WDR for glare at doorways and gates",
            "Clear footage for investigations & claims"
          ],
          "dark": true
        }
      ],
      "row": {
        "button": {
          "text": "Book a Free Site Audit",
          "href": "#od-quote",
          "hideUrl": true
        },
        "text": {
          "text": "We walk the perimeter and mark every camera on your site plan."
        }
      }
    },
    {
      "type": "needs",
      "offset": true,
      "id": "od-infra",
      "head": {
        "tag": "Poles, power & network",
        "heading": "Cameras Where There Is\n No Wall, Power or Cable",
        "highlightLast": 5,
        "intro": {
          "text": "We plan mounting, power and connections for every camera during the site survey, so coverage holds across the whole site."
        }
      },
      "needLabel": "The challenge",
      "doLabel": "What we do",
      "rows": [
        {
          "icon": "<path d=\"M12 22V6M8 22h8\"/><rect x=\"9\" y=\"2\" width=\"9\" height=\"5\" rx=\"1.5\"/><path d=\"M18 4.5h2\"/>",
          "title": "Poles & Mounting",
          "text": {
            "text": "Long fences and open car parks often have no wall to mount on."
          },
          "solution": {
            "text": "We plan pole and wall positions for each view, keeping cameras high enough to resist tampering."
          }
        },
        {
          "icon": "<rect x=\"3\" y=\"9\" width=\"12\" height=\"11\" rx=\"1\"/><path d=\"M3 13h12M3 17h12M7 9v11M11 9v11\"/><circle cx=\"19\" cy=\"5\" r=\"2.5\"/>",
          "title": "Power Where There Is None",
          "text": {
            "text": "Remote corners and boundary walls are far from a power point."
          },
          "solution": {
            "text": "We bring power with the camera cabling where possible, and offer solar-powered cameras where a supply is hard to reach."
          }
        },
        {
          "icon": "<path d=\"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01\"/>",
          "title": "Network over Distance",
          "text": {
            "text": "Gates and fence lines can sit hundreds of meters from the recorder."
          },
          "solution": {
            "text": "We plan CCTV cabling for long runs, and wireless links where cabling is impossible (SIRA sites need prior approval).",
            "links": [
              {
                "text": "CCTV cabling",
                "href": "/cctv-cabling"
              }
            ]
          }
        }
      ]
    },
    {
      "type": "sira",
      "id": "od-sira",
      "head": {
        "tag": "SIRA & maintenance",
        "heading": "SIRA Compliance\n & Ongoing Maintenance",
        "highlightLast": 3,
        "intro": {
          "text": "Regulated sites must cover specific outdoor zones. Every outdoor camera needs regular care to stay clear."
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
            "Do your outdoor areas need",
            "SIRA coverage?"
          ],
          "chips": [
            "Entry gates",
            "Perimeter boundaries",
            "Parking areas",
            "Loading zones"
          ],
          "text": {
            "text": "Regulated facilities must cover these zones. Wired cameras are recommended, and wireless cameras need SIRA’s prior approval."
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
            "Keep outdoor cameras",
            "clear & recording"
          ],
          "text": {
            "text": "Beyond installation, GS IT provides scheduled onsite maintenance and 24/7 remote support, so sun, sand and dust never leave a camera blind for long."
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
      "type": "cameras",
      "id": "od-cameras",
      "head": {
        "tag": "Camera types",
        "heading": "Outdoor Security Cameras\n We Install",
        "highlightLast": 2,
        "intro": {
          "text": "Each outdoor security camera is chosen for its zone and exposure. See all CCTV camera types.",
          "links": [
            {
              "text": "all CCTV camera types",
              "href": "/cctv-solutions"
            }
          ]
        }
      },
      "bestLabel": "Best for:",
      "items": [
        {
          "image": "/assets/images/cctv-env/cctv-main-cam1.png",
          "alt": "Bullet CCTV camera",
          "title": "Bullet Cameras",
          "text": "A long, fixed view down a fence line, wall or driveway.",
          "best": "Fence lines & driveways"
        },
        {
          "image": "/assets/images/cctv-env/cctv-main-cam3.png",
          "alt": "PTZ CCTV camera",
          "title": "PTZ Cameras",
          "text": "Pan, tilt and zoom to follow people and vehicles across a large open area.",
          "best": "Car parks & yards"
        },
        {
          "image": "/assets/images/cctv-env/cctv-main-cam4.png",
          "alt": "ANPR camera",
          "title": "LPR / ANPR Cameras",
          "text": "Read and log number plates on a gate lane.",
          "best": "Gates & barriers"
        },
        {
          "image": "/assets/images/cctv-env/cctv-main-cam5.png",
          "alt": "Thermal CCTV camera",
          "title": "Thermal Cameras",
          "text": "Detect people by heat along dark boundaries, paired with standard cameras.",
          "best": "Unlit perimeters"
        },
        {
          "image": "/assets/images/cctv-env/cctv-main-cam2.png",
          "alt": "Dome CCTV camera",
          "title": "Vandal-Resistant Domes",
          "text": "Tamper-resistant housings for entrances and public-facing areas.",
          "best": "Entrances & walkways"
        },
        {
          "image": "/assets/images/cctv-env/cctv-main-cam6.png",
          "alt": "Fisheye 360-degree CCTV camera",
          "title": "Fisheye Cameras",
          "text": "One 360° view over an open forecourt or courtyard.",
          "best": "Forecourts & courtyards"
        }
      ]
    },
    {
      "type": "process",
      "id": "od-process",
      "head": {
        "tag": "How it works",
        "heading": "How We Plan & Deliver\n Outdoor CCTV",
        "highlightLast": 2,
        "intro": {
          "text": "Outdoor surveillance performs best when every stage is planned around visibility, environmental exposure and long-term reliability."
        }
      },
      "columns": 5,
      "steps": [
        {
          "title": "Site survey & risk assessment",
          "text": {
            "text": "We assess coverage zones, perimeter risks, site conditions and SIRA needs."
          }
        },
        {
          "title": "System design & camera specification",
          "text": {
            "text": "Camera placement and storage planning are structured around site exposure, with an itemized quote."
          }
        },
        {
          "title": "Installation & integration",
          "text": {
            "text": "Outdoor CCTV systems are installed and linked with your existing security platforms."
          }
        },
        {
          "title": "Commissioning, training & support",
          "text": {
            "text": "Every system is tested thoroughly, and we provide user training and ongoing support."
          }
        }
      ],
      "image": {
        "src": "/assets/images/cctv-outdoor/outdoor-cctv-remote-monitoring.webp",
        "alt": "Security operator watching camera feeds of car parks and gates",
        "caption": "Every camera is tested before handover."
      },
      "panel": {
        "title": "Book a free outdoor site audit",
        "text": "Our technicians are SIRA approved, with experience across multiple industries throughout the UAE.",
        "buttons": [
          {
            "text": "Book a Site Audit",
            "href": "#od-quote",
            "hideUrl": true
          },
          {
            "text": "Call {phone}",
            "href": "{phone_href}"
          }
        ],
        "checklist": [
          "Perimeter, gates & parking walked on site",
          "Sun direction & exposure checked",
          "SIRA requirements confirmed",
          "Itemized camera, pole & cable plan"
        ]
      }
    },
    {
      "type": "why",
      "id": "od-why",
      "head": {
        "tag": "Why GS IT",
        "heading": "From Site Assessment to 24/7 Monitoring,\n All Under One Team",
        "highlightLast": 4,
        "intro": {
          "text": "A poorly planned outdoor camera setup leaves critical areas unseen. We design every installation around your site and Dubai’s regulations."
        }
      },
      "items": [
        {
          "icon": {
            "src": "/assets/images/cctv-outdoor/why-sira-certified-implementation.png",
            "width": 88,
            "height": 68
          },
          "title": "SIRA-approved implementation",
          "text": {
            "text": "Where required, outdoor camera installation follows SIRA compliance guidelines to meet Dubai security regulations."
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-outdoor/why-flexible-camera-options.png",
            "width": 107,
            "height": 68
          },
          "title": "Flexible camera options",
          "text": {
            "text": "Wired, wireless and solar-powered cameras support surveillance across every type of outdoor area."
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-outdoor/why-existing-security-integration.png",
            "width": 93,
            "height": 68
          },
          "title": "Existing security integration",
          "text": {
            "text": "Outdoor cameras integrate with your access control infrastructure for unified security management.",
            "links": [
              {
                "text": "access control",
                "href": "/access-control-systems"
              }
            ]
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-outdoor/why-complete-technical-support.png",
            "width": 92,
            "height": 68
          },
          "title": "Complete technical support",
          "text": {
            "text": "System training, maintenance support and 24/7 remote assistance keep outdoor video surveillance stable."
          }
        }
      ]
    },
    {
      "type": "related",
      "id": "od-related",
      "head": {
        "tag": "Related services",
        "heading": "Related\n Services",
        "highlightLast": 1,
        "intro": {
          "text": "Other GS IT services that outdoor projects often need."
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
          "image": "/assets/images/cctv-env/cctv-install-new-page-ss12.jpg",
          "alt": "PTZ CCTV camera mounted in a warehouse",
          "title": "Warehouse CCTV",
          "text": "Gates, yards, loading bays and racking aisles.",
          "href": "/warehouse-cctv-surveillance-system"
        },
        {
          "image": "/assets/images/cctv-outdoor/ss14.jpg",
          "alt": "Workers on an active construction site",
          "title": "Temporary site CCTV",
          "text": "Construction sites and events that change over time.",
          "href": "/temporary-site-surveillance-cctv"
        },
        {
          "image": "/assets/images/cctv-env/warehouse-sv2-imgs-ss14.jpg",
          "alt": "Network cabinet with blue patch cables",
          "title": "CCTV cabling",
          "text": "Long cable runs to gates, poles and fence lines.",
          "href": "/cctv-cabling"
        }
      ]
    }
  ],
  "faq": {
    "tag": "FAQs",
    "heading": "Outdoor CCTV\n Questions",
    "highlightLast": 1,
    "subhead": "",
    "contact": true,
    "faqData": [
      {
        "question": "How much does outdoor CCTV installation cost in Dubai?",
        "answer": "Cost depends on the length of the perimeter, the number and type of cameras, whether poles are needed, cable distances, power at each location and how long footage must be stored. After a free site audit, GS IT provides an itemized quotation showing every camera, pole and cable run."
      },
      {
        "question": "Can outdoor CCTV cameras operate reliably in UAE weather conditions?",
        "answer": "Yes, when the right cameras are used. We install IP66/IP67-rated cameras with sealed, weatherproof housings and extended temperature ranges, so they keep recording through strong sunlight, dust and seasonal rain. WDR handles glare, and regular maintenance keeps lenses clear."
      },
      {
        "question": "What makes a good outdoor security camera system for large facilities?",
        "answer": "Start with what each area needs: detection along fences, identification at entrances and plate reading at gates. A good system combines clear day and night video, coverage of every open area, secure remote access, flexible storage and integration with your existing security platforms."
      },
      {
        "question": "Can outdoor cameras see at night?",
        "answer": "Yes. Cameras with built-in infrared capture clear images in dark areas within their IR range. For long, unlit boundaries, thermal cameras detect people by heat, but they cannot identify faces or plates, so they are paired with standard cameras at gates and entrances."
      },
      {
        "question": "Are wireless outdoor CCTV camera systems suitable for commercial facilities?",
        "answer": "Yes, when designed properly. Wireless cameras suit parking areas, yards and remote corners where cabling is difficult, with central viewing over a stable internet connection. For SIRA-regulated facilities, wired systems are recommended, and wireless cameras need SIRA’s prior approval."
      },
      {
        "question": "Can you install cameras where there is no power supply?",
        "answer": "Yes. Where power cannot be brought with the camera cabling, we offer solar-powered camera options for boundaries, remote corners and other outdoor areas where a power connection is hard to set up."
      },
      {
        "question": "Do outdoor areas require CCTV monitoring under SIRA guidelines in Dubai?",
        "answer": "In many regulated facilities, yes. SIRA requires coverage of specific outdoor zones such as entry gates, perimeter boundaries, parking areas and loading zones. GS IT’s SIRA-approved engineers confirm whether your site is regulated and install outdoor CCTV that meets inspection requirements."
      },
      {
        "question": "How long is footage usually stored in an outdoor surveillance system?",
        "answer": "We size on-premises and cloud storage to your retention needs, based on the number of cameras, resolution and recording settings. SIRA-regulated sites must keep recordings for at least 31 days. Authorized users can search and export footage when an incident needs review."
      },
      {
        "question": "How does an outdoor video surveillance system help improve site monitoring?",
        "answer": "It gives security teams continuous visibility of entrances, loading zones, parking and open yards, so unusual movement is spotted earlier and incidents are handled faster. It also reduces reliance on manual patrols, and recorded footage helps verify complaints, accidents and liability claims."
      },
      {
        "question": "Can outdoor cameras alert us when someone crosses the fence?",
        "answer": "Yes. AI video analytics watch selected zones and alert operators to line crossing, intrusion and unusual activity, so security teams can respond before an incident escalates. Alerts are tuned on site to limit false alarms from vehicles, animals or moving trees.",
        "links": [{ "text": "AI video analytics", "href": "/ai-video-analytics-anpr" }]
      },
      {
        "question": "Can we view outdoor cameras remotely?",
        "answer": "Yes. We set up live and recorded viewing on phones and computers, with a central dashboard for multiple cameras or sites. Strong access controls mean only authorized people can view or export footage remotely."
      }
    ]
  },
  "consult": {
    "id": "od-quote",
    "tag": "Free site audit",
    "heading": "Need Proactive\n Outdoor Security?",
    "highlightLast": 2,
    "text": "Speak with GS IT’s outdoor surveillance specialists for a free site assessment. We evaluate your perimeter, identify coverage requirements and recommend the right outdoor CCTV system.",
    "image": "/assets/images/cctv-outdoor/outdoor-cctv-installation-dubai-hero.webp",
    "steps": [
      {
        "title": "Tell us about your site",
        "text": "A site plan or photos of the gates, fences and parking."
      },
      {
        "title": "Free site audit",
        "text": "We walk the perimeter and identify coverage gaps."
      },
      {
        "title": "Camera plan & quote",
        "text": "Every camera, pole and cable run, with an itemized price."
      }
    ],
    "form": {
      "title": "Book a Free Outdoor Site Audit",
      "sub": "Useful to include: perimeter length, number of gates, parking size, whether SIRA applies, and any cameras already installed.",
      "companyPlaceholder": "Company name",
      "serviceLabel": "What do you need?",
      "services": [
        {
          "value": "New outdoor CCTV system",
          "label": "New outdoor CCTV system"
        },
        {
          "value": "Perimeter & gate cameras",
          "label": "Perimeter & gate cameras"
        },
        {
          "value": "Outdoor CCTV upgrade or integration",
          "label": "Upgrade or integration"
        },
        {
          "value": "SIRA-compliant outdoor CCTV",
          "label": "SIRA-compliant outdoor CCTV"
        },
        {
          "value": "Outdoor CCTV maintenance or AMC",
          "label": "Maintenance or AMC"
        },
        {
          "value": "Other",
          "label": "Other"
        }
      ],
      "messageLabel": "Tell us about your site",
      "messagePlaceholder": "Office compound in DIP, 400 m fence, 2 gates, parking for 60 cars…",
      "submitText": "Book a Free Site Audit",
      "doneText": "Thanks. We have received your request and will be in touch shortly."
    }
  }
};
