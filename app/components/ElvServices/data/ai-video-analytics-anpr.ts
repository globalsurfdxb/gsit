// Generated word for word from the design handoff (ai-40-ganesh-gsit-elv-surveillance-handoff/pages/ai-video-analytics-anpr.html).
import type { ElvPage } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { ELV_ROUTES as ROUTES, ROBOTS, callbackFields } from "./shared";

import { BUSINESS_ID } from "@/app/components/common/businessSchema";
const IMG = "/assets/images/ai-video-analytics-anpr";
const TITLE = "AI Video Analytics & ANPR Cameras Dubai | GS IT";
const DESCRIPTION = "AI video analytics & ANPR cameras in Dubai: number plate recognition, intrusion alerts, people counting & forensic search on your CCTV. Book a site survey.";
const HERO_ALT = "AI video analytics labelling each pedestrian, bag and cyclist in a city plaza";
const KICKER = "Surveillance";
// Share title & description from the SEO handoff (og: and twitter:)
const SHARE_TITLE = "Intelligent CCTV Analytics & Number Plate Recognition | GS IT";
const SHARE_DESCRIPTION = "Turn CCTV footage into actionable insights with GS IT's AI video analytics, ANPR, intrusion detection and intelligent vehicle monitoring solutions in Dubai.";

export const aiVideoAnalyticsAnpr: ElvPage = {
  slug: "ai-video-analytics-anpr",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogTitle: SHARE_TITLE,
    ogDescription: SHARE_DESCRIPTION,
    ogUrl: `${CANONICAL_SITE}/ai-video-analytics-anpr`,
    image: `${IMG}/ai-video-analytics-anpr-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: "image/jpeg",
    imageAlt: HERO_ALT,
    twitterTitle: SHARE_TITLE,
    twitterDescription: SHARE_DESCRIPTION,
  },
  hero: {
    tag: "AI Video Analytics & ANPR · Dubai, UAE · Since 2013",
    heading: "AI Video Analytics\n& ANPR Cameras in Dubai",
    highlightLast: 5,
    description:
      "GS IT deploys AI video analytics and number plate recognition that turn your CCTV into alerts and searchable records, for businesses across the UAE.",
    buttons: [
      { text: "Book a Site Survey", href: "#quote", outline: false },
      { text: "View Solutions", href: "#solutions", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years in UAE IT Deployment" },
      { value: "1 Team", desc: "CCTV, Network & Analytics" },
      { value: "End-to-End", desc: "Survey, Design & Installation" },
    ],
    image: { src: `${IMG}/ai-hero.webp`, alt: HERO_ALT, width: 1536, height: 1024 },
  },
  sections: [
    {
      id: "overview",
      type: "overview",
      head: { tag: "Overview", heading: "What AI Video Analytics & ANPR\nAdd to Your CCTV", highlightLast: 4, subhead: "" },
      paragraphs: [
        "AI video analytics is software that watches camera feeds and flags defined events, such as a person in a restricted zone, a vehicle in the wrong lane or a crowd forming. ANPR, or automatic number plate recognition, is one such analytic: a camera reads each vehicle’s plate and checks it against your lists.",
        "GS IT surveys your camera positions and use cases, selects edge cameras or server-based analytics, and sets up rules, zones and plate lists. We tune detection with your security team, connect alerts to your control room and access control, and hand over tested settings.",
      ],
      image: { src: `${IMG}/ai-overview.webp`, alt: "AI video analytics detecting vehicles on a busy road at dusk", width: 1114, height: 627 },
    },
    {
      id: "risks",
      type: "risks",
      head: {
        tag: "Why it matters",
        heading: "Where Recording-Only CCTV\nFalls Short",
        highlightLast: 2,
        subhead: "Cameras record everything, but without analytics someone still has to watch or search it.",
      },
      items: [
        { title: "Operators Facing Forty Screens", text: "Nobody can watch every feed, so most incidents are found later by scrolling through recordings." },
        { title: "Hours Lost Searching Footage", text: "Finding one white pickup across a full day of recordings can take an operator most of a shift." },
        { title: "Plates Logged by Hand", text: "Gate staff copy plate numbers into a book, and a single typo makes the record useless later." },
        { title: "Motion Alarms Nobody Trusts", text: "Basic motion detection triggers on shadows, dust, palm fronds and headlights until staff ignore it." },
        { title: "Tailgating at Vehicle Barriers", text: "A second car follows an approved one through the barrier, and nothing records that it happened." },
        { title: "Car Parks Without Occupancy Data", text: "Without counts, you can’t tell when bays run out or how long each vehicle stays." },
      ],
    },
    {
      id: "fundamentals",
      type: "fundamentals",
      head: {
        tag: "Fundamentals",
        heading: "What Decides How Well\nAnalytics & ANPR Work",
        highlightLast: 4,
        subhead: "Results depend more on camera placement and setup than on the software brand.",
      },
      groups: [
        {
          title: "What Decides ANPR Accuracy",
          kind: "numbered",
          items: [
            { title: "Camera Angle", text: "Plates read best when the camera faces the lane at a shallow angle, not from high above." },
            { title: "Distance & Zoom", text: "Each plate needs enough pixels across its width for the engine to separate every character." },
            { title: "Shutter Speed", text: "Moving vehicles blur at slow shutter speeds, so ANPR cameras use fast shutters with infrared lighting." },
            { title: "Plate Condition", text: "Dirty, damaged or covered plates cause misreads no matter which software reads them." },
            { title: "UAE Plate Formats", text: "Each emirate uses its own layouts, colors and category codes, so the engine must support UAE plates." },
          ],
        },
        {
          title: "Where the Analytics Run",
          kind: "cards",
          items: [
            { icon: "<path d=\"M3 7h11l3 2v4l-3 2H3z\"/><path d=\"M17 11h4M6 15v4\"/>", title: "In the Camera (Edge)", text: "Cameras with built-in analytics handle intrusion and line-crossing rules, sending alerts instead of constant video." },
            { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"14\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 17.5h.01\"/>", title: "On a Server", text: "A server in your comms room handles ANPR on several lanes, footage search and larger camera counts." },
            { icon: "<path d=\"M4 20h16\"/><path d=\"M6 16l9-9 3 3-9 9H6z\"/>", title: "Decided During Design", text: "We choose where the analytics run based on your camera count, use cases and network capacity." },
          ],
        },
      ],
    },
    {
      id: "solutions",
      type: "solutions",
      head: {
        tag: "Our solutions",
        heading: "AI Video Analytics & ANPR\nSolutions for UAE Sites",
        highlightLast: 4,
        subhead: "We match each analytic to an event you need caught, then size cameras and licenses to it.",
      },
      groups: [
        {
          items: [
            { icon: "<path d=\"M3 21V9h3v12M6 11h15v3H6\"/><path d=\"M9 11l3 3M13 11l3 3M17 11l3 3\"/>", title: "ANPR for Gate Access", text: "Approved plates lift the barrier automatically, while unknown plates hold at the gate for a guard check." },
            { icon: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M9 17V7h4a3 3 0 0 1 0 6H9\"/>", title: "Parking Entry & Exit Tracking", text: "ANPR cameras log detected vehicle entry and exit times, feeding parking charges and overstay reports." },
            { icon: "<path d=\"M4 21V6l2-2 2 2v15M11 21V6l2-2 2 2v15M18 21V6l2-2 2 2v15M2 10h20M2 16h20\"/>", title: "Perimeter Intrusion Detection", text: "Rules flag a person or vehicle crossing a fence line or entering a restricted zone after hours." },
            { icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/>", title: "Forensic Video Search", text: "Operators search recordings by object type, color or plate instead of scrolling through hours of footage." },
            { icon: "<circle cx=\"7\" cy=\"7\" r=\"2.5\"/><circle cx=\"17\" cy=\"7\" r=\"2.5\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M3 20a4 4 0 0 1 8 0M13 20a4 4 0 0 1 8 0\"/>", title: "People Counting & Occupancy", text: "Entrance cameras count people in and out, giving live occupancy for retail floors, malls or offices." },
            { icon: "<circle cx=\"6\" cy=\"8\" r=\"2\"/><circle cx=\"12\" cy=\"7\" r=\"2\"/><circle cx=\"18\" cy=\"8\" r=\"2\"/><path d=\"M2 18a4 4 0 0 1 8 0M8 17a4 4 0 0 1 8 0M14 18a4 4 0 0 1 8 0\"/>", title: "Crowd & Queue Alerts", text: "Alerts fire when people gather beyond a set number in a lobby, queue area or exit route." },
            { icon: "<path d=\"M5 8h14l-1 13H6z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/>", title: "Loitering & Left-Object Alerts", text: "The system flags someone lingering near an entrance, or a bag left behind in a public area." },
            { icon: "<path d=\"M3 17h18v2H3z\"/><path d=\"M5 17a7 7 0 0 1 14 0\"/><path d=\"M10 10V6h4v4\"/>", title: "PPE Detection on Work Sites", text: "Cameras on industrial sites can flag missing helmets or vests inside defined work zones." },
            { icon: "<path d=\"M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"11\" r=\"4\"/><path d=\"M8 19a5 5 0 0 1 8 0\"/>", title: "Face Matching for Restricted Rooms", text: "Matching against an enrolled staff list can support entry to sensitive rooms, after a data protection review." },
          ],
        },
      ],
    },
    {
      id: "features",
      type: "features",
      head: {
        tag: "Core capabilities",
        heading: "How the Analytics\nDecide What Matters",
        highlightLast: 3,
        subhead: "Each capability below cuts the footage your team must watch and the alerts they must check.",
      },
      items: [
        { icon: "<path d=\"M12 3l9 5-9 5-9-5z\"/><path d=\"M3 13l9 5 9-5\"/>", title: "Object Classification", text: "The analytics tell people, cars, trucks and bikes apart, so each rule fires only for chosen objects." },
        { icon: "<rect x=\"2\" y=\"7\" width=\"20\" height=\"10\" rx=\"2\"/><path d=\"M6 10v4M9 10h2v4M14 10h3M14 12h2M14 14h3\"/>", title: "Arabic & Latin Plate Reading", text: "ANPR engines that support UAE plates read the emirate, category code and number together." },
        { icon: "<path d=\"M9 6h12M9 12h12M9 18h12\"/><path d=\"M4 6h.01M4 12h.01M4 18h.01\"/>", title: "Allowlists & Watchlists", text: "A plate or event on your lists can open the barrier, raise an alert or simply log the entry." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", title: "Zone & Schedule Rules", text: "Each rule runs on its own drawn zone and time window, such as a loading bay after 10 PM." },
        { icon: "<path d=\"M3 7h11l3 2v4l-3 2H3z\"/><path d=\"M17 11h4M6 15v4\"/>", title: "Edge Processing", text: "Cameras with on-board analytics send alerts instead of constant video, cutting server and bandwidth load." },
        { icon: "<path d=\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>", title: "Alerts With Video Clips", text: "Events reach your VMS, a mobile app or email with a short clip, so operators verify in seconds." },
        { icon: "<path d=\"M3 21V9h3v12M6 11h15v3H6\"/><path d=\"M9 11l3 3M13 11l3 3M17 11l3 3\"/>", title: "Barrier & Parking Integration", text: "ANPR results open barriers and post entry times to your parking or access control software." },
      ],
      cta: {
        icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/>",
        title: "Find out what your cameras could catch",
        link: { text: "Book a footage test", href: "#quote" },
      },
    },
    {
      id: "industries",
      type: "industries",
      head: {
        tag: "Industries we serve",
        heading: "Where AI Video Analytics\n& ANPR Fit",
        highlightLast: 3,
        subhead: "The value comes from sites with vehicle gates, large perimeters or more cameras than operators.",
      },
      items: [
        {
          image: { src: `${IMG}/ai-ind-residential-communities-villa-compounds.webp`, alt: "Gate barrier with an ANPR camera as a car approaches", width: 1000, height: 537 },
          icon: "<path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v11h14V10M10 21v-6h4v6\"/>",
          title: "Residential Communities & Villa Compounds",
          text: "Resident plates open the gate, while visitor vehicles are logged and held for security approval.",
        },
        {
          image: { src: `${IMG}/ai-ind-commercial-towers-car-parks.webp`, alt: "ANPR visualization showing vehicle detection and number plate details", width: 1000, height: 537 },
          icon: "<path d=\"M3 21h18M5 21V5h6v16M13 21V9h6v12M7.5 9h1M7.5 13h1M15.5 13h1M15.5 17h1\"/>",
          title: "Commercial Towers & Car Parks",
          text: "ANPR handles tenant parking, and people counting shows lobby and floor occupancy by hour.",
        },
        {
          image: { src: `${IMG}/ai-ind-logistics-yards-warehouses.webp`, alt: "Warehouse aisle with analytics tagging workers without helmets and a visitor", width: 1000, height: 669 },
          icon: "<path d=\"M2 6h12v10H2zM14 10h4l3 3v3h-7\"/><circle cx=\"6\" cy=\"18\" r=\"2\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/>",
          title: "Logistics Yards & Warehouses",
          text: "Truck plates are logged at the gate, and perimeter rules watch fences and yards overnight.",
        },
        {
          image: { src: `${IMG}/ai-ind-malls-retail.webp`, alt: "Overhead camera counting shoppers entering and leaving a store", width: 1000, height: 558 },
          icon: "<path d=\"M5 8h14l-1 13H6z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/>",
          title: "Malls & Retail",
          text: "Footfall counts by entrance and hour help plan staffing, cleaning and tenant reporting.",
        },
        {
          image: { src: `${IMG}/ai-ind-industrial-energy-sites.webp`, alt: "Construction site analytics detecting helmets and high-visibility vests", width: 1000, height: 554 },
          icon: "<path d=\"M3 21V10l5 3V10l5 3V10l5 3V4h3v17z\"/>",
          title: "Industrial & Energy Sites",
          text: "Perimeter intrusion and PPE detection cover large areas that guards cannot patrol continuously.",
        },
        {
          image: { src: `${IMG}/ai-ind-hotels-hospitality.webp`, alt: "Hotel reception staff with face detection boxes", width: 1000, height: 521 },
          icon: "<path d=\"M3 21V7M21 21v-6H3M3 11h7a3 3 0 0 1 3 3v1\"/><circle cx=\"7\" cy=\"9\" r=\"0\"/>",
          title: "Hotels & Hospitality",
          text: "Valet and guest parking use ANPR, while crowd alerts cover lobbies, ballrooms and event exits.",
        },
      ],
    },
    {
      id: "ac-steps",
      type: "steps",
      head: {
        tag: "How we deploy",
        heading: "From Footage Test\nto Tuned Alerts",
        highlightLast: 3,
        subhead: "We test analytics on recordings from your own site before any camera or license is bought.",
      },
      items: [
        { title: "Assess", text: "We review camera positions, lighting and the events you need caught, and test sample footage before any purchase." },
        { title: "Design", text: "We choose edge or server analytics, set ANPR angles and distances, and size the server and storage." },
        { title: "Install", text: "Technicians mount cameras, run cabling, add infrared lighting where needed and set up the analytics server." },
        { title: "Tune", text: "We draw zones, set rules and run them on live footage until false alarms drop to an agreed level." },
        { title: "Handover", text: "Operators get training on alerts and search, with documented rules, plate lists and settings." },
        { title: "Support", text: "AMC visits re-tune rules after layout changes and clean lenses exposed to dust and summer heat." },
      ],
    },
    {
      id: "why",
      type: "why",
      head: {
        tag: "Why choose us",
        heading: "How GS IT Runs\nan Analytics Project",
        highlightLast: 3,
        subhead: "Each point below is a step you can see in the project, not a claim about results.",
      },
      items: [
        { icon: "<path d=\"M9 6h12M9 12h12M9 18h12\"/><path d=\"M4 6h.01M4 12h.01M4 18h.01\"/>", title: "Use Cases Agreed Before Cameras", text: "We list the exact events to detect first, then choose cameras and analytics that can catch them." },
        { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m10 9 5 3-5 3z\"/>", title: "Tested on Your Own Footage", text: "Analytics get trialed against recordings from your site before you commit to any licenses." },
        { icon: "<path d=\"M3 7h11l3 2v4l-3 2H3z\"/><path d=\"M17 11h4M6 15v4\"/>", title: "ANPR Cameras Placed by Angle", text: "Plate cameras are positioned for angle, distance and vehicle speed, the main drivers of read accuracy." },
        { icon: "<path d=\"M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9v4M12 17h.01\"/>", title: "Straight Talk on False Alarms", text: "We tell you which rules will trigger on dust, rain or headlights, and tune them before go-live." },
        { icon: "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7.5V12M5 16.5v-3h14v3\"/>", title: "Same Team as Your CCTV & Network", text: "The engineers who run your camera network also configure the analytics servers and VLANs." },
      ],
      highlight: {
        value: `${portfolioData.years}+`,
        title: `${portfolioData.years}+ Years in UAE IT Deployment`,
        text: "Our team has deployed networks, CCTV and security systems for UAE businesses since 2013.",
      },
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Related services",
        heading: "More in\nSurveillance",
        highlightLast: 1,
        subhead: "Other systems in the same part of our ELV & Surveillance range.",
      },
      items: [
        { kicker: KICKER, title: "CCTV Installation", text: "Camera design, installation & maintenance for UAE sites.", href: ROUTES.cctv },
        { kicker: KICKER, title: "SIRA CCTV Solutions", text: "SIRA-compliant CCTV for regulated Dubai premises.", href: "/sira-approved-cctv-company-dubai" },
        { kicker: KICKER, title: "CCTV AMC", text: "Preventive maintenance & fault response for CCTV.", href: ROUTES.cctvAmc },
      ],
    },
    {
      id: "quote",
      type: "callback",
      image: `${IMG}/ai-hero.webp`,
      imageRatio: 0.667,
      heading: "Find Out What\nYour Cameras Could Catch",
      highlightLast: 4,
      text: "Tell us about your gates, perimeter and existing cameras, and we’ll test analytics on your own footage first.",
      ticks: ["Footage Test Before Any Quote", "Cameras Placed for Real Read Rates", "Rules Tuned on Your Site", "AMC Support After Handover"],
      // Hidden: the form beside this section is the only action
      // buttons: [
      //   { text: "Book a Site Survey", href: "#quote" },
      //   { text: "See How We Deploy", href: "#ac-steps" },
      // ],
      form: {
        title: "Request a Call Back",
        subtitle: "Share a few details about your site and cameras, and an engineer will plan your footage test.",
        submitText: "Request Call Back",
        fields: callbackFields([
          "ANPR for gate access",
          "Parking entry & exit tracking",
          "Perimeter intrusion detection",
          "Forensic video search",
          "People counting & occupancy",
          "Analytics on existing CCTV",
          "Analytics & ANPR AMC",
          "Other",
        ]),
      },
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "AI Video Analytics & ANPR\nQuestions We Hear Most",
        highlightLast: 4,
        subhead: "Answers on accuracy, existing cameras, privacy rules and support after go-live.",
      },
      items: [
        {
          question: "What is AI video analytics?",
          answer: "AI video analytics is software that analyzes camera footage to detect and classify people, vehicles and events, then raises alerts or makes the footage searchable. It runs either inside cameras, known as edge analytics, or on a server that processes feeds from many cameras. It works best for clearly defined events, such as a person entering a zone, rather than judging intent.",
        },
        {
          question: "How accurate is ANPR on UAE number plates?",
          answer: "Most ANPR accuracy depends on camera placement more than on software: angle, distance, shutter speed and lighting decide most read failures. UAE plates vary by emirate, category, color and character set, so the ANPR engine must support UAE formats. Dirty or damaged plates, and vehicles moving faster than the camera is set for, still cause misreads. We measure read rates on your lanes during commissioning and agree the target with you.",
        },
        {
          question: "Can AI analytics work with our existing CCTV cameras?",
          answer: "It can, if your existing cameras stream over ONVIF or RTSP at a resolution and frame rate the analytics server accepts. Older analog or low-resolution cameras usually handle basic intrusion rules but not ANPR or face matching. We test sample streams from your cameras before recommending any license.",
        },
        {
          question: "How much does an ANPR or video analytics system cost?",
          answer: "Most of the cost of an ANPR or video analytics system comes from the number of camera channels with analytics, the license type per channel, and where processing runs. ANPR lanes need dedicated cameras, often with infrared lighting, plus integration with your barrier or parking system. GS IT quotes after a site survey and a test on your footage.",
        },
        {
          question: "Does ANPR replace RFID tags or access cards at the vehicle gate?",
          answer: "It can, if read conditions at the gate are good and a guard handles the occasional misread. High-security or fast-moving lanes often combine ANPR with RFID windscreen tags, so both credentials must match before the barrier opens. We decide this per lane, based on traffic speed and how much a wrong entry would cost you.",
        },
        {
          question: "Does SIRA require video analytics or ANPR in Dubai?",
          answer: "It can, depending on your premises: the Security Industry Regulatory Agency (SIRA) sets camera and system requirements by facility type in its Preventive Systems Manual. Connection to SIRA’s Video Guard monitoring service is mandatory for specified sectors, and the VMS must be approved for it. We check the chapter for your premises during design, and confirm whether ANPR or specific analytics apply.",
        },
        {
          question: "How long does an AI video analytics deployment take?",
          answer: "The timeline for analytics projects on existing cameras is confirmed after the site survey, and the tuning period on live footage often takes longer than installation. New ANPR lanes add civil works, cabling and barrier integration. We agree the tuning period with you before handover.",
        },
        {
          question: "Edge or server-based analytics: which suits my site?",
          answer: "Edge analytics suits sites with a few cameras or limited bandwidth, because each camera processes its own video. Server-based analytics suits larger estates that need forensic search across many feeds, ANPR on several lanes, or heavier rules. Many sites combine both: edge for basic intrusion, and a server for ANPR and search.",
        },
        {
          question: "Do you support AI video analytics & ANPR after installation?",
          answer: "Yes, GS IT supports analytics and ANPR systems after handover under an Annual Maintenance Contract (AMC). The AMC covers rule re-tuning after layout changes, plate list updates, license and firmware updates, and lens cleaning on outdoor cameras. Analytics license renewals are billed separately where the vendor charges yearly. Response times are set in the contract.",
        },
      ],
    },
  ],
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      alternateName: "GS IT (Global Surf IT Infrastructure)",
      slogan: "One Partner. Every Layer of Your IT.",
      description: "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
      url: `${SITE}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/logo.svg`,
        width: 136,
        height: 41
      },
      image: `${SITE}/assets/images/logo.svg`,
      telephone: contactData.phone,
      email: "hello@gs-it.ae",
      address: {
        "@type": "PostalAddress",
        streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        postalCode: "13653",
        addressCountry: "AE"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 25.117789,
        longitude: 55.390675
      },
      hasMap: "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
          ],
          opens: "08:30",
          closes: "17:30"
        }
      ],
      areaServed: [
        {
          "@type": "City",
          name: "Dubai"
        },
        {
          "@type": "Country",
          name: "United Arab Emirates"
        }
      ],
      sameAs: [
        "https://twitter.com/gsituae",
        "https://www.facebook.com/gsituae/",
        "https://www.linkedin.com/company/gsituae/",
        "https://www.instagram.com/gsituae/"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/ai-video-analytics-anpr#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE}/`
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "CCTV Solutions",
          item: `${SITE}/cctv-solutions`
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Video Analytics & ANPR",
          item: `${SITE}/ai-video-analytics-anpr`
        }
      ]
    },
    // WebSite, WebPage & Service from the SEO handoff, as one @graph
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${CANONICAL_SITE}/#website`,
          url: `${CANONICAL_SITE}/`,
          name: "GS IT",
          inLanguage: "en-US",
          publisher: {
            "@id": `${CANONICAL_SITE}/#organization`
          }
        },
        {
          "@type": "WebPage",
          "@id": `${CANONICAL_SITE}/ai-video-analytics-anpr#webpage`,
          url: `${CANONICAL_SITE}/ai-video-analytics-anpr`,
          name: "AI Video Analytics & ANPR Cameras Dubai | GS IT",
          description: "AI video analytics & ANPR cameras in Dubai: number plate recognition, intrusion alerts, people counting & forensic search on your CCTV. Book a site survey.",
          inLanguage: "en-US",
          isPartOf: {
            "@id": `${CANONICAL_SITE}/#website`
          },
          publisher: {
            "@id": `${CANONICAL_SITE}/#organization`
          },
          about: {
            "@id": `${CANONICAL_SITE}/ai-video-analytics-anpr#service`
          },
          mainEntity: {
            "@id": `${CANONICAL_SITE}/ai-video-analytics-anpr#service`
          },
          primaryImageOfPage: {
            "@type": "ImageObject",
            "@id": `${CANONICAL_SITE}/ai-video-analytics-anpr#primaryimage`,
            url: `${SITE}/assets/images/ai-video-analytics-anpr/ai-video-analytics-anpr-og.jpg`,
            caption: "AI video analytics labelling each pedestrian, bag and cyclist in a city plaza"
          }
        },
        {
          "@type": "Service",
          "@id": `${CANONICAL_SITE}/ai-video-analytics-anpr#service`,
          name: "AI Video Analytics & ANPR Cameras in Dubai",
          serviceType: "AI Video Analytics & Automatic Number Plate Recognition (ANPR)",
          description: "GS IT deploys AI video analytics and number plate recognition that turn your CCTV into alerts and searchable records, for businesses across the UAE.",
          url: `${CANONICAL_SITE}/ai-video-analytics-anpr`,
          image: `${SITE}/assets/images/ai-video-analytics-anpr/ai-video-analytics-anpr-og.jpg`,
          mainEntityOfPage: {
            "@id": `${CANONICAL_SITE}/ai-video-analytics-anpr#webpage`
          },
          provider: {
            "@id": `${CANONICAL_SITE}/#organization`
          },
          areaServed: {
            "@type": "Country",
            name: "United Arab Emirates"
          },
          isRelatedTo: [
            {
              "@type": "Service",
              name: "CCTV Installation",
              url: `${CANONICAL_SITE}/cctv-solutions`
            },
            {
              "@type": "Service",
              name: "SIRA CCTV Solutions",
              url: `${CANONICAL_SITE}/sira-approved-cctv-company-dubai`
            },
            {
              "@type": "Service",
              name: "CCTV AMC",
              url: `${CANONICAL_SITE}/cctv-amc-services-dubai`
            },
            {
              "@type": "Service",
              name: "Access Control Systems",
              url: `${CANONICAL_SITE}/access-control-systems`
            }
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "AI Video Analytics & ANPR Solutions for UAE Sites",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "ANPR for Gate Access",
                  description: "Approved plates lift the barrier automatically, while unknown plates hold at the gate for a guard check."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Parking Entry & Exit Tracking",
                  description: "ANPR cameras log detected vehicle entry and exit times, feeding parking charges and overstay reports."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Perimeter Intrusion Detection",
                  description: "Rules flag a person or vehicle crossing a fence line or entering a restricted zone after hours."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Forensic Video Search",
                  description: "Operators search recordings by object type, color or plate instead of scrolling through hours of footage."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "People Counting & Occupancy",
                  description: "Entrance cameras count people in and out, giving live occupancy for retail floors, malls or offices."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Crowd & Queue Alerts",
                  description: "Alerts fire when people gather beyond a set number in a lobby, queue area or exit route."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Loitering & Left-Object Alerts",
                  description: "The system flags someone lingering near an entrance, or a bag left behind in a public area."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "PPE Detection on Work Sites",
                  description: "Cameras on industrial sites can flag missing helmets or vests inside defined work zones."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Face Matching for Restricted Rooms",
                  description: "Matching against an enrolled staff list can support entry to sensitive rooms, after a data protection review."
                }
              }
            ]
          }
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${CANONICAL_SITE}/ai-video-analytics-anpr#faq`,
      url: `${CANONICAL_SITE}/ai-video-analytics-anpr`,
      isPartOf: {
        "@id": `${CANONICAL_SITE}/ai-video-analytics-anpr#webpage`
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "What is AI video analytics?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "AI video analytics is software that analyzes camera footage to detect and classify people, vehicles and events, then raises alerts or makes the footage searchable. It runs either inside cameras, known as edge analytics, or on a server that processes feeds from many cameras. It works best for clearly defined events, such as a person entering a zone, rather than judging intent."
          }
        },
        {
          "@type": "Question",
          name: "How accurate is ANPR on UAE number plates?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most ANPR accuracy depends on camera placement more than on software: angle, distance, shutter speed and lighting decide most read failures. UAE plates vary by emirate, category, color and character set, so the ANPR engine must support UAE formats. Dirty or damaged plates, and vehicles moving faster than the camera is set for, still cause misreads. We measure read rates on your lanes during commissioning and agree the target with you."
          }
        },
        {
          "@type": "Question",
          name: "Can AI analytics work with our existing CCTV cameras?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It can, if your existing cameras stream over ONVIF or RTSP at a resolution and frame rate the analytics server accepts. Older analog or low-resolution cameras usually handle basic intrusion rules but not ANPR or face matching. We test sample streams from your cameras before recommending any license."
          }
        },
        {
          "@type": "Question",
          name: "How much does an ANPR or video analytics system cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most of the cost of an ANPR or video analytics system comes from the number of camera channels with analytics, the license type per channel, and where processing runs. ANPR lanes need dedicated cameras, often with infrared lighting, plus integration with your barrier or parking system. GS IT quotes after a site survey and a test on your footage."
          }
        },
        {
          "@type": "Question",
          name: "Does ANPR replace RFID tags or access cards at the vehicle gate?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It can, if read conditions at the gate are good and a guard handles the occasional misread. High-security or fast-moving lanes often combine ANPR with RFID windscreen tags, so both credentials must match before the barrier opens. We decide this per lane, based on traffic speed and how much a wrong entry would cost you."
          }
        },
        {
          "@type": "Question",
          name: "Does SIRA require video analytics or ANPR in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It can, depending on your premises: the Security Industry Regulatory Agency (SIRA) sets camera and system requirements by facility type in its Preventive Systems Manual. Connection to SIRA’s Video Guard monitoring service is mandatory for specified sectors, and the VMS must be approved for it. We check the chapter for your premises during design, and confirm whether ANPR or specific analytics apply."
          }
        },
        {
          "@type": "Question",
          name: "How long does an AI video analytics deployment take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The timeline for analytics projects on existing cameras is confirmed after the site survey, and the tuning period on live footage often takes longer than installation. New ANPR lanes add civil works, cabling and barrier integration. We agree the tuning period with you before handover."
          }
        },
        {
          "@type": "Question",
          name: "Edge or server-based analytics: which suits my site?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Edge analytics suits sites with a few cameras or limited bandwidth, because each camera processes its own video. Server-based analytics suits larger estates that need forensic search across many feeds, ANPR on several lanes, or heavier rules. Many sites combine both: edge for basic intrusion, and a server for ANPR and search."
          }
        },
        {
          "@type": "Question",
          name: "Do you support AI video analytics & ANPR after installation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, GS IT supports analytics and ANPR systems after handover under an Annual Maintenance Contract (AMC). The AMC covers rule re-tuning after layout changes, plate list updates, license and firmware updates, and lens cleaning on outdoor cameras. Analytics license renewals are billed separately where the vendor charges yearly. Response times are set in the contract."
          }
        }
      ]
    }
  ],
};
