import type { EnvPageData } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/temporary-site-surveillance-cctv`;
const TITLE = "Temporary CCTV in Dubai | Construction & Events | GS IT";
const DESCRIPTION =
  "Temporary CCTV installation in Dubai for construction sites, events and exhibitions, with solar or battery-powered cameras and remote monitoring.";
const SERVICE_NAME = "Temporary Site CCTV Solutions in Dubai";
const SERVICE_TYPE = "Temporary CCTV deployment";
const SERVICE_DESCRIPTION =
  "Site survey, temporary CCTV design, fast deployment and relocation, solar and battery-powered cameras, wireless and cellular connectivity, remote viewing, tamper alerts and SIRA-compliant event CCTV for construction sites, events, exhibitions and remote worksites in Dubai.";
const AUDIENCE = "Contractors, event organizers and exhibitors in Dubai";
const OFFERS = [
  "Site Survey & Temporary CCTV Design",
  "Fast Deployment & Relocation",
  "Solar & Battery-Powered Cameras",
  "Wireless & Hybrid Connectivity",
  "Remote Viewing, Alerts & Cloud Storage",
  "SIRA-Compliant Event & Exhibition CCTV",
];
const BANNER_ALT = "Construction site with a tower crane and apartment blocks under construction";

// Generated from the CCTV handoff page temporary-site-surveillance-cctv.html
export const data: EnvPageData = {
  "slug": "/temporary-site-surveillance-cctv",
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "Temporary CCTV for Construction Sites & Events in Dubai | GS IT",
    "ogDescription": "Solar and battery-powered CCTV with wireless links and remote viewing, deployed, moved and removed as your construction site or event changes.",
    // Share image: app/(user)/temporary-site-surveillance-cctv/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-temporary-site/temporary-site-cctv-dubai-hero.jpg",
    "imageWidth": 920,
    "imageHeight": 765,
    "imageAlt": BANNER_ALT,
    "crumb": "Temporary Site CCTV"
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
      serviceType: SERVICE_TYPE,
      description: SERVICE_DESCRIPTION,
      url: URL,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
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
        { "@type": "Service", name: "Outdoor and perimeter CCTV", url: `${CANONICAL_SITE}/outdoor-cctv-camera-setup-dubai` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Temporary Site CCTV services",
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
        "name": "Outdoor and perimeter CCTV",
        "url": "/outdoor-cctv-camera-setup-dubai"
      }
    ],
    "offers": OFFERS
  },
  "banner": { 
    "tag": "CCTV Solutions · Construction & Events",
    "heading": "Temporary Site CCTV\n Solutions in Dubai",
    "highlightLast": 3,
    "description": "Short-term projects face theft, safety risks and blind spots from day one. GS IT deploys temporary CCTV for construction sites, events, exhibitions and remote worksites, with flexible power and remote viewing. ",
    "descriptionLinks": [
      {
        "text": "CCTV solutions in Dubai",
        "href": "/cctv-solutions"
      }
    ],
     
    "backgroundImage": "/assets/images/cctv-temporary-site/temporary-site-cctv-dubai-hero.webp",
    "mobbanner": "/assets/images/cctv-temporary-site/temporary-site-cctv-dubai-mob-banner.jpeg",
    "backgroundImageAlt": BANNER_ALT,
    "buttons": [
      {
        "text": "Get a Free Consultation",
        "icon": "ArrowRight",
        "bgButton": "bg-primary",
        "dark": true,
        "href": "#ts-quote",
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
        "desc": "Surveillance projects in the UAE"
      },
      {
        "value": "SIRA approved",
        "desc": "Compliant event & exhibition setups"
      },
      {
        "value": "Solar & battery",
        "desc": "Coverage with no grid power"
      },
      {
        "value": "24/7 support",
        "desc": "Remote help while your site is live"
      }
    ]
  },
  "clients": true,
  "headVariant": "default",
  "sections": [
    {
      "type": "caps",
      "id": "ts-services",
      "head": {
        "tag": "Our services",
        "heading": "Temporary CCTV Systems for\n Rapid Deployment",
        "highlightLast": 2,
        "intro": {
          "text": "We plan, deploy, move and remove temporary CCTV, with support from planning to the last day on site."
        }
      },
      "items": [
        {
          "icon": "<path d=\"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z\"/><path d=\"M9 4v14M15 6v14\"/>",
          "title": "Site Survey & Temporary CCTV Design",
          "text": {
            "text": "We map the site, its phases and its weak points, then plan coverage that can move as the project changes."
          },
          "outcome": {
            "text": "You get: a camera plan built for a changing site."
          }
        },
        {
          "icon": "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>",
          "title": "Fast Deployment & Relocation",
          "text": {
            "text": "Pre-configured cameras and recorders go up quickly, and we move or add cameras as zones open and close."
          },
          "outcome": {
            "text": "You get: monitoring that starts with site operations."
          }
        },
        {
          "icon": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>",
          "title": "Solar & Battery-Powered Cameras",
          "text": {
            "text": "Solar, battery or generator power keeps cameras recording where there is no grid supply."
          },
          "outcome": {
            "text": "You get: coverage at the far edges of the site."
          }
        },
        {
          "icon": "<path d=\"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01\"/>",
          "title": "Wireless & Hybrid Connectivity",
          "text": {
            "text": "Wireless and cellular links where there is no cabling, combined with wired connections where it makes sense."
          },
          "outcome": {
            "text": "You get: live video without trenching cables."
          }
        },
        {
          "icon": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/><path d=\"M15 7a3 3 0 0 0-6 0\"/>",
          "title": "Remote Viewing, Alerts & Cloud Storage",
          "text": {
            "text": "Live video on phone or desktop, instant alerts when a camera is tampered with, and recordings saved to the cloud or a local recorder."
          },
          "outcome": {
            "text": "You get: eyes on site without a full-time guard."
          }
        },
        {
          "icon": "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
          "title": "SIRA-Compliant Event & Exhibition CCTV",
          "text": {
            "text": "Compliant CCTV for exhibitions of jewelry, precious metals and other high-value goods, running for the whole event period."
          },
          "outcome": {
            "text": "You get: SIRA-compliant coverage from setup to teardown.",
            "links": [
              {
                "text": "SIRA-compliant",
                "href": "/sira-approved-cctv-company-dubai"
              }
            ]
          }
        }
      ]
    },
    {
      "type": "coverage",
      "id": "ts-coverage",
      "head": {
        "tag": "Coverage zones",
        "heading": "Where Cameras Go on a\n Construction Site",
        "highlightLast": 2,
        "intro": {
          "text": "A typical site plan, from the gate to the far corner with no power."
        }
      },
      "plan": {
        "title": "Sample Construction Site Camera Plan",
        "badge": "Illustrative example",
        "svg": "<svg viewBox=\"0 0 560 380\" width=\"100%\" role=\"img\" aria-labelledby=\"ts-plan-t\"><title id=\"ts-plan-t\">Illustrative construction site: camera 1 reads plates at the site gate, camera 2 covers the site office and cabins, camera 3 the containers and materials, camera 4 the plant and equipment yard, camera 5 is a PTZ camera on the crane covering the building, camera 6 watches the hoarding line, and camera 7 is a solar-powered camera tower in the far corner.</title><defs><pattern id=\"ts-slab\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\"><rect width=\"20\" height=\"20\" fill=\"#E2E4E7\"/><rect x=\"8\" y=\"8\" width=\"5\" height=\"5\" fill=\"#9AA3AF\"/></pattern><radialGradient id=\"ts-g1\" gradientUnits=\"userSpaceOnUse\" cx=\"300\" cy=\"318\" r=\"100\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"ts-g2\" gradientUnits=\"userSpaceOnUse\" cx=\"190\" cy=\"252\" r=\"140\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"ts-g3\" gradientUnits=\"userSpaceOnUse\" cx=\"178\" cy=\"168\" r=\"150\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"ts-g4\" gradientUnits=\"userSpaceOnUse\" cx=\"408\" cy=\"344\" r=\"150\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"ts-g5\" gradientUnits=\"userSpaceOnUse\" cx=\"312\" cy=\"150\" r=\"130\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"ts-g6\" gradientUnits=\"userSpaceOnUse\" cx=\"200\" cy=\"30\" r=\"210\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"ts-g7\" gradientUnits=\"userSpaceOnUse\" cx=\"486\" cy=\"128\" r=\"110\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient></defs><rect width=\"560\" height=\"380\" fill=\"#E3EEDF\"/><rect x=\"20\" y=\"20\" width=\"520\" height=\"340\" fill=\"#EFE6D2\"/><path d=\"M204 360V300H300V230\" fill=\"none\" stroke=\"#D6CCB5\" stroke-width=\"40\" stroke-linejoin=\"round\"/><rect x=\"44\" y=\"56\" width=\"58\" height=\"22\" fill=\"#E07B39\"/><path d=\"M52 56v22M60 56v22M68 56v22M76 56v22M84 56v22M92 56v22\" stroke=\"#fff\" stroke-opacity=\".35\"/><rect x=\"44\" y=\"84\" width=\"58\" height=\"22\" fill=\"#2E5A9E\"/><path d=\"M52 84v22M60 84v22M68 84v22M76 84v22M84 84v22M92 84v22\" stroke=\"#fff\" stroke-opacity=\".35\"/><rect x=\"44\" y=\"112\" width=\"58\" height=\"22\" fill=\"#4B8B5B\"/><path d=\"M52 112v22M60 112v22M68 112v22M76 112v22M84 112v22M92 112v22\" stroke=\"#fff\" stroke-opacity=\".35\"/><rect x=\"110\" y=\"56\" width=\"58\" height=\"22\" fill=\"#94A3B8\"/><path d=\"M118 56v22M126 56v22M134 56v22M142 56v22M150 56v22M158 56v22\" stroke=\"#fff\" stroke-opacity=\".35\"/><path d=\"M112 94h56\" stroke=\"#8B5E3C\" stroke-width=\"4\"/><path d=\"M112 102h56\" stroke=\"#8B5E3C\" stroke-width=\"4\"/><path d=\"M112 110h56\" stroke=\"#8B5E3C\" stroke-width=\"4\"/><path d=\"M112 118h56\" stroke=\"#8B5E3C\" stroke-width=\"4\"/><rect x=\"210\" y=\"78\" width=\"180\" height=\"140\" fill=\"url(#ts-slab)\" stroke=\"#64748B\" stroke-width=\"2\"/><path d=\"M300 150L470 70\" stroke=\"#F2B705\" stroke-width=\"5\"/><path d=\"M300 150L250 175\" stroke=\"#F2B705\" stroke-width=\"5\"/><rect x=\"292\" y=\"142\" width=\"16\" height=\"16\" fill=\"#E0A800\" stroke=\"#B98B00\"/><rect x=\"40\" y=\"272\" width=\"64\" height=\"30\" fill=\"#CBD5E1\" stroke=\"#64748B\"/><rect x=\"40\" y=\"306\" width=\"64\" height=\"30\" fill=\"#CBD5E1\" stroke=\"#64748B\"/><rect x=\"110\" y=\"272\" width=\"64\" height=\"30\" fill=\"#CBD5E1\" stroke=\"#64748B\"/><rect x=\"66\" y=\"272\" width=\"12\" height=\"4\" fill=\"#475569\"/><rect x=\"136\" y=\"272\" width=\"12\" height=\"4\" fill=\"#475569\"/><rect x=\"424\" y=\"250\" width=\"44\" height=\"20\" rx=\"2\" fill=\"#F2B705\" stroke=\"#B98B00\"/><rect x=\"468\" y=\"253\" width=\"14\" height=\"17\" rx=\"2\" fill=\"#E0A800\" stroke=\"#B98B00\"/><rect x=\"472\" y=\"256\" width=\"7\" height=\"6\" fill=\"#CFE0F5\"/><rect x=\"424\" y=\"290\" width=\"44\" height=\"20\" rx=\"2\" fill=\"#F2B705\" stroke=\"#B98B00\"/><rect x=\"468\" y=\"293\" width=\"14\" height=\"17\" rx=\"2\" fill=\"#E0A800\" stroke=\"#B98B00\"/><rect x=\"472\" y=\"296\" width=\"7\" height=\"6\" fill=\"#CFE0F5\"/><rect x=\"494\" y=\"254\" width=\"34\" height=\"26\" rx=\"3\" fill=\"#F2B705\" stroke=\"#B98B00\"/><path d=\"M511 254l14-18\" stroke=\"#B98B00\" stroke-width=\"4\"/><rect x=\"476\" y=\"112\" width=\"26\" height=\"14\" fill=\"#1E3A8A\" stroke=\"#93C5FD\" transform=\"rotate(-20 489 119)\"/><g class=\"pl-cv\" data-z=\"1\"><polygon points=\"300,318 204,356 282,356\" fill=\"url(#ts-g1)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"2\"><polygon points=\"190,252 60,246 60,268 182,268\" fill=\"url(#ts-g2)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"3\"><polygon points=\"178,168 40,44 176,44\" fill=\"url(#ts-g3)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"4\"><polygon points=\"408,344 420,236 536,236 536,344\" fill=\"url(#ts-g4)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"5\"><polygon points=\"312,150 210,78 390,78 390,220\" fill=\"url(#ts-g5)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"6\"><polygon points=\"200,30 408,24 408,46\" fill=\"url(#ts-g6)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"7\"><polygon points=\"486,128 536,28 536,200\" fill=\"url(#ts-g7)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><path d=\"M204 360H20V20H540V360H282\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"5\"/><path d=\"M204 360H282\" stroke=\"#DC2626\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><path d=\"M204 360H282\" stroke=\"#fff\" stroke-width=\"3\" stroke-dasharray=\"6 6\" stroke-dashoffset=\"6\"/><rect x=\"40.0\" y=\"140\" width=\"136\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"108\" y=\"151\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Containers &amp; materials</text><rect x=\"222.0\" y=\"196\" width=\"156\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"300\" y=\"207\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Building under construction</text><rect x=\"73.0\" y=\"342\" width=\"70\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"108\" y=\"353\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Site office</text><rect x=\"445.0\" y=\"322\" width=\"66\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"478\" y=\"333\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Plant yard</text><rect x=\"213.0\" y=\"340\" width=\"60\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"243\" y=\"351\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Site gate</text><rect x=\"288.0\" y=\"52\" width=\"84\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"330\" y=\"63\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Hoarding line</text><rect x=\"456.0\" y=\"160\" width=\"72\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"492\" y=\"171\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Solar tower</text><g class=\"pl-cm\" data-z=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 1: Site gate\"><circle class=\"pl-ring\" cx=\"316\" cy=\"330\" r=\"13\"/><circle cx=\"300\" cy=\"318\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"300\" cy=\"318\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"299\" cy=\"317\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"316\" cy=\"330\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"316\" y=\"333.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">1</text></g><g class=\"pl-cm\" data-z=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 2: Site office and cabins\"><circle class=\"pl-ring\" cx=\"204\" cy=\"240\" r=\"13\"/><circle cx=\"190\" cy=\"252\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"190\" cy=\"252\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"189\" cy=\"251\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"204\" cy=\"240\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"204\" y=\"243.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">2</text></g><g class=\"pl-cm\" data-z=\"3\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 3: Containers and materials\"><circle class=\"pl-ring\" cx=\"192\" cy=\"180\" r=\"13\"/><circle cx=\"178\" cy=\"168\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"178\" cy=\"168\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"177\" cy=\"167\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"192\" cy=\"180\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"192\" y=\"183.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">3</text></g><g class=\"pl-cm\" data-z=\"4\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 4: Plant and equipment yard\"><circle class=\"pl-ring\" cx=\"392\" cy=\"332\" r=\"13\"/><circle cx=\"408\" cy=\"344\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"408\" cy=\"344\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"407\" cy=\"343\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"392\" cy=\"332\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"392\" y=\"335.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">4</text></g><g class=\"pl-cm\" data-z=\"5\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 5: Building under construction\"><circle class=\"pl-ring\" cx=\"326\" cy=\"162\" r=\"13\"/><circle cx=\"312\" cy=\"150\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"312\" cy=\"150\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"311\" cy=\"149\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"326\" cy=\"162\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"326\" y=\"165.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">5</text></g><g class=\"pl-cm\" data-z=\"6\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 6: Hoarding line\"><circle class=\"pl-ring\" cx=\"214\" cy=\"42\" r=\"13\"/><circle cx=\"200\" cy=\"30\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"200\" cy=\"30\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"199\" cy=\"29\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"214\" cy=\"42\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"214\" y=\"45.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">6</text></g><g class=\"pl-cm\" data-z=\"7\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 7: Solar camera tower\"><circle class=\"pl-ring\" cx=\"470\" cy=\"140\" r=\"13\"/><circle cx=\"486\" cy=\"128\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"486\" cy=\"128\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"485\" cy=\"127\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"470\" cy=\"140\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"470\" y=\"143.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">7</text></g></svg>"
      },
      "hint": "Select a camera on the plan or a zone below to see its coverage.",
      "zones": [
        {
          "title": "Site gate",
          "verb": "Read",
          "text": "plates of every vehicle entering or leaving with ANPR."
        },
        {
          "title": "Site office & cabins",
          "verb": "Identify",
          "text": "everyone entering the site office and welfare cabins."
        },
        {
          "title": "Containers & materials",
          "verb": "Identify",
          "text": "anyone opening containers or moving stored materials."
        },
        {
          "title": "Plant & equipment yard",
          "verb": "Observe",
          "text": "machinery parked overnight with IR bullet cameras."
        },
        {
          "title": "Building under construction",
          "verb": "Observe",
          "text": "work and progress from a PTZ camera mounted high on the crane or a mast."
        },
        {
          "title": "Hoarding line",
          "verb": "Detect",
          "text": "anyone climbing or cutting through the hoarding with thermal or IR cameras."
        },
        {
          "title": "Solar camera tower",
          "verb": "Detect",
          "text": "movement in far corners with no power, using a solar-powered camera."
        }
      ]
    },
    {
      "type": "formats",
      "id": "ts-uses",
      "head": {
        "tag": "Temporary sites",
        "heading": "On-Demand Security\n for Temporary Sites",
        "highlightLast": 3,
        "intro": {
          "text": "Temporary projects vary in size and setting, but every one needs consistent monitoring."
        }
      },
      "needLabel": "The challenge:",
      "doLabel": "What we do",
      "items": [
        {
          "icon": "<path d=\"M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6\"/><path d=\"M12 5V2M10 3h4\"/>",
          "title": "Construction Projects",
          "need": "Theft of tools and materials after hours, and a site that changes every few weeks.",
          "do": {
            "text": "Gate, containers, plant yard and hoarding covered, with cameras moved as each phase starts."
          }
        },
        {
          "icon": "<path d=\"M4 20l8-16 8 16z\"/><path d=\"M8 20l4-8 4 8\"/>",
          "title": "Outdoor Events & Venues",
          "need": "Large crowds, open areas and only a few days to set up.",
          "do": {
            "text": "Wireless cameras for crowd movement, entrances and back-of-house areas, live for the event."
          }
        },
        {
          "icon": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 7V4h8v3M3 12h18\"/>",
          "title": "Trade Shows & Exhibitions",
          "need": "Display equipment and vendor assets at risk during setup, opening hours and teardown.",
          "do": {
            "text": "Coverage of halls, stands and loading areas, SIRA-compliant where high-value goods are shown."
          }
        },
        {
          "icon": "<rect x=\"2\" y=\"8\" width=\"20\" height=\"11\" rx=\"1\"/><path d=\"M6 8v11M10 8v11M14 8v11M18 8v11M2 8l10-5 10 5\"/>",
          "title": "Temporary Storage & Remote Worksites",
          "need": "Equipment left unattended for long periods, far from the nearest office.",
          "do": {
            "text": "Solar or battery cameras with remote viewing, so the team can check in without traveling."
          }
        }
      ]
    },
    {
      "type": "positions",
      "id": "ts-type",
      "head": {
        "tag": "Your project",
        "heading": "Construction Site\n or Event?",
        "highlightLast": 2,
        "intro": {
          "text": "The project type decides how long cameras stay, how often they move and whether SIRA applies."
        }
      },
      "cards": [
        {
          "label": "Construction",
          "title": [
            "Months-long,",
            "always changing"
          ],
          "kind": "tick",
          "items": [
            "Runs for months, through several phases",
            "Cameras move as new zones open and old ones close",
            "Main risk is after-hours theft and intrusion",
            "Footage doubles as a record of site progress"
          ]
        },
        {
          "label": "Events & exhibitions",
          "title": [
            "Short, busy",
            "& high-value"
          ],
          "kind": "tick",
          "items": [
            "Runs for days or weeks, with setup and teardown",
            "Fast wireless deployment, removed after the event",
            "Main risk is crowds, entrances and back-of-house",
            "High-value exhibitions need SIRA-compliant CCTV"
          ],
          "dark": true
        }
      ],
      "row": {
        "button": {
          "text": "Get a Free Consultation",
          "href": "#ts-quote",
          "hideUrl": true
        },
        "text": {
          "text": "Tell us the dates and the site, and we’ll plan the right setup."
        }
      }
    },
    {
      "type": "checklist",
      "id": "ts-benefits",
      "head": {
        "tag": "Benefits",
        "heading": "Benefits of\n Temporary Site CCTV",
        "highlightLast": 3,
        "intro": {
          "text": "Temporary cameras protect a short-term site from the first day to the last."
        }
      },
      "items": [
        {
          "title": "Theft deterrence",
          "text": "Cameras and instant tamper alerts help reduce theft of tools, materials and equipment."
        },
        {
          "title": "Continuous oversight",
          "text": "Watch the site day and night without a full-time guard on every shift."
        },
        {
          "title": "Clear evidence",
          "text": "Recorded video gives objective footage when an incident or dispute needs resolving."
        },
        {
          "title": "Remote awareness",
          "text": "See what is happening on site from anywhere, on phone or desktop."
        },
        {
          "title": "Progress record",
          "text": "Footage also documents how the building progresses, for future reference."
        }
      ]
    },
    {
      "type": "needs",
      "offset": true,
      "id": "ts-power",
      "head": {
        "tag": "Power & connectivity",
        "heading": "Power & Connectivity\n Where There Is None",
        "highlightLast": 4,
        "intro": {
          "text": "Most temporary sites have no fixed power or internet at first. This is how we keep cameras running and connected."
        }
      },
      "needLabel": "The challenge",
      "doLabel": "What we do",
      "rows": [
        {
          "icon": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>",
          "title": "Solar Power",
          "text": {
            "text": "Far corners of the site have no power supply."
          },
          "solution": {
            "text": "Solar-powered cameras with battery storage keep recording day and night."
          }
        },
        {
          "icon": "<rect x=\"2\" y=\"7\" width=\"18\" height=\"10\" rx=\"2\"/><path d=\"M22 11v2M6 10v4M10 10v4\"/>",
          "title": "Battery & Generator",
          "text": {
            "text": "Site power changes as the project moves on."
          },
          "solution": {
            "text": "Battery packs or generator supply bridge the gaps, with low-energy and motion recording modes."
          }
        },
        {
          "icon": "<path d=\"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01\"/>",
          "title": "Wireless & Cellular Links",
          "text": {
            "text": "No fixed internet on site."
          },
          "solution": {
            "text": "Wireless and cellular routers send live video to phones, desktops and the cloud."
          }
        },
        {
          "icon": "<circle cx=\"6\" cy=\"6\" r=\"2.5\"/><circle cx=\"18\" cy=\"6\" r=\"2.5\"/><circle cx=\"12\" cy=\"18\" r=\"2.5\"/><path d=\"M8 7.5l3 8M16 7.5l-3 8M8.5 6h7\"/>",
          "title": "Hybrid Wired & Wireless",
          "text": {
            "text": "Large sites need a stable backbone."
          },
          "solution": {
            "text": "Wired connections where cabling exists, wireless for the rest, so coverage doesn’t drop."
          }
        }
      ]
    },
    {
      "type": "checklist",
      "id": "ts-needs",
      "head": {
        "tag": "Checklist",
        "heading": "Temporary Site CCTV Deployment:\n What You Need",
        "highlightLast": 3,
        "intro": {
          "text": "Six things every temporary system should get right."
        }
      },
      "items": [
        {
          "title": "Flexible planning",
          "text": "Coverage that adapts as zones expand and worksites shift."
        },
        {
          "title": "Fast deployment",
          "text": "Monitoring that starts when site operations start."
        },
        {
          "title": "Clear visibility",
          "text": "Positions planned around temporary partitions and barriers."
        },
        {
          "title": "Night vision",
          "text": "IR or thermal cameras so movement is captured in the dark."
        },
        {
          "title": "Weather resistance",
          "text": "IP66-rated cameras for UAE heat, dust and wind."
        },
        {
          "title": "Remote access",
          "text": "Live video and tamper alerts on any approved device."
        }
      ]
    },
    {
      "type": "sira",
      "id": "ts-sira",
      "head": {
        "tag": "SIRA & support",
        "heading": "SIRA Compliance\n & Ongoing Support",
        "highlightLast": 3,
        "intro": {
          "text": "Some temporary sites are regulated, and every site needs its cameras kept working."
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
            "When temporary sites",
            "need SIRA compliance"
          ],
          "chips": [
            "Jewelry & gemstone exhibitions",
            "Precious metals & high-value goods",
            "Auction halls",
            "Wireless only with SIRA approval"
          ],
          "text": {
            "text": "Compliant CCTV must run for the whole event period. Other temporary sites may need approval depending on the risk."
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
            "Keep cameras",
            "recording on site"
          ],
          "text": {
            "text": "Dust, heat and moving work take their toll. We check, clean, repair and reposition cameras while your site is live, with 24/7 remote support."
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
      "id": "ts-process",
      "head": {
        "tag": "How it works",
        "heading": "How We Deploy\n Temporary CCTV",
        "highlightLast": 2,
        "intro": {
          "text": "From the first site walk to removal on the last day."
        }
      },
      "columns": 3,
      "steps": [
        {
          "title": "Site survey",
          "text": {
            "text": "We walk the site, note power and connectivity, and agree on the zones that matter most."
          }
        },
        {
          "title": "Camera plan & quote",
          "text": {
            "text": "A marked-up plan with camera positions, power options and recording, with an itemized price."
          }
        },
        {
          "title": "Deployment",
          "text": {
            "text": "Our SIRA-approved team installs pre-configured cameras, power and links."
          }
        },
        {
          "title": "Remote viewing & alerts",
          "text": {
            "text": "We set up live access, tamper alerts and cloud or local recording, and test every camera."
          }
        },
        {
          "title": "Move & scale",
          "text": {
            "text": "As the project changes, we relocate, add or remove cameras."
          }
        },
        {
          "title": "Removal at project end",
          "text": {
            "text": "Equipment comes down when the site closes, and recordings are handed over."
          }
        }
      ],
      "image": {
        "src": "/assets/images/cctv-temporary-site/event-site-temporary-cctv.webp",
        "alt": "Crowds walking between stalls at a night market event",
        "caption": "Cameras that move with the site."
      },
      "panel": {
        "title": "Get a free temporary CCTV consultation",
        "titleTag": "h2",
        "text": "Tell us about your site, its dates and its power supply. We’ll plan cameras, power and connectivity around it.",
        "buttons": [
          {
            "text": "Get a Consultation",
            "href": "#ts-quote",
            "hideUrl": true
          },
          {
            "text": "Call {phone}",
            "href": "{phone_href}"
          }
        ],
        "checklist": [
          "Site walk & zone plan",
          "Power & connectivity options",
          "Cameras moved as you build",
          "24/7 remote support"
        ]
      }
    },
    {
      "type": "why",
      "id": "ts-why",
      "head": {
        "tag": "Why GS IT",
        "heading": "Why Choose GS IT for\n Temporary CCTV in Dubai?",
        "highlightLast": 4,
        "intro": {
          "text": "Short-term sites keep changing. We design systems that deploy quickly and keep performing as the site moves on."
        }
      },
      "items": [
        {
          "icon": {
            "src": "/assets/images/cctv-temporary-site/why-13-years-in-uae-surveillance.png",
            "width": 88,
            "height": 68
          },
          "title": "{years}+ years in UAE surveillance",
          "text": {
            "text": "Temporary systems designed by a team that has deployed CCTV across the UAE since 2013."
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-temporary-site/why-sira-certified-team.png",
            "width": 107,
            "height": 68
          },
          "title": "SIRA-approved team",
          "text": {
            "text": "Compliant setups for exhibitions and other regulated temporary sites."
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-temporary-site/why-flexible-scalable.png",
            "width": 93,
            "height": 68
          },
          "title": "Flexible & scalable",
          "text": {
            "text": "Modular systems with solar, battery or hybrid power that grow or shrink with the site."
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-temporary-site/why-24-7-remote-support.png",
            "width": 92,
            "height": 68
          },
          "title": "24/7 remote support",
          "text": {
            "text": "Our team is available around the clock while your site is live."
          }
        }
      ]
    },
    {
      "type": "related",
      "id": "ts-related",
      "head": {
        "tag": "Related services",
        "heading": "Related\n Services",
        "highlightLast": 1,
        "intro": {
          "text": "When the project ends, permanent CCTV often follows."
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
          "image": "/assets/images/cctv-env/cctv-install-new-page-ss20.jpg",
          "alt": "Outdoor bullet CCTV camera on a pole",
          "title": "Outdoor & perimeter CCTV",
          "text": "Permanent coverage for gates, parking and boundaries.",
          "href": "/outdoor-cctv-camera-setup-dubai"
        },
        {
          "image": "/assets/images/cctv-env/warehouse-sv2-imgs-main1.jpg",
          "alt": "Dome CCTV camera mounted above racking in a warehouse",
          "title": "Warehouse CCTV",
          "text": "Long-term coverage for storage and logistics sites.",
          "href": "/warehouse-cctv-surveillance-system"
        },
        {
          "image": "/assets/images/cctv-env/cctv-install-new-page-ss10.jpg",
          "alt": "Commercial office towers",
          "title": "Commercial buildings",
          "text": "Permanent CCTV once the building is handed over.",
          "href": "/commercial-building-cctv-surveillance-system"
        }
      ]
    }
  ],
  "faq": {
    "tag": "FAQs",
    "heading": "Temporary Site CCTV\n Questions",
    "highlightLast": 1,
    "subhead": "",
    "contact": true,
    "faqData": [
      {
        "question": "What is a temporary CCTV system, and when do I need one?",
        "answer": "A temporary CCTV system is a short-term, flexible security setup for sites that need monitoring quickly or for a limited period. It is used on construction sites, at events and exhibitions, at temporary storage sites and in other places where permanent CCTV is not practical."
      },
      {
        "question": "What is the difference between temporary and permanent CCTV?",
        "answer": "Temporary CCTV is built for quick setup, portability and flexible power such as solar or battery, and can be moved as the site changes. Permanent CCTV relies on fixed cabling and infrastructure and is designed for long-term security."
      },
      {
        "question": "How fast can you deploy temporary CCTV in Dubai?",
        "answer": "Quickly. We use pre-configured cameras with wireless links and solar or battery power, so there is no cabling to wait for. The exact timing depends on the size of the site and access, and we confirm it with your quote."
      },
      {
        "question": "Which cameras are best for construction sites?",
        "answer": "Weather-resistant, IP66-rated cameras with wide-angle views, IR or thermal night vision and tamper alerts. A PTZ camera mounted high gives an overview of the whole site, and ANPR at the gate records every vehicle.",
        "links": [{ "text": "ANPR", "href": "/ai-video-analytics-anpr" }]
      },
      {
        "question": "Can construction site CCTV work without electricity?",
        "answer": "Yes. Solar-powered and battery-operated cameras work without grid power, and low-energy modes with motion-triggered recording extend battery life. This suits remote corners of construction sites and temporary storage areas."
      },
      {
        "question": "Are wireless CCTV systems reliable on temporary sites?",
        "answer": "Yes, when they are planned properly. Wireless and cellular links stream HD video with little lag, and recordings can be stored in the cloud or on a local recorder. For large sites, a hybrid of wired and wireless connections keeps coverage stable."
      },
      {
        "question": "Can I monitor a temporary site remotely in real time?",
        "answer": "Yes. You get live access on mobile or desktop, instant alerts if a camera is tampered with, and remote pan, tilt and zoom on PTZ cameras."
      },
      {
        "question": "How do you protect temporary CCTV from vandalism or theft?",
        "answer": "We use impact-resistant housings and tamper-resistant mounts, place cameras high and out of reach, and set up tamper alarms that send an instant notification if a camera is moved or covered."
      },
      {
        "question": "Do temporary cameras work in extreme weather?",
        "answer": "Yes. Our outdoor cameras are IP66-rated for heat, dust and rain, with sturdy mounts for windy, exposed sites."
      },
      {
        "question": "Can temporary cameras work with our existing security systems?",
        "answer": "Yes. Temporary cameras can connect with access control or alarm systems, so a site can be managed alongside your other security. We confirm integration requirements during the site survey.",
        "links": [{ "text": "access control", "href": "/access-control-systems" }]
      },
      {
        "question": "How long can I rent temporary CCTV for a construction site?",
        "answer": "For as long as the project needs, from a short event to a build that runs for many months. You can add or remove cameras as the project evolves."
      },
      {
        "question": "Which temporary projects need SIRA-compliant CCTV?",
        "answer": "Temporary exhibitions that display jewelry, precious metals, gemstones or other high-value goods must use SIRA-compliant CCTV for the whole event period, and so must auction halls. Other temporary sites may need approval depending on the risk. GS IT provides SIRA-approved CCTV for these projects."
      },
      {
        "question": "How does a temporary CCTV system work?",
        "answer": "A temporary CCTV system combines weather-resistant cameras with flexible power, such as solar panels, batteries or a generator, and a wireless or cellular link instead of fixed cabling. Video is recorded to the cloud or a local recorder and streamed to phones and desktops, so you can watch live, review footage and receive tamper alerts without being on site."
      },
      {
        "question": "How does cloud storage work for temporary site CCTV footage?",
        "answer": "Recordings are saved to secure cloud storage over the wireless or cellular link and can be viewed from approved devices, with no server needed on site. You can also choose a local recorder, depending on the site and its connection."
      },
      {
        "question": "What affects the cost of temporary CCTV for a construction site or event?",
        "answer": "Cost depends on how long the cameras are needed, the number and type of cameras, the power source, the connectivity, whether cameras must be moved as the site changes, and the level of remote support. After the site survey, GS IT provides an itemized quote."
      }
    ]
  },
  "consult": {
    "id": "ts-quote",
    "tag": "Free consultation",
    "heading": "Planning a Short-Term Project That\n Needs Surveillance?",
    "highlightLast": 2,
    "text": "Connect with our team to discuss temporary CCTV for your site. We’ll recommend cameras, power and connectivity that fit your dates and location.",
    "image": "/assets/images/cctv-temporary-site/temporary-site-cctv-dubai-cta-banner.webp",
    "steps": [
      {
        "title": "Tell us about your site",
        "text": "Type, location, size, dates and power on site."
      },
      {
        "title": "Site survey",
        "text": "We map the zones, power, connectivity and SIRA needs."
      },
      {
        "title": "Camera plan & quote",
        "text": "Every camera, power source and link, with an itemized price."
      }
    ],
    "form": {
      "title": "Get a Free Temporary CCTV Consultation",
      "sub": "We survey your site, then send a camera, power and connectivity plan with an itemized quote.",
      "companyPlaceholder": "Company or project name",
      "serviceLabel": "What do you need?",
      "services": [
        {
          "value": "Construction site CCTV",
          "label": "Construction site CCTV"
        },
        {
          "value": "Event or venue CCTV",
          "label": "Event or venue CCTV"
        },
        {
          "value": "SIRA-compliant exhibition CCTV",
          "label": "SIRA-compliant exhibition CCTV"
        },
        {
          "value": "Temporary storage or remote worksite CCTV",
          "label": "Temporary storage or remote worksite"
        },
        {
          "value": "Temporary CCTV support or relocation",
          "label": "Support or relocation"
        },
        {
          "value": "Other",
          "label": "Other"
        }
      ],
      "messageLabel": "Tell us about your site",
      "messagePlaceholder": "Construction site in Dubai South, 8 months, no grid power yet, 1 gate & material yard…",
      "submitText": "Get a Free Consultation",
      "doneText": "Thanks. We have received your request and will be in touch shortly."
    }
  }
};
