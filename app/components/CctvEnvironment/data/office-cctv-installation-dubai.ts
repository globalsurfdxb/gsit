import type { EnvPageData } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/office-cctv-installation-dubai`;
const TITLE = "Office CCTV Installation in Dubai | Business Surveillance | GS IT";
const DESCRIPTION =
  "Office CCTV installation in Dubai with site surveys, tailored camera placement, up to 4K video, secure remote viewing and ongoing maintenance.";
const SERVICE_NAME = "Office CCTV Installation in Dubai";
const SERVICE_TYPE = "Office CCTV installation";
const SERVICE_DESCRIPTION =
  "Site assessment and camera planning, camera supply and installation, recording and storage design, mobile access, access control and alarm integration, and maintenance for offices in Dubai.";
const AUDIENCE = "Office managers and businesses in Dubai";
const OFFERS = [
  "Site Assessment & Camera Plan",
  "Camera Supply & Installation",
  "Recording & Storage Design",
  "Mobile Access & Motion Alerts",
  "Access Control & Alarm Integration",
  "Maintenance & 24/7 Support",
];
const BANNER_ALT = "Open-plan office with workstations, a brick wall and a glass-walled meeting room";

// Generated from the CCTV handoff page office-cctv-installation-dubai.html
export const data: EnvPageData = {
  "slug": "/office-cctv-installation-dubai",
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "Office CCTV Installation in Dubai: Planned Zone by Zone | GS IT",
    "ogDescription": "Get an office CCTV plan with camera positions, privacy areas marked and an itemized quote. Mobile viewing, access control integration and 24/7 remote support.",
    // Share image: app/(user)/office-cctv-installation-dubai/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-office/office-cctv-installation-dubai-hero.jpg",
    "imageWidth": 1502,
    "imageHeight": 838,
    "imageAlt": BANNER_ALT,
    "crumb": "Office CCTV"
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
        { "@type": "Service", name: "Access control systems", url: `${CANONICAL_SITE}/elv-company-in-dubai` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Office CCTV services",
        itemListElement: OFFERS.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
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
        "name": "Access control systems",
        "url": "/elv-company-in-dubai"
      }
    ],
    "offers": OFFERS
  },
  "banner": { 
    "tag": "CCTV Solutions · Offices",
    "heading": "Office CCTV\n Installation in Dubai",
    "highlightLast": 3,
    "description": "GS IT delivers customized office CCTV designed around the security needs of each workplace, to protect sensitive data, prevent unauthorized access and keep your team safe. Part of our CCTV solutions in Dubai.",
    "descriptionLinks": [
      {
        "text": "CCTV solutions in Dubai",
        "href": "/cctv-solutions"
      }
    ],
    "keypoints": [],
    "backgroundImage": "/assets/images/cctv-office/office-cctv-installation-dubai-hero.webp",
    "mobbanner": "/assets/images/cctv-office/office-cctv-installation-dubai-hero.jpg",
    "backgroundImageAlt": BANNER_ALT,
    "buttons": [
      {
        "text": "Get a Free Consultation",
        "icon": "ArrowRight",
        "bgButton": "bg-primary",
        "dark": true,
        "href": "#of-quote",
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
        "desc": "Security projects in the UAE"
      },
      {
        "value": "SIRA approved",
        "desc": "For regulated buildings"
      },
      {
        "value": "Up to 4K video",
        "desc": "Clear review of every detail"
      },
      {
        "value": "24/7 remote support",
        "desc": "Onsite & remote maintenance"
      }
    ]
  },
  "clients": true,
  "headVariant": "default",
  "sections": [
    {
      "type": "caps",
      "id": "of-services",
      "head": {
        "tag": "Our services",
        "heading": "High-Performing CCTV\n for Office Surveillance",
        "highlightLast": 3,
        "intro": {
          "text": "A well-designed office CCTV system gives continuous visibility, so you can respond quickly to incidents, settle disputes with clear evidence and keep the workplace secure."
        }
      },
      "items": [
        {
          "icon": "<path d=\"M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z\"/><path d=\"M9 4v14M15 6v14\"/>",
          "title": "Site Assessment & Camera Plan",
          "text": {
            "text": "We study how people move through your office, then choose camera types and positions for full coverage without blind spots, in any light."
          },
          "outcome": {
            "text": "You get: a camera plan for every zone, privacy areas marked."
          }
        },
        {
          "icon": "<path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z\"/>",
          "title": "Camera Supply & Installation",
          "text": {
            "text": "Dome, fisheye and bullet cameras with up to 4K clarity and infrared for low light, installed neatly around your desks and ceilings."
          },
          "outcome": {
            "text": "You get: cabling and cameras from one team.",
            "links": [
              {
                "text": "cabling",
                "href": "/cctv-cabling"
              }
            ]
          }
        },
        {
          "icon": "<ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"/>",
          "title": "Recording & Storage Design",
          "text": {
            "text": "Local or cloud storage sized to your retention needs, with redundancy so footage is not lost if a drive fails."
          },
          "outcome": {
            "text": "You get: footage kept for as long as you need it."
          }
        },
        {
          "icon": "<rect x=\"2\" y=\"4\" width=\"14\" height=\"10\" rx=\"1.5\"/><path d=\"M6 18h6M9 14v4\"/><rect x=\"17\" y=\"9\" width=\"5\" height=\"11\" rx=\"1\"/>",
          "title": "Mobile Access & Motion Alerts",
          "text": {
            "text": "All cameras managed from one interface, with live and recorded footage on your phone and instant alerts for unusual movement."
          },
          "outcome": {
            "text": "You get: your office in view wherever you are."
          }
        },
        {
          "icon": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/><path d=\"M12 12.5V16\"/>",
          "title": "Access Control & Alarm Integration",
          "text": {
            "text": "Cameras linked with your access control and alarm systems, so door events and alarms come with video."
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
            "text": "Onsite maintenance and 24/7 remote assistance after installation, with performance checks and troubleshooting."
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
      "id": "of-coverage",
      "head": {
        "tag": "Coverage zones",
        "heading": "Common CCTV Coverage Zones\n for Office Security",
        "highlightLast": 3,
        "intro": {
          "text": "We study how people move through your office before deciding the camera layout. Each zone gets the camera type that suits it."
        }
      },
      "plan": {
        "title": "Sample Office Camera Plan",
        "badge": "Illustrative example",
        "svg": "<svg viewBox=\"0 0 560 380\" width=\"100%\" role=\"img\" aria-labelledby=\"of-plan-t\"><title id=\"of-plan-t\">Illustrative office floor plan: camera 1 covers the entrance and reception, camera 2 the open workspace, camera 3 the meeting room door, camera 4 the server and IT room, camera 5 document storage and camera 6 the parking. There are no cameras inside the meeting room or the washroom.</title><defs><pattern id=\"of-carpet\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#E9EEF6\"/><circle cx=\"3\" cy=\"3\" r=\".7\" fill=\"#D6DEEB\"/></pattern><pattern id=\"of-floor\" width=\"24\" height=\"8\" patternUnits=\"userSpaceOnUse\"><rect width=\"24\" height=\"8\" fill=\"#F6F1E8\"/><path d=\"M0 8H24M12 0V8\" stroke=\"#ECE3D3\" stroke-width=\".8\"/></pattern><pattern id=\"of-tile\" width=\"12\" height=\"12\" patternUnits=\"userSpaceOnUse\"><rect width=\"12\" height=\"12\" fill=\"#EEF1F5\"/><path d=\"M12 0V12H0\" fill=\"none\" stroke=\"#DDE2EA\" stroke-width=\".8\"/></pattern><radialGradient id=\"of-g1\" gradientUnits=\"userSpaceOnUse\" cx=\"146\" cy=\"284\" r=\"150\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"of-g2\" gradientUnits=\"userSpaceOnUse\" cx=\"250\" cy=\"140\" r=\"160\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"of-g3\" gradientUnits=\"userSpaceOnUse\" cx=\"186\" cy=\"150\" r=\"90\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"of-g4\" gradientUnits=\"userSpaceOnUse\" cx=\"304\" cy=\"26\" r=\"90\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"of-g5\" gradientUnits=\"userSpaceOnUse\" cx=\"384\" cy=\"26\" r=\"100\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient><radialGradient id=\"of-g6\" gradientUnits=\"userSpaceOnUse\" cx=\"548\" cy=\"24\" r=\"360\"><stop offset=\"0\" stop-color=\"#114A9F\" stop-opacity=\".38\"/><stop offset=\"1\" stop-color=\"#114A9F\" stop-opacity=\".06\"/></radialGradient></defs><rect width=\"560\" height=\"380\" fill=\"#E3EEDF\"/><rect x=\"20\" y=\"298\" width=\"450\" height=\"74\" fill=\"#E4E7EC\"/><rect x=\"478\" y=\"8\" width=\"74\" height=\"364\" fill=\"#D5DAE2\"/><path d=\"M482 40H548\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M482 96H548\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M482 152H548\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M482 208H548\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M482 264H548\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M482 320H548\" stroke=\"#fff\" stroke-width=\"1.5\"/><rect x=\"490\" y=\"52\" width=\"17\" height=\"30\" rx=\"5\" fill=\"#2E5A9E\"/><rect x=\"493\" y=\"57\" width=\"11\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"493\" y=\"71\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"512\" y=\"164\" width=\"17\" height=\"30\" rx=\"5\" fill=\"#94A3B8\"/><rect x=\"515\" y=\"169\" width=\"11\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"515\" y=\"183\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"490\" y=\"220\" width=\"17\" height=\"30\" rx=\"5\" fill=\"#DC6B4A\"/><rect x=\"493\" y=\"225\" width=\"11\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"493\" y=\"239\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"512\" y=\"276\" width=\"17\" height=\"30\" rx=\"5\" fill=\"#475569\"/><rect x=\"515\" y=\"281\" width=\"11\" height=\"6\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"515\" y=\"295\" width=\"11\" height=\"5\" rx=\"1.5\" fill=\"#CFE0F5\"/><rect x=\"20\" y=\"20\" width=\"450\" height=\"270\" fill=\"url(#of-floor)\"/><rect x=\"20\" y=\"20\" width=\"130\" height=\"100\" fill=\"url(#of-carpet)\"/><rect x=\"300\" y=\"20\" width=\"80\" height=\"80\" fill=\"url(#of-tile)\"/><rect x=\"380\" y=\"20\" width=\"90\" height=\"80\" fill=\"#F1EEE8\"/><rect x=\"390\" y=\"110\" width=\"80\" height=\"60\" fill=\"url(#of-tile)\"/><ellipse cx=\"84\" cy=\"64\" rx=\"40\" ry=\"18\" fill=\"#EAD9B9\" stroke=\"#C8B48F\"/><g transform=\"rotate(0 54 40)\"><rect x=\"48\" y=\"34\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"49\" y=\"34\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(0 76 40)\"><rect x=\"70\" y=\"34\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"71\" y=\"34\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(0 98 40)\"><rect x=\"92\" y=\"34\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"93\" y=\"34\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 54 88)\"><rect x=\"48\" y=\"82\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"49\" y=\"82\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 76 88)\"><rect x=\"70\" y=\"82\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"71\" y=\"82\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 98 88)\"><rect x=\"92\" y=\"82\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"93\" y=\"82\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><rect x=\"310\" y=\"30\" width=\"16\" height=\"44\" rx=\"2\" fill=\"#2B3445\"/><rect x=\"313\" y=\"35\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"322\" cy=\"37\" r=\".9\" fill=\"#4ADE80\"/><rect x=\"313\" y=\"44\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"322\" cy=\"46\" r=\".9\" fill=\"#60A5FA\"/><rect x=\"313\" y=\"53\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"322\" cy=\"55\" r=\".9\" fill=\"#4ADE80\"/><rect x=\"313\" y=\"62\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"322\" cy=\"64\" r=\".9\" fill=\"#FBBF24\"/><rect x=\"332\" y=\"30\" width=\"16\" height=\"44\" rx=\"2\" fill=\"#2B3445\"/><rect x=\"335\" y=\"35\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"344\" cy=\"37\" r=\".9\" fill=\"#4ADE80\"/><rect x=\"335\" y=\"44\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"344\" cy=\"46\" r=\".9\" fill=\"#60A5FA\"/><rect x=\"335\" y=\"53\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"344\" cy=\"55\" r=\".9\" fill=\"#4ADE80\"/><rect x=\"335\" y=\"62\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"344\" cy=\"64\" r=\".9\" fill=\"#FBBF24\"/><rect x=\"354\" y=\"30\" width=\"16\" height=\"44\" rx=\"2\" fill=\"#2B3445\"/><rect x=\"357\" y=\"35\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"366\" cy=\"37\" r=\".9\" fill=\"#4ADE80\"/><rect x=\"357\" y=\"44\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"366\" cy=\"46\" r=\".9\" fill=\"#60A5FA\"/><rect x=\"357\" y=\"53\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"366\" cy=\"55\" r=\".9\" fill=\"#4ADE80\"/><rect x=\"357\" y=\"62\" width=\"10\" height=\"4\" rx=\".5\" fill=\"#4A5568\"/><circle cx=\"366\" cy=\"64\" r=\".9\" fill=\"#FBBF24\"/><rect x=\"390\" y=\"30\" width=\"14\" height=\"54\" rx=\"1.5\" fill=\"#CBD5E1\" stroke=\"#94A3B8\"/><path d=\"M390 48H404M390 66H404\" stroke=\"#94A3B8\"/><rect x=\"420\" y=\"30\" width=\"14\" height=\"54\" rx=\"1.5\" fill=\"#CBD5E1\" stroke=\"#94A3B8\"/><path d=\"M420 48H434M420 66H434\" stroke=\"#94A3B8\"/><rect x=\"450\" y=\"30\" width=\"14\" height=\"54\" rx=\"1.5\" fill=\"#CBD5E1\" stroke=\"#94A3B8\"/><path d=\"M450 48H464M450 66H464\" stroke=\"#94A3B8\"/><rect x=\"404\" y=\"122\" width=\"16\" height=\"12\" rx=\"5\" fill=\"#fff\" stroke=\"#94A3B8\"/><rect x=\"440\" y=\"122\" width=\"16\" height=\"12\" rx=\"5\" fill=\"#fff\" stroke=\"#94A3B8\"/><rect x=\"180\" y=\"170\" width=\"40\" height=\"18\" rx=\"2\" fill=\"#EAD9B9\" stroke=\"#C8B48F\"/><rect x=\"186\" y=\"173\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#2B3445\"/><rect x=\"202\" y=\"173\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#2B3445\"/><g transform=\"rotate(0 192 164)\"><rect x=\"186\" y=\"158\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"187\" y=\"158\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(0 208 164)\"><rect x=\"202\" y=\"158\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"203\" y=\"158\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 192 196)\"><rect x=\"186\" y=\"190\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"187\" y=\"190\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 208 196)\"><rect x=\"202\" y=\"190\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"203\" y=\"190\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><rect x=\"240\" y=\"170\" width=\"40\" height=\"18\" rx=\"2\" fill=\"#EAD9B9\" stroke=\"#C8B48F\"/><rect x=\"246\" y=\"173\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#2B3445\"/><rect x=\"262\" y=\"173\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#2B3445\"/><g transform=\"rotate(0 252 164)\"><rect x=\"246\" y=\"158\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"247\" y=\"158\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(0 268 164)\"><rect x=\"262\" y=\"158\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"263\" y=\"158\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 252 196)\"><rect x=\"246\" y=\"190\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"247\" y=\"190\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 268 196)\"><rect x=\"262\" y=\"190\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"263\" y=\"190\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><rect x=\"180\" y=\"232\" width=\"40\" height=\"18\" rx=\"2\" fill=\"#EAD9B9\" stroke=\"#C8B48F\"/><rect x=\"186\" y=\"235\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#2B3445\"/><rect x=\"202\" y=\"235\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#2B3445\"/><g transform=\"rotate(0 192 226)\"><rect x=\"186\" y=\"220\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"187\" y=\"220\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(0 208 226)\"><rect x=\"202\" y=\"220\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"203\" y=\"220\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 192 258)\"><rect x=\"186\" y=\"252\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"187\" y=\"252\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 208 258)\"><rect x=\"202\" y=\"252\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"203\" y=\"252\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><rect x=\"240\" y=\"232\" width=\"40\" height=\"18\" rx=\"2\" fill=\"#EAD9B9\" stroke=\"#C8B48F\"/><rect x=\"246\" y=\"235\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#2B3445\"/><rect x=\"262\" y=\"235\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#2B3445\"/><g transform=\"rotate(0 252 226)\"><rect x=\"246\" y=\"220\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"247\" y=\"220\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(0 268 226)\"><rect x=\"262\" y=\"220\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"263\" y=\"220\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 252 258)\"><rect x=\"246\" y=\"252\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"247\" y=\"252\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 268 258)\"><rect x=\"262\" y=\"252\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"263\" y=\"252\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><rect x=\"300\" y=\"232\" width=\"40\" height=\"18\" rx=\"2\" fill=\"#EAD9B9\" stroke=\"#C8B48F\"/><rect x=\"306\" y=\"235\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#2B3445\"/><rect x=\"322\" y=\"235\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#2B3445\"/><g transform=\"rotate(0 312 226)\"><rect x=\"306\" y=\"220\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"307\" y=\"220\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(0 328 226)\"><rect x=\"322\" y=\"220\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"323\" y=\"220\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 312 258)\"><rect x=\"306\" y=\"252\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"307\" y=\"252\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><g transform=\"rotate(180 328 258)\"><rect x=\"322\" y=\"252\" width=\"12\" height=\"12\" rx=\"4\" fill=\"#6B7A90\"/><rect x=\"323\" y=\"252\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4A5568\"/></g><path d=\"M40 228h70v18H58v34H40z\" fill=\"#EAD9B9\" stroke=\"#C8B48F\"/><rect x=\"64\" y=\"234\" width=\"14\" height=\"5\" rx=\"1\" fill=\"#2B3445\"/><rect x=\"118\" y=\"262\" width=\"22\" height=\"12\" rx=\"4\" fill=\"#8EA3C2\"/><g class=\"pl-cv\" data-z=\"1\"><polygon points=\"146,284 26,286 26,200 146,232\" fill=\"url(#of-g1)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"2\"><polygon points=\"250,140 160,290 340,290\" fill=\"url(#of-g2)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"3\"><polygon points=\"186,150 100,116 136,116\" fill=\"url(#of-g3)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"4\"><polygon points=\"304,26 374,30 374,96 314,96\" fill=\"url(#of-g4)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"5\"><polygon points=\"384,26 466,30 466,96 394,96\" fill=\"url(#of-g5)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><g class=\"pl-cv\" data-z=\"6\"><polygon points=\"548,24 480,368 550,368\" fill=\"url(#of-g6)\" stroke=\"#114A9F\" stroke-opacity=\".45\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></g><path d=\"M60 290H20V20H470V290H110\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M150 20V120H136M100 120H20\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\"/><path d=\"M300 20V100H320M352 100H470M390 100V170H470\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\"/><path d=\"M410 170h30\" stroke=\"#F6F1E8\" stroke-width=\"4\"/><path d=\"M60 290h50\" stroke=\"#93C5FD\" stroke-width=\"3\"/><rect x=\"6.0\" y=\"102\" width=\"156\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"84\" y=\"113\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Meeting room · no camera inside</text><rect x=\"305.0\" y=\"108\" width=\"70\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"340\" y=\"119\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Server room</text><rect x=\"397.0\" y=\"76\" width=\"56\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"425\" y=\"87\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Storage</text><rect x=\"374.0\" y=\"176\" width=\"112\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"430\" y=\"187\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Washroom · no camera</text><rect x=\"213.0\" y=\"280\" width=\"90\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"258\" y=\"291\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Open workspace</text><rect x=\"44.0\" y=\"200\" width=\"64\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"76\" y=\"211\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Reception</text><rect x=\"56.0\" y=\"306\" width=\"58\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"85\" y=\"317\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Entrance</text><rect x=\"488.5\" y=\"352\" width=\"53\" height=\"15\" rx=\"7.5\" fill=\"#fff\" fill-opacity=\".94\" stroke=\"#DCE3EE\"/><text x=\"515\" y=\"363\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"9.5\" font-weight=\"500\" fill=\"#2E2E2E\">Parking</text><g class=\"pl-cm\" data-z=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 1: Entrance and reception\"><circle class=\"pl-ring\" cx=\"162\" cy=\"272\" r=\"13\"/><circle cx=\"146\" cy=\"284\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"146\" cy=\"284\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"145\" cy=\"283\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"162\" cy=\"272\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"162\" y=\"275.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">1</text></g><g class=\"pl-cm\" data-z=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 2: Open workspace\"><circle class=\"pl-ring\" cx=\"266\" cy=\"150\" r=\"13\"/><circle cx=\"250\" cy=\"140\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"250\" cy=\"140\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"249\" cy=\"139\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"266\" cy=\"150\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"266\" y=\"153.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">2</text></g><g class=\"pl-cm\" data-z=\"3\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 3: Meeting room door\"><circle class=\"pl-ring\" cx=\"202\" cy=\"140\" r=\"13\"/><circle cx=\"186\" cy=\"150\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"150\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"185\" cy=\"149\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"202\" cy=\"140\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"202\" y=\"143.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">3</text></g><g class=\"pl-cm\" data-z=\"4\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 4: Server and IT room\"><circle class=\"pl-ring\" cx=\"318\" cy=\"40\" r=\"13\"/><circle cx=\"304\" cy=\"26\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"304\" cy=\"26\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"303\" cy=\"25\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"318\" cy=\"40\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"318\" y=\"43.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">4</text></g><g class=\"pl-cm\" data-z=\"5\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 5: Document storage\"><circle class=\"pl-ring\" cx=\"400\" cy=\"40\" r=\"13\"/><circle cx=\"384\" cy=\"26\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"384\" cy=\"26\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"383\" cy=\"25\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"400\" cy=\"40\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"400\" y=\"43.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">5</text></g><g class=\"pl-cm\" data-z=\"6\" role=\"button\" tabindex=\"0\" aria-label=\"Camera 6: Parking\"><circle class=\"pl-ring\" cx=\"532\" cy=\"38\" r=\"13\"/><circle cx=\"548\" cy=\"24\" r=\"8\" fill=\"#fff\" stroke=\"#2E3B52\" stroke-width=\"1.5\"/><circle cx=\"548\" cy=\"24\" r=\"3.5\" fill=\"#1F2937\"/><circle cx=\"547\" cy=\"23\" r=\"1\" fill=\"#9CC3F0\"/><circle cx=\"532\" cy=\"38\" r=\"8\" fill=\"#114A9F\" stroke=\"#fff\" stroke-width=\"1.5\"/><text x=\"532\" y=\"41.5\" text-anchor=\"middle\" font-family=\"DM Sans, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">6</text></g></svg>"
      },
      "hint": "Select a camera on the plan or a zone below to see its coverage.",
      "zones": [
        {
          "title": "Entrance & reception",
          "verb": "Identify",
          "text": "visitors at the door and desk with a dome camera."
        },
        {
          "title": "Open workspace",
          "verb": "Observe",
          "text": "activity across the office floor from one wide-angle view."
        },
        {
          "title": "Meeting room door",
          "verb": "Observe",
          "text": "who goes in and out, without recording inside the room."
        },
        {
          "title": "Server & IT room",
          "verb": "Identify",
          "text": "anyone at the equipment racks with a fixed bullet camera."
        },
        {
          "title": "Document storage",
          "verb": "Observe",
          "text": "access to confidential files and cabinets."
        },
        {
          "title": "Parking",
          "verb": "Observe",
          "text": "vehicle movement and access points outside."
        }
      ]
    },
    {
      "type": "needs",
      "id": "of-formats",
      "head": {
        "tag": "Office types",
        "heading": "CCTV for Every\n Office Size & Setup",
        "highlightLast": 4,
        "intro": {
          "text": "A small office needs simplicity. A large one needs central control and room to grow. We size the system to fit."
        }
      },
      "needLabel": "The challenge",
      "doLabel": "What we do",
      "rows": [
        {
          "icon": "<rect x=\"4\" y=\"6\" width=\"16\" height=\"14\" rx=\"1\"/><path d=\"M4 11h16M10 20v-5h4v5\"/>",
          "title": "Small Offices",
          "text": {
            "text": "A few rooms and a tight budget."
          },
          "solution": {
            "text": "A simple system that covers the entrance, desks and IT corner, with clear video and easy phone viewing."
          }
        },
        {
          "icon": "<path d=\"M5 21V4h10v17M15 9h4v12M3 21h18M8 8h4M8 12h4M8 16h4\"/>",
          "title": "Large & Multi-Floor Offices",
          "text": {
            "text": "Many floors, zones and people to watch over."
          },
          "solution": {
            "text": "An enterprise system with centralized control that scales floor by floor."
          }
        },
        {
          "icon": "<circle cx=\"8\" cy=\"8\" r=\"3\"/><circle cx=\"16\" cy=\"8\" r=\"3\"/><path d=\"M2 20a6 6 0 0 1 12 0M10 20a6 6 0 0 1 12 0\"/>",
          "title": "Business Centers & Shared Offices",
          "text": {
            "text": "Many tenants sharing entrances and common areas."
          },
          "solution": {
            "text": "Coverage of shared entry points, with SIRA compliance where the building requires it."
          }
        },
        {
          "icon": "<circle cx=\"12\" cy=\"5\" r=\"2.5\"/><circle cx=\"5\" cy=\"19\" r=\"2.5\"/><circle cx=\"19\" cy=\"19\" r=\"2.5\"/><path d=\"M12 7.5v4M12 11.5L5 16.5M12 11.5l7 5\"/>",
          "title": "Branch Networks",
          "text": {
            "text": "Several sites that managers can’t visit every day."
          },
          "solution": {
            "text": "Every branch viewable from one app, with the same camera standard at each site."
          }
        }
      ]
    },
    {
      "type": "needs",
      "id": "of-privacy",
      "head": {
        "tag": "Privacy by design",
        "heading": "Office Security\n That Respects Privacy",
        "highlightLast": 3,
        "intro": {
          "text": "Good office CCTV protects people without watching them where it shouldn’t. We agree the privacy areas with you before installation."
        }
      },
      "needLabel": "The concern",
      "doLabel": "What we do",
      "rows": [
        {
          "icon": "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M9 12h6\"/>",
          "title": "Washrooms & Prayer Rooms",
          "text": {
            "text": "Some spaces must never be recorded."
          },
          "solution": {
            "text": "We never place cameras in washrooms, changing areas or prayer rooms."
          }
        },
        {
          "icon": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/>",
          "title": "Meeting Rooms",
          "text": {
            "text": "Conversations and screens are confidential."
          },
          "solution": {
            "text": "Where needed, cameras watch the door for access, not the people inside."
          }
        },
        {
          "icon": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M7 8h10v4H7z\" fill=\"currentColor\" opacity=\".25\"/><path d=\"M9 20h6\"/>",
          "title": "Screens & Desks",
          "text": {
            "text": "Wide views can catch monitors and documents."
          },
          "solution": {
            "text": "Privacy masking blanks out screens, windows and other areas you don’t want recorded."
          }
        },
        {
          "icon": "<path d=\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3M4 4l16 16\"/>",
          "title": "Audio Recording",
          "text": {
            "text": "Recording sound raises legal and privacy questions."
          },
          "solution": {
            "text": "Audio stays off unless you have a clear need and the regulations allow it."
          }
        }
      ]
    },
    {
      "type": "positions",
      "id": "of-building",
      "head": {
        "tag": "In a shared building",
        "heading": "Your Office System\n & the Building’s System",
        "highlightLast": 4,
        "intro": {
          "text": "Most offices in Dubai sit inside a larger building. Here is how the two systems fit together."
        }
      },
      "cards": [
        {
          "label": "Inside your office",
          "title": [
            "Your own",
            "CCTV system"
          ],
          "kind": "tick",
          "items": [
            "Cameras inside your office, on your recorder",
            "You control who can view and export footage",
            "Integrated with your access control & alarms",
            "Moves with you if you relocate"
          ]
        },
        {
          "label": "Common areas",
          "title": [
            "The building’s",
            "CCTV"
          ],
          "kind": "tick",
          "items": [
            "Lobby, lifts and car parks are usually the building’s system",
            "We plan around it, so there are no gaps at your door",
            "Common-area footage requests go through building management",
            "SIRA rules may apply to the building as a whole"
          ],
          "dark": true
        }
      ],
      "row": {
        "button": {
          "text": "Get a Free Consultation",
          "href": "#of-quote",
          "hideUrl": true
        },
        "text": {
          "text": "Send us your floor plan and we’ll mark up the camera positions."
        }
      }
    },
    {
      "type": "sira",
      "id": "of-sira",
      "head": {
        "tag": "SIRA & maintenance",
        "heading": "SIRA Compliance\n & Ongoing Maintenance",
        "highlightLast": 3,
        "intro": {
          "text": "Some office buildings in Dubai must meet SIRA’s CCTV rules. Every office system needs regular care."
        }
      },
      "cards": [
        {
          "icon": {
            "src": "/assets/images/cctv-env/sira-logo.png",
            "alt": "SIRA (Security Industry Regulatory Agency) logo",
            "width": 84,
            "height": 84
          },
          "title": [
            "Does your office need",
            "SIRA-compliant CCTV?"
          ],
          "chips": [
            "Multi-story commercial buildings",
            "Business centers",
            "Offices in important complexes"
          ],
          "text": {
            "text": "Requirements vary with building size, location and the activities carried out. We check before we design."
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
            "Keep office cameras",
            "recording"
          ],
          "text": {
            "text": "Our CCTV maintenance contract covers performance checks, cleaning, software updates and repairs, with onsite visits and 24/7 remote assistance."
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
      "id": "of-process",
      "head": {
        "tag": "How it works",
        "heading": "How We Plan & Install\n Office CCTV",
        "highlightLast": 2,
        "intro": {
          "text": "Office CCTV performs well only with the right planning: camera selection, placement, recording design and integration."
        }
      },
      "columns": 5,
      "steps": [
        {
          "title": "Consultation & site survey",
          "text": {
            "text": "We understand your security needs, then walk the office to check layout, lighting, blind spots and high-risk areas."
          }
        },
        {
          "title": "Camera selection & placement plan",
          "text": {
            "text": "You see camera types, positions and privacy areas on your floor plan, with an itemized quote."
          }
        },
        {
          "title": "Recording & storage design",
          "text": {
            "text": "Local or cloud storage is sized to your retention and redundancy needs."
          }
        },
        {
          "title": "Installation & integration",
          "text": {
            "text": "Cameras are installed carefully around your team and linked with access control and alarms."
          }
        },
        {
          "title": "Testing, training & support",
          "text": {
            "text": "We test every camera, set up mobile access, train your team and start 24/7 remote support."
          }
        }
      ],
      "image": {
        "src": "/assets/images/cctv-office/office-dome-camera-installation.webp",
        "alt": "Technician fitting a dome CCTV camera in an open-plan office",
        "caption": "Every camera is placed to the agreed plan."
      },
      "panel": {
        "title": "Get a free office CCTV consultation",
        "text": "Tell us your office size and what worries you most. We’ll recommend the right cameras and coverage.",
        "buttons": [
          {
            "text": "Get a Consultation",
            "href": "#of-quote",
            "hideUrl": true
          },
          {
            "text": "Call {phone}",
            "href": "{phone_href}"
          }
        ],
        "checklist": [
          "Site survey of layout & lighting",
          "Camera plan with privacy areas marked",
          "Itemized quote for every camera",
          "24/7 remote support after handover"
        ]
      }
    },
    {
      "type": "why",
      "id": "of-why",
      "head": {
        "tag": "Why GS IT",
        "heading": "Why Choose GS IT for\n Office Camera Installation?",
        "highlightLast": 3,
        "intro": {
          "text": "After an initial consultation, we create a customized surveillance plan and implement it for maximum coverage."
        }
      },
      "items": [
        {
          "icon": {
            "src": "/assets/images/cctv-office/why-sira-certified-installation.png",
            "width": 88,
            "height": 68
          },
          "title": "SIRA-approved installation",
          "text": {
            "text": "Our office CCTV is designed to meet SIRA requirements wherever they apply in Dubai."
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-office/why-customized-system-design.png",
            "width": 107,
            "height": 68
          },
          "title": "Customized system design",
          "text": {
            "text": "Each system is built around your office layout, so it supports daily operations instead of getting in the way."
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-office/why-cost-effective-security.png",
            "width": 93,
            "height": 68
          },
          "title": "Cost-effective security",
          "text": {
            "text": "Balanced planning means you invest in the coverage you need, without unnecessary spend."
          }
        },
        {
          "icon": {
            "src": "/assets/images/cctv-office/why-trusted-installation-support.png",
            "width": 92,
            "height": 68
          },
          "title": "Trusted installation & support",
          "text": {
            "text": "Careful installation by our technical team, with onsite and 24/7 remote maintenance afterwards."
          }
        }
      ]
    },
    {
      "type": "related",
      "id": "of-related",
      "head": {
        "tag": "Related services",
        "heading": "Related\n Services",
        "highlightLast": 1,
        "intro": {
          "text": "Other GS IT services that office projects often need."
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
          "image": "/assets/images/cctv-env/cctv-install-new-page-ss10.jpg",
          "alt": "Commercial office towers",
          "title": "Commercial buildings",
          "text": "Lobbies, lifts and car parks across floors.",
          "href": "/commercial-building-cctv-surveillance-system"
        },
        {
          "image": "/assets/images/cctv-env/warehouse-sv2-imgs-ss14.jpg",
          "alt": "Network cabinet with blue patch cables",
          "title": "CCTV cabling",
          "text": "Neat cable runs through ceilings and risers.",
          "href": "/cctv-cabling"
        },
        {
          "image": "/assets/images/cctv-env/cctv-install-new-page-ss14.jpg",
          "alt": "Supermarket aisle with shelves",
          "title": "Retail store CCTV",
          "text": "Entrances, checkouts and stockrooms.",
          "href": "/retail-store-cctv-solutions-dubai"
        }
      ]
    }
  ],
  "faq": {
    "tag": "FAQs",
    "heading": "Office CCTV\n Questions",
    "highlightLast": 1,
    "subhead": "",
    "contact": true,
    "faqData": [
      {
        "question": "What type of CCTV system is best for the office?",
        "answer": "It depends on the size of the office, how many cameras you need, the level of security required and your budget. Most offices combine dome cameras at entrances, a wide-angle fisheye over open floors and fixed cameras on server rooms. We confirm the right mix with a site survey before recommending a system."
      },
      {
        "question": "Why should I install office security cameras?",
        "answer": "Office CCTV protects sensitive data and assets, prevents unauthorized access and gives real-time monitoring. Recorded footage supports investigations and dispute resolution, and visible cameras encourage responsible behavior. With cloud storage, alerts and access control integration, it also improves overall workplace security."
      },
      {
        "question": "Do office video surveillance systems include audio recording?",
        "answer": "Some office cameras can record audio, which can help at reception desks. Recording sound raises legal and privacy issues, so we only enable it where you have a clear need and the regulations allow it, and we never record inside meeting rooms by default."
      },
      {
        "question": "How does GS IT ensure maximum CCTV coverage in an office?",
        "answer": "Through a detailed site survey. Our team studies lighting, blind spots and high-risk areas, then chooses each camera by field of view and room size. Common areas, server rooms and entrances get full visibility, with night vision and mobile access for round-the-clock monitoring."
      },
      {
        "question": "How much does it cost to install wireless office security cameras?",
        "answer": "Cost depends on the size and complexity of the system: the number and type of cameras, storage choices and installation conditions. Wireless cameras can reduce cabling work in some offices. After a site survey, GS IT provides an itemized quotation for wired, wireless or mixed systems."
      },
      {
        "question": "Is it difficult to maintain an office surveillance system?",
        "answer": "No. Modern office CCTV needs little more than occasional cleaning and software updates. Our maintenance packages add periodic performance checks, troubleshooting and 24/7 remote assistance, so uptime and recording are tracked throughout the year."
      },
      {
        "question": "Is a permit necessary for office CCTV installation?",
        "answer": "Sometimes. Offices in regulated buildings may need SIRA approval, and every installation must follow Dubai’s privacy rules, especially for features like audio recording or remote access. We assess your setup and guide you through each regulatory step before installation."
      },
      {
        "question": "How can a user access the footage from a CCTV camera in office remotely?",
        "answer": "Through a secure mobile app or web interface. Authorized users can watch live video, review recordings and manage the system from a phone or tablet, which is useful for managers and owners who are away from the office."
      },
      {
        "question": "Do I need a SIRA-certified CCTV in office?",
        "answer": "It depends on your office type. Multi-story commercial buildings, business centers and offices within important complexes must operate SIRA-compliant CCTV in Dubai. Requirements vary with building size, location and the activities carried out. See our SIRA CCTV services."
      },
      {
        "question": "How do I choose the right office security camera system for a small or large office?",
        "answer": "A small office system should cover key areas simply, with clear video, easy use and stable recording. Larger offices need an enterprise system with centralized control and room to scale across floors and branches. We size the system to your office during the survey."
      },
      {
        "question": "Our building already has CCTV. Do we still need our own?",
        "answer": "Usually, yes. Building systems typically cover lobbies, lifts and car parks, not the inside of your office. Your own system covers your entrance, workspace, server room and storage, under your control. We plan it around the building’s cameras so there are no gaps at your door."
      }
    ]
  },
  "consult": {
    "id": "of-quote",
    "tag": "Free consultation",
    "heading": "Want to Deter Security Threats\n at Your Office?",
    "highlightLast": 3,
    "text": "Contact GS IT for customized protection. We’ll review your office and recommend the right CCTV solution.",
    "image": "/assets/images/cctv-office/office-cctv-installation-dubai-hero.webp",
    "steps": [
      {
        "title": "Tell us about your office",
        "text": "Size, floors, team and any existing cameras."
      },
      {
        "title": "Site survey",
        "text": "We check layout, lighting and high-risk areas."
      },
      {
        "title": "Camera plan & quote",
        "text": "Every camera and privacy area on your plan, with an itemized price."
      }
    ],
    "form": {
      "title": "Get a Free Office CCTV Consultation",
      "sub": "We survey your office, then send a camera plan with privacy areas marked and an itemized quote.",
      "companyPlaceholder": "Company name",
      "serviceLabel": "What do you need?",
      "services": [
        {
          "value": "New office CCTV system",
          "label": "New office CCTV system"
        },
        {
          "value": "Office CCTV with access control",
          "label": "CCTV with access control"
        },
        {
          "value": "Upgrade existing office CCTV",
          "label": "Upgrade existing system"
        },
        {
          "value": "SIRA-compliant office CCTV",
          "label": "SIRA-compliant office CCTV"
        },
        {
          "value": "Office CCTV maintenance or AMC",
          "label": "Maintenance or AMC"
        },
        {
          "value": "Other",
          "label": "Other"
        }
      ],
      "messageLabel": "Tell us about your office",
      "messagePlaceholder": "Office in Business Bay, one floor, reception, 40 desks & a server room…",
      "submitText": "Get a Free Consultation",
      "doneText": "Thanks. We have received your request and will be in touch shortly."
    }
  }
};
