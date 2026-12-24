// Generated word for word from the design handoff (ai-40-ganesh-gsit-elv-surveillance-handoff/pages/ai-video-analytics-anpr.html).
import type { ElvPage } from "../types";
import { portfolioData } from "@/app/components/common/data";
import { ELV_ROUTES as ROUTES, callbackFields } from "./shared";
import { seo, jsonLd, HERO_ALT, IMG } from "./seo/seo-ai-video-analytics-anpr";

const KICKER = "";

export const aiVideoAnalyticsAnpr: ElvPage = {
  slug: "ai-video-analytics-anpr",
  seo,
  hero: {
    tag: "AI Video Analytics & ANPR · Dubai, UAE · Since 2013",
    heading: "AI Video Analytics\n& ANPR Cameras in Dubai",
    highlightLast: 5,
    description:
      "GS IT deploys AI video analytics and number plate recognition for businesses across the UAE, giving security teams timely alerts and searchable records from their CCTV footage.",
    buttons: [
      { text: "Explore our solutions", href: "#solutions", outline: false, hideUrl: true },
      { text: "Get a consultation", href: "#quote", outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years in UAE IT Deployment" },
      { value: "Integrated", desc: "CCTV, Network & Analytics" },
      { value: "End-to-End", desc: "Survey, Installation & Support" },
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
        "GS IT surveys your camera positions and use cases, selects edge cameras or server-based analytics, and sets up rules, zones and plate lists. After optimizing detection with your security team, we link alerts to your control room and access control system. The tested settings are documented for handover.",
      ],
      image: { src: `${IMG}/ai-overview.webp`, alt: "AI video analytics detecting vehicles on a busy road at dusk", width: 1114, height: 627 },
    },
    {
      id: "risks",
      type: "risks",
      head: {
        tag: "Why it matters",
        heading: "The Limits of\nRecording-Only CCTV",
        highlightLast: 2,
        subhead: "Standard CCTV captures footage, but identifying incidents still depends on staff manually monitoring feeds or searching recordings.",
      },
      items: [
        { title: "Too Many Screens to Monitor", text: "Operators cannot watch all feeds at once, and incidents are often found only after the event." },
        { title: "Hours Lost Searching Footage", text: "Finding one vehicle in a full day of recordings can take an operator several hours." },
        { title: "Plates Logged by Hand", text: "Gate staff write plate numbers by hand, and one error can make an entry difficult to trace." },
        { title: "Frequent False Motion Alarms", text: "Basic motion detection triggers on shadows, dust, palm fronds and headlights until staff ignore it." },
        { title: "Unnoticed Entry Behind Approved Vehicles", text: "A second car can follow an approved one through the barrier without raising an alert." },
        { title: "Car Parks Without Occupancy Data", text: "Without counts, you can’t tell when bays run out or how long each vehicle stays." },
      ],
    },
    {
      id: "fundamentals",
      type: "fundamentals",
      head: {
        tag: "Fundamentals",
        heading: "Getting Reliable Results\nFrom Analytics & ANPR",
        highlightLast: 4,
        subhead: "Results depend more on camera placement and setup than on the software brand.",
      },
      groups: [
        {
          title: "Factors Behind ANPR Accuracy",
          kind: "numbered",
          items: [
            { title: "Camera Angle", text: "Plates read best when the camera faces the lane at a shallow vertical and horizontal angle." },
            { title: "Distance & Zoom", text: "Each plate needs enough pixels across its width for the engine to separate every character." },
            { title: "Shutter Speed", text: "Fast shutter speeds and infrared lighting keep plates clear when vehicles are moving." },
            { title: "Plate Condition", text: "Dirty, damaged or covered plates cause misreads no matter which software reads them." },
            { title: "UAE Plate Formats", text: "Layouts, colors and category codes vary by emirate, and the engine must support UAE plates." },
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
        subhead: "We match each analytic to an event you need detected, then size cameras and licenses to it.",
      },
      groups: [
        {
          items: [
            { icon: "<path d=\"M3 21V9h3v12M6 11h15v3H6\"/><path d=\"M9 11l3 3M13 11l3 3M17 11l3 3\"/>", title: "ANPR for Gate Access", text: "Approved plates lift the barrier, unknown plates wait for a guard check, and tailgating vehicles raise an alert." },
            { icon: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M9 17V7h4a3 3 0 0 1 0 6H9\"/>", title: "Parking Entry & Exit Tracking", text: "ANPR cameras log detected vehicle entry and exit times, feeding parking charges and overstay reports." },
            { icon: "<path d=\"M4 21V6l2-2 2 2v15M11 21V6l2-2 2 2v15M18 21V6l2-2 2 2v15M2 10h20M2 16h20\"/>", title: "Perimeter Intrusion Detection", text: "Rules flag a person or vehicle crossing a fence line or entering a restricted zone after hours." },
            { icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/>", title: "Forensic Video Search", text: "Operators search recordings by object type, color or plate instead of scrolling through hours of footage." },
            { icon: "<circle cx=\"7\" cy=\"7\" r=\"2.5\"/><circle cx=\"17\" cy=\"7\" r=\"2.5\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M3 20a4 4 0 0 1 8 0M13 20a4 4 0 0 1 8 0\"/>", title: "People Counting & Occupancy", text: "Entrance cameras count people in and out, giving live occupancy for retail floors, malls or offices." },
            { icon: "<circle cx=\"6\" cy=\"8\" r=\"2\"/><circle cx=\"12\" cy=\"7\" r=\"2\"/><circle cx=\"18\" cy=\"8\" r=\"2\"/><path d=\"M2 18a4 4 0 0 1 8 0M8 17a4 4 0 0 1 8 0M14 18a4 4 0 0 1 8 0\"/>", title: "Crowd & Queue Alerts", text: "Alerts fire when people gather beyond a set number in a lobby, queue area or exit route." },
            { icon: "<path d=\"M5 8h14l-1 13H6z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/>", title: "Loitering & Left-Object Alerts", text: "The system flags someone lingering near an entrance, or a bag left behind in a public area." },
            { icon: "<path d=\"M3 17h18v2H3z\"/><path d=\"M5 17a7 7 0 0 1 14 0\"/><path d=\"M10 10V6h4v4\"/>", title: "PPE Detection on Work Sites", text: "Cameras on industrial sites can flag missing helmets or vests inside defined work zones." },
            { icon: "<path d=\"M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"11\" r=\"4\"/><path d=\"M8 19a5 5 0 0 1 8 0\"/>", title: "Face Matching for Restricted Rooms", text: "Matching against an enrolled staff list supports room entry, with consent and a data protection review." },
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
        subhead: "GS IT configures the analytics to detect selected objects, plates and activity, giving operators fewer unnecessary alerts to check.",
      },
      items: [
        { icon: "<path d=\"M12 3l9 5-9 5-9-5z\"/><path d=\"M3 13l9 5 9-5\"/>", title: "Object Classification", text: "The analytics distinguish people, cars, trucks and bikes, limiting alerts to chosen objects." },
        { icon: "<rect x=\"2\" y=\"7\" width=\"20\" height=\"10\" rx=\"2\"/><path d=\"M6 10v4M9 10h2v4M14 10h3M14 12h2M14 14h3\"/>", title: "Arabic & Latin Plate Reading", text: "Arabic and Latin characters are read together with the emirate and category code on UAE plates." },
        { icon: "<path d=\"M9 6h12M9 12h12M9 18h12\"/><path d=\"M4 6h.01M4 12h.01M4 18h.01\"/>", title: "Allowlist & Watchlist Matching", text: "Approved plates can allow barrier access, while watchlist matches alert your security team." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", title: "Zone & Schedule-Based Detection", text: "Each rule runs on its own drawn zone and time window, such as a loading bay after 10 PM." },
        { icon: "<path d=\"M7 16.5v-4l2.5-5h6.5l3 5 3 .8v3.2h-2M16 16.5h-4.5M7.5 16.5H7M9 12.5h9.5\"/><circle cx=\"9.5\" cy=\"16.5\" r=\"2\"/><circle cx=\"18\" cy=\"16.5\" r=\"2\"/><path d=\"M1.5 9.5h4M1.5 13h3M1.5 16.5h2\"/>", title: "Tailgating Detection", text: "The system identifies vehicles entering closely behind another without their own plate approval." },
        { icon: "<path d=\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>", title: "Event-Triggered Video Alerts", text: "Events reach your VMS, mobile app or email with a short clip for quick verification." },
        { icon: "<path d=\"M4 6h16M4 12h10M4 18h5\"/><path d=\"M18 19v-7M15.5 14.5l2.5-2.5 2.5 2.5\"/>", title: "Alert Prioritization", text: "Alarms are ranked by priority in the VMS, which helps operators address urgent events first." },
      ],
      cta: {
        icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/>",
        title: "Find out what your cameras could detect",
        link: { text: "Book a footage test", href: "#quote", hideUrl: true },
      },
    },
    {
      id: "industries",
      type: "industries",
      head: {
        tag: "Industries we serve",
        heading: "Where AI Video Analytics\n& ANPR Fit",
        highlightLast: 3,
        subhead: "Sites with vehicle gates, large perimeters or many cameras gain the most from automated detection.",
      },
      items: [
        {
          image: { src: `${IMG}/ai-ind-residential-communities-villa-compounds.webp`, alt: "Gate barrier with an ANPR camera as a car approaches", width: 1000, height: 537 },
          icon: "<path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v11h14V10M10 21v-6h4v6\"/>",
          title: "Residential Communities & Villa Compounds",
          text: "Resident plates open the gate, while security approves and logs visitor vehicles.",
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
          text: "Truck plates are logged at the gate, while PPE rules flag missing helmets in work areas.",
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
          title: "Industrial & Construction Sites",
          text: "Perimeter intrusion and PPE detection cover large areas that guards cannot patrol continuously.",
        },
        {
          image: { src: `${IMG}/ai-ind-hotels-hospitality.webp`, alt: "Hotel reception staff with face detection boxes", width: 1000, height: 521 },
          icon: "<path d=\"M3 21V7M21 21v-6H3M3 11h7a3 3 0 0 1 3 3v1\"/><circle cx=\"7\" cy=\"9\" r=\"0\"/>",
          title: "Hotels & Hospitality",
          text: "ANPR supports guest parking, while crowd alerts notify staff when a lobby or ballroom is overcrowded.",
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
        subhead: "Existing cameras are tested on real site footage before you purchase new equipment or licenses.",
      },
      items: [
        { title: "Site & Footage Assessment", text: "We review camera positions, lighting and target events, and test footage from existing cameras." },
        { title: "System Design", text: "We choose edge or server analytics, set ANPR angles and distances, and size the server and storage." },
        { title: "Installation", text: "Technicians mount cameras, run cabling, add infrared lighting where needed and set up the analytics server." },
        { title: "Rule Tuning", text: "We draw zones, set rules and run them on live footage until false alarms drop to an agreed level." },
        { title: "Training & Handover", text: "Operators get training on alerts and search, with documented rules, plate lists and settings." },
        { title: "Ongoing Support", text: "AMC visits re-tune rules after layout changes and clean lenses exposed to dust and summer heat." },
      ],
    },
    {
      id: "why",
      type: "why",
      head: {
        tag: "Why choose us",
        heading: "How GS IT Runs\nan Analytics Project",
        highlightLast: 3,
        subhead: "Clear requirements, early testing and careful tuning guide the project before go-live.",
      },
      items: [
        { icon: "<path d=\"M9 6h12M9 12h12M9 18h12\"/><path d=\"M4 6h.01M4 12h.01M4 18h.01\"/>", title: "Use Cases Agreed Before Cameras", text: "We list the events to detect first, which guides the choice of cameras and analytics." },
        { icon: "<path d=\"M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>", title: "SIRA Requirements Checked Early", text: "We confirm requirements for regulated Dubai premises before selecting cameras or software." },
        { icon: "<path d=\"M3 7h11l3 2v4l-3 2H3z\"/><path d=\"M17 11h4M6 15v4\"/>", title: "ANPR Cameras Positioned for Accuracy", text: "We set angle, distance, shutter speed and lighting for each lane to support accurate reads." },
        { icon: "<path d=\"M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9v4M12 17h.01\"/>", title: "Rules Adjusted for Site Conditions", text: "Dust, rain and headlights can cause false alarms, and we refine the rules to reduce them." },
        { icon: "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7.5V12M5 16.5v-3h14v3\"/>", title: "Coordinated CCTV & Network Expertise", text: "GS IT brings CCTV and network specialists together under a single point of contact." },
      ],
      highlight: {
        value: `${portfolioData.years}+`,
        title: "Years in IT & Security Deployment",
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
        subhead: "Extend or maintain your surveillance system with CCTV design, SIRA compliance and ongoing support.",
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
      heading: "Find Out What\nYour Cameras Could Detect",
      highlightLast: 4,
      text: "Tell us about your gates, perimeter and existing cameras, and we’ll advise on the analytics that suit your site.",
      ticks: ["Site Survey Before Any Quote", "Cameras Positioned for Accurate Reads", "Rules Tuned on Your Site", "AMC Support After Handover"],
      // Hidden: the form beside this section is the only action
      // buttons: [
      //   { text: "Book a Site Survey", href: "#quote" },
      //   { text: "See How We Deploy", href: "#ac-steps" },
      // ],
      form: {
        title: "Request a Call Back",
        subtitle: "Share a few details about your site, and an engineer will contact you to plan the survey or footage test.",
        submitText: "Submit request",
        fields: callbackFields([
          "ANPR for gate access",
          "Parking entry & exit tracking",
          "Perimeter intrusion detection",
          "Forensic video search",
          "People counting & occupancy",
          "Crowd & queue alerts",
          "Loitering & left-object alerts",
          "PPE detection on work sites",
          "Face matching for restricted rooms",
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
        subhead: "",
      },
      items: [
        {
          question: "What is AI video analytics?",
          answer: "AI video analytics is software that analyzes camera footage to detect and classify people, vehicles and events, then raises alerts or makes the footage searchable. It runs either inside cameras, known as edge analytics, or on a server that processes feeds from many cameras. It works best for clearly defined events, such as a person entering a zone, rather than judging intent.",
        },
        {
          question: "How accurate is ANPR on UAE number plates?",
          answer: "Most ANPR accuracy depends on camera placement more than on software: angle, distance, shutter speed and lighting decide most read failures. UAE plates vary by emirate, category, color and character set, which makes engine support for UAE formats essential. Dirty or damaged plates, and vehicles moving faster than the camera is set for, still cause misreads. We agree on a target read rate with you and measure it on your lanes during commissioning.",
        },
        {
          question: "Can AI analytics work with our existing CCTV cameras?",
          answer: "Yes, if your existing cameras stream over ONVIF or RTSP at a resolution and frame rate the analytics server accepts. Older analog cameras can also be connected through a video encoder. Image quality decides which analytics each camera can run: low-resolution footage is usually enough for basic intrusion rules, while ANPR and face matching need a sharper image. We test sample streams from your cameras before recommending any license.",
        },
        {
          question: "How much does an ANPR or video analytics system cost?",
          answer: "The cost of an ANPR or video analytics system depends mainly on the number of camera channels, the license type and where processing runs. ANPR lanes need dedicated cameras, often with infrared lighting, plus integration with your barrier or parking system. GS IT provides a quote after the site survey.",
        },
        {
          question: "Does ANPR replace RFID tags or access cards at the vehicle gate?",
          answer: "ANPR can replace RFID tags or access cards where read conditions at the gate are good and a guard handles the occasional misread. High-security or fast-moving lanes often combine ANPR with RFID windshield tags, and both credentials must match before the barrier opens. We decide this per lane, based on traffic speed and how much a wrong entry would cost you.",
        },
        {
          question: "Does SIRA require video analytics or ANPR in Dubai?",
          answer: "Yes, for certain premises. The Security Industry Regulatory Agency (SIRA) sets camera and system requirements by facility type in its Preventive Systems Manual, and ANPR can apply at vehicle entrances. Connection to SIRA’s VideoGuard monitoring service is mandatory for specified sectors, and the VMS must be approved for it. We check the chapter for your premises during design, and confirm whether ANPR or specific analytics apply.",
        },
        {
          question: "How long does an AI video analytics deployment take?",
          answer: "The number of cameras, the rules required and any civil works determine the timeline, which we confirm after the site survey. Tuning on live footage often takes longer than installation, and new ANPR lanes add cabling and barrier integration. We agree on the tuning period with you before handover.",
        },
        {
          question: "Edge or server-based analytics: which suits my site?",
          answer: "Edge analytics suits sites with a few cameras or limited bandwidth, because each camera processes its own video. Server-based analytics suits larger estates that need forensic search across many feeds, ANPR on several lanes, or heavier rules. Many sites combine both: edge for basic intrusion, and a server for ANPR and search.",
        },
        {
          question: "Do you support AI video analytics & ANPR after installation?",
          answer: "Yes, GS IT supports analytics and ANPR systems after handover under an Annual Maintenance Contract (AMC). The AMC covers rule re-tuning after layout changes, plate list updates, license and firmware updates, and lens cleaning on outdoor cameras. Analytics license renewals are billed separately where the vendor charges yearly. AMC clients receive a remote response within 0–10 minutes on all priorities, and on-site response times are set in the contract.",
        },
      ],
    },
  ],
  jsonLd,
};
