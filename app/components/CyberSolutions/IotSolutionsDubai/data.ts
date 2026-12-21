// Generated word for word from the design handoff (ai49-ganesh-gsit-it-infrastructure-handoff/pages/iot-solutions-dubai.html).
// The hero and overview illustrations are the handoff's inline SVGs (IotArt.tsx).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CONTACTS, ROBOTS } from "../shared/it-infrastructure-shared";

const START = "#enquiry";
const IMG = "/assets/images/iot-solutions-dubai";
const SLUG = "iot-services";
const TITLE = "IoT Smart Building Solutions in Dubai, UAE | GS IT";
const OG_TITLE = "IoT Smart Building Solutions in Dubai | GS IT";
const DESCRIPTION =
  "GS IT designs and integrates IoT systems in Dubai that bring HVAC, lighting, access control and fire monitoring onto one connected building platform.";
const OG_DESCRIPTION = "One connected platform for HVAC, lighting, access control and building data, planned and integrated by GS IT.";
const HERO_ALT = "Illustration of a multi-floor building whose cooling, lighting, access and fire sensors report to one central dashboard";

export const iotSolutionsDubai: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
    ogLocale: "en_US",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    image: `${IMG}/iot-solutions-dubai-mob-banner.jpeg`, // share image = mobile banner (was iot-solutions-dubai-og.jpg, 1200 x 630)
    imageWidth: 920,
    imageHeight: 765,
    imageAlt: "Hand tapping a tablet with glowing IoT network icons for Wi-Fi, security, location and devices",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  hero: {
    
    tag: "IoT solutions Dubai, UAE · Since 2013",
    heading: "Scalable IoT Solutions for\nSmart Building Operations",
    highlightLast: 3,
    description:
      "GS IT designs and integrates IoT systems that bring HVAC, lighting and access control onto one connected platform for facilities across Dubai and the UAE.",
    buttons: [
      { text: "Connect with IoT experts", href: START, outline: false },
      { text: "Explore our services", href: "#services", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Building technology experience in the UAE" },
      { value: "Site-First", desc: "Every project starts with a site walkthrough" },
      { value: "Real-Time Data", desc: "Energy, occupancy & access" },
      { value: "Multi-Sector", desc: "Facilities across every sector" },
    ],
    // Photo banner (was not shown: the inline building SVG, IotArt.tsx, replaced it; alt was HERO_ALT)
    image: { src: `${IMG}/iot-solutions-dubai-banner.webp`, alt: "Hand tapping a tablet with glowing IoT network icons for Wi-Fi, security, location and devices", width: 1856, height: 765 },
    mobbanner: `${IMG}/iot-solutions-dubai-mob-banner.jpeg`,
  },
  sections: [
    {
      id: "overview",
      type: "intro",
      layout: "split",
      head: {
        tag: "Overview",
        heading: "Smart Building Automation:\nOptimizing Site Efficiency",
        highlightLast: 3,
        subhead: "GS IT provides IoT services to facilities in every sector across the UAE, from offices and hotels to hospitals, schools and industrial sites.",
      },
      image: {
        src: `${IMG}/iot-cloud-connected-devices.webp`, // photo (was not shown: the inline diagram, IotArt.tsx, replaced iot-solutions-dubai-og.jpg)
        alt: "Finger touching a cloud icon linked to icons for Wi-Fi, streaming, data transfer, security, users and settings",
        width: 692,
        height: 461,
      },
      paragraphs: [
        "We start each engagement by reviewing the equipment already installed, from HVAC controllers to existing access panels. Temperature and lighting controls are then brought onto one platform built around that review.",
        "Fire monitoring and occupancy analytics extend the same platform, tied together through a BMS integration layer for centralized control. The setup stays easy to expand as a facility adds new sensors or zones over time.",
      ],
    },
    {
      id: "services",
      type: "roles",
      head: {
        tag: "Our IoT services",
        heading: "IoT Smart Building Services\nThat Connect Every System",
        highlightLast: 4,
        subhead: "Centralize essential building services to cut energy waste, streamline routines, and simplify oversight.",
      },
      items: [
        { icon: "<path d=\"M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0z\"/><path d=\"M12 9v7\"/>", title: "HVAC Control & Energy Optimization", text: "Sensors and controls adjust heating and cooling based on real-time occupancy data." },
        { icon: "<path d=\"M9 18h6M10 21h4\"/><path d=\"M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z\"/>", title: "Lighting Automation", text: "Occupancy and daylight sensors switch lighting zones on or off without manual input." },
        { icon: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/><circle cx=\"12\" cy=\"16\" r=\"1.2\"/>", title: "Access Control & Security", text: "Connected readers and credentials manage entry across doors, gates and lifts." },
        { icon: "<path d=\"M12 3s5 4.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3 .5-5.5.5-8z\"/>", title: "Fire & Safety Monitoring", text: "Fire alarm panels and gas sensors report live status and alerts to one central dashboard." },
        { icon: "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"9\" r=\"2.4\"/><path d=\"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.6c3 0 6 2 6 5.4\"/>", title: "Space Utilization & Analytics", text: "Occupancy counters turn everyday space usage into data for planning decisions." },
        { icon: "<rect x=\"9\" y=\"9\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M12 3v6M12 15v6M3 12h6M15 12h6\"/><circle cx=\"12\" cy=\"3\" r=\"1\"/><circle cx=\"12\" cy=\"21\" r=\"1\"/><circle cx=\"3\" cy=\"12\" r=\"1\"/><circle cx=\"21\" cy=\"12\" r=\"1\"/>", title: "IoT BMS Integration Services", text: "A central platform links isolated subsystems into one actionable dashboard." }
      ],
    },
    {
      id: "signs",
      type: "cards",
      variant: "risks",
      head: {
        tag: "When to upgrade",
        heading: "Recognizing the Need\nfor Smart Building IoT",
        highlightLast: 4,
        subhead: "If any of the following signs look familiar, your facility is likely ready for IoT smart building solutions.",
      },
      items: [
        { icon: "<path d=\"M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0z\"/><path d=\"M17 6h3M17 10h3\"/>", title: "Manual Temperature Adjustments", text: "Staff manually adjust thermostats throughout the day because zones run too hot or cold." },
        { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"3\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/><path d=\"M12 14v3\"/>", title: "Lights Left Running in Empty Rooms", text: "Lighting has no occupancy control, so it stays on until someone switches it off." },
        { icon: "<circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"m11 12 9-9M16 7l3 3M14 9l2 2\"/>", title: "Access Without a Central Log", text: "Physical keys or cards are issued without a shared log of who can enter which area." },
        { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M8 7h8M8 11h3\"/><circle cx=\"15\" cy=\"15\" r=\"2\"/>", title: "Fire Panel Status Checked on Site", text: "Fire panel faults and alerts can only be seen at the panel itself, not on a central dashboard." },
        { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/><path d=\"M9 15h6\"/>", title: "No Visibility into Room Usage", text: "Meeting rooms and desks are booked with no data on how often they are actually used." },
        { icon: "<rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>", title: "Disconnected Building Systems", text: "Every building system runs on its own panel with no shared operating dashboard." }
      ],
    },
    {
      id: "insights",
      type: "grid",
      tint: true,
      head: {
        tag: "Data & insights",
        heading: "Turning Building Sensor\nData into Decisions",
        highlightLast: 3,
        subhead: "Sensor data from IoT buildings gives facility teams clear reports to act on. These are the reports we set up most often for IoT-connected buildings.",
      },
      items: [
        { icon: "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>", title: "Energy Benchmarking", description: "Monthly energy use is compared across zones to flag unusual consumption early." },
        { icon: "<path d=\"M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 1-2-2z\"/>", title: "Predictive Maintenance Alerts", description: "Equipment data flags unusual patterns before a breakdown affects daily operations." },
        { icon: "<path d=\"M3 17l6-6 4 4 8-8\"/><path d=\"M15 7h6v6\"/>", title: "Occupancy Trend Reports", description: "Space usage data shows which floors or rooms stay underused over time." },
        { icon: "<path d=\"M6 3h9l4 4v14H6z\"/><path d=\"M14 3v5h5M9 13l2 2 4-4\"/>", title: "Compliance-Ready Records", description: "Fire and safety sensor logs are stored to support audits and reporting needs." },
        { icon: "<path d=\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>", title: "Custom Alerts & Notifications", description: "Threshold-based alerts flag unusual temperature, access or equipment activity." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", title: "Historical Performance Data", description: "Past sensor readings help teams compare performance across different seasons." }
      ],
    },
    {
      id: "approach",
      type: "steps",
      plain: true,
      head: {
        tag: "Our approach",
        heading: "How We Handle\nIoT Integration Projects",
        highlightLast: 3,
        subhead: "We follow a straightforward rollout path that integrates smart sensors into existing equipment without disrupting workflow.",
      },
      items: [
        { number: "01", title: "Consultation & Assessment", description: "We review business goals and site infrastructure before recommending an approach." },
        { number: "02", title: "Solution Design", description: "A secure IoT architecture is mapped around the specific needs of your building." },
        { number: "03", title: "Implementation & Deployment", description: "Devices and gateways are installed with minimal disruption to ongoing operations." },
        { number: "04", title: "Quality Assurance & Optimization", description: "Each system is tested and fine-tuned before it goes live." },
        { number: "05", title: "Training & Handover", description: "The facilities team is trained to operate and manage the new IoT setup with ease." },
        { number: "06", title: "Ongoing Support (AMC)", description: "Continued monitoring and support stay available afterward under an optional AMC plan.", links: [{ text: "optional AMC plan", href: "/it-amc-dubai" }] }
      ],
    },
    {
      id: "before-after",
      type: "table",
      head: {
        tag: "Before & after IoT",
        heading: "How IoT Changes\nDaily Building Operations",
        highlightLast: 3,
        subhead: "A side-by-side look at daily operations before and after a move to IoT integrated automated building systems.",
      },
      label: "Building operations before and after IoT",
      columns: ["Area of Operation", "Traditional", "IoT-Enabled"],
      rows: [
        { label: "Temperature control", cells: ["Adjusted manually room by room", "Adjusts automatically based on real-time occupancy"] },
        { label: "Lighting", cells: ["Often left on in empty rooms", "Responds directly to occupancy and daylight sensors"] },
        { label: "Access records", cells: ["Logged on paper or spreadsheets", "Logged automatically in one digital system"] },
        { label: "Fire & safety monitoring", cells: ["Panel status seen only at the panel itself", "Live status and alerts on one dashboard"] },
        { label: "Space usage", cells: ["Estimated from informal observation", "Measured continuously through occupancy sensors"] },
        { label: "System oversight", cells: ["Each system runs on its own separate panel", "All systems report into one shared dashboard"] },
        { label: "Maintenance planning", cells: ["Scheduled on a fixed calendar regardless of need", "Flagged based on actual equipment condition"] },
        { label: "Energy reporting", cells: ["Compiled manually at the end of each month", "Tracked continuously across every connected zone"] }
      ],
      plainLast: true,
      accentLast: true,
    },
    {
      id: "why",
      type: "cards",
      variant: "caps",
      head: {
        tag: "Why choose us",
        heading: "IoT Systems Engineered\nto Perform at Every Scale",
        highlightLast: 4,
        subhead: "We engineer and install smart facility hardware that works alongside your current building infrastructure.",
      },
      items: [
        { icon: "<path d=\"M4 21V6l8-3 8 3v15\"/><path d=\"M9 21v-4h6v4M8 9h2M14 9h2M8 13h2M14 13h2\"/>", title: "Retrofit Adaptability in Existing Sites", text: "Installation methods work around legacy wiring routes and solid walls to protect finished interiors." },
        { icon: "<path d=\"M3 12l4-4 4 2 3-2 7 5-3 3-3-2-3 3-3-1z\"/>", title: "One Point of Contact Throughout", text: "With one accountable partner from design to handover, nothing falls between contractors." },
        { icon: "<path d=\"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z\"/><path d=\"M9 3v15M15 6v15\"/>", title: "Familiar With Local Site Requirements", text: "Work schedules, site clearance, and building guidelines are aligned before installation begins." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.5\"/>", title: "Focused on Daily Operational Value", text: "Our approach to IoT for smart buildings focuses on clear control over energy usage and day-to-day building operations, without excess complexity." },
        { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M8 8h8M8 12h8M8 16h5\"/>", title: "Documented Handover", text: "Every device, zone and setting is recorded, so your team has a full record of what is installed." },
        { icon: "<path d=\"M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0z\"/><path d=\"M12 17v5\"/>", title: "Expand Without Supplier Lock-In", text: "Standards-based protocols keep future expansion open, so you can work with other smart building solution providers later instead of being tied to a single supplier." }
      ],
    },
    {
      id: "faqs",
      type: "faq",
      head: { tag: "FAQs", heading: "Common Questions\non IoT Solutions", highlightLast: 3, subhead: "" },
      left: 5,
      items: [
        { question: "Can IoT sensors be added to a building without replacing the existing BMS?", answer: "Yes, most legacy BMS setups can stay in place. Protocol gateways let IoT devices communicate with BACnet- or Modbus-based controllers already installed. This keeps BMS and IoT working together without a full system replacement." },
        { question: "How long does a typical smart building IoT solutions project take?", answer: "Timelines vary by building size and system count. A single floor with HVAC and lighting automation often takes two to three weeks from design to testing. Larger projects that add fire safety monitoring and access control can extend to a few months." },
        { question: "Does adding IoT sensors create new cybersecurity risks?", answer: "It can if devices are added without planning. In IoT-based smart buildings, sensor and controller traffic is placed on a separate network segment away from general office systems. This limits exposure and keeps sensor data isolated from other business systems." },
        { question: "Who owns the data collected by an IoT building management system?", answer: "The building owner retains ownership of all data collected. GS IT sets up the platform and access, but sensor readings and analytics remain the client’s property. Ownership and export options are confirmed in the project agreement before work begins." },
        { question: "Can occupancy sensors work with an existing access control system?", answer: "In most cases, yes. Occupancy sensors can feed data into an existing access control platform through a shared integration layer. With both systems connected, IoT for building management can base decisions such as cooling and lighting on who is actually in the building." },
        { question: "Is there any downtime during installation of IoT devices?", answer: "Short, planned interruptions are sometimes needed for wiring or panel work. Most sensor and gateway installations happen without shutting down HVAC or access systems entirely. Any required downtime is scheduled outside business hours where possible." },
        { question: "What is the difference between a BMS and an IoT based building management system?", answer: "A traditional BMS controls existing equipment through wired panels and local logic. An IoT based building management system adds wireless sensors, cloud dashboards, and remote access on top of that base. The two work together instead of replacing each other." },
        { question: "Can IoT systems integrate with access control hardware from different manufacturers?", answer: "Integration depends on whether the hardware supports open protocols or an API. Many access control panels support standard protocols that allow IoT integrated automated building systems to read status and alerts. Older proprietary panels sometimes need an additional gateway." },
        { question: "How is space utilization data collected without using cameras?", answer: "Passive infrared and desk or door sensors track occupancy without recording images. Counts and patterns are logged instead of video footage. This approach suits offices that want usage data while keeping privacy concerns to a minimum." },
        { question: "Is ongoing monitoring included after an IoT system is installed?", answer: "Standard installation projects include testing and a handover period only. Continuous monitoring and support are available separately under an AMC arrangement. Businesses that want ongoing oversight can add that coverage after go-live." }
      ],
    },
  ],
  contact: {
    tag: "Next step",
    heading: "Are you missing out on a\nsmarter, more efficient building?",
    text: "A brief consultation shows where IoT can streamline your site's daily operations.",
    steps: [
      { title: "Sensors Matched to Your Building Type", text: "" },
      { title: "Integration into Existing BMS & Hardware", text: "" },
      { title: "Network Segmented for Device Security", text: "" },
      { title: "Every Device Logged at Project Close", text: "" },
    ],
    links: [
      { text: "Prefer to talk? Call " },
      { text: contactData.phone, href: contactData.phoneHref },
      { text: " or email " },
      { text: contactData.email, href: `mailto:${contactData.email}` },
      { text: "." },
    ],
    messageLabel: "What do you need to solve?",
    messagePlaceholder: "For example: we want one dashboard for cooling, lighting and access across three floors.",
    contacts: CONTACTS,
    formId: "enquiry",
    formTitle: "Book a consultation",
    formSub: "A GS IT specialist will get in touch to discuss your building’s needs.",
    select: {
      name: "building",
      label: "Building type",
      empty: "Select",
      options: ["Office or commercial", "Hotel or hospitality", "Healthcare", "Education", "Industrial or warehouse", "Residential community", "Other"],
    },
    fields: [
      {
        name: "interest",
        label: "Main area of interest",
        type: "select",
        show: ["consultation"],
        empty: "Select",
        options: ["HVAC and energy", "Lighting automation", "Access control", "Fire and safety monitoring", "Space utilization", "Full BMS integration"],
      },
    ],
    engineer: "IoT specialist",
    submit: "Submit request",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      "name": "GS IT",
      "legalName": "Global Surf IT Infrastructure",
      "alternateName": "GS IT (Global Surf IT Infrastructure)",
      "slogan": "One Partner. Every Layer of Your IT.",
      "description": "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
      "url": `${SITE}/`,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE}/assets/images/logo.svg`,
        "width": 136,
        "height": 41
      },
      "image": `${SITE}/assets/images/logo.svg`,
      "telephone": "+971 4 578 6518",
      "email": "hello@gs-it.ae",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "901, SIT Tower, Dubai Silicon Oasis",
        "addressLocality": "Dubai",
        "addressRegion": "Dubai",
        "postalCode": "13653",
        "addressCountry": "AE"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 25.117789,
        "longitude": 55.390675
      },
      "hasMap": "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
          ],
          "opens": "08:30",
          "closes": "17:30"
        }
      ],
      "areaServed": [
        {
          "@type": "City",
          "name": "Dubai"
        },
        {
          "@type": "Country",
          "name": "United Arab Emirates"
        }
      ],
      "sameAs": [
        "https://twitter.com/gsituae",
        "https://www.facebook.com/gsituae/",
        "https://www.linkedin.com/company/gsituae/",
        "https://www.instagram.com/gsituae/"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE}/iot-services#webpage`,
      "url": `${SITE}/iot-services`,
      "name": "IoT Smart Building Solutions in Dubai, UAE | GS IT",
      "description": "GS IT designs and integrates IoT systems in Dubai that bring HVAC, lighting, access control and fire monitoring onto one connected building platform.",
      "inLanguage": "en",
      "isPartOf": {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        "url": `${SITE}/`,
        "name": "GS IT",
        "publisher": {
          "@id": `${SITE}/#organization`
        }
      },
      "publisher": {
        "@id": `${SITE}/#organization`
      },
      "about": {
        "@id": `${SITE}/iot-services#service`
      },
      "breadcrumb": {
        "@id": `${SITE}/iot-services#breadcrumb`
      },
      "mainEntity": {
        "@id": `${SITE}/iot-services#service`
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "@id": `${SITE}/iot-services#primaryimage`,
        "url": `${SITE}/assets/images/iot-solutions-dubai/iot-solutions-dubai-mob-banner.jpeg`,
        "width": 920,
        "height": 765,
        "caption": "Hand tapping a tablet with glowing IoT network icons for Wi-Fi, security, location and devices"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/iot-services#breadcrumb`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${SITE}/`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Infrastructure",
          "item": `${SITE}/it-infrastructure`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "IoT Solutions",
          "item": `${SITE}/iot-services`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/iot-services#service`,
      "name": "IoT Smart Building Solutions",
      "serviceType": "IoT smart building integration and building management",
      "description": "GS IT designs and integrates IoT systems in Dubai that bring HVAC, lighting, access control and fire monitoring onto one connected building platform.",
      "url": `${SITE}/iot-services`,
      "image": `${SITE}/assets/images/iot-solutions-dubai/iot-solutions-dubai-mob-banner.jpeg`,
      "mainEntityOfPage": {
        "@id": `${SITE}/iot-services#webpage`
      },
      "provider": {
        "@id": `${SITE}/#organization`
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Dubai"
        },
        {
          "@type": "Country",
          "name": "United Arab Emirates"
        }
      ],
      "isRelatedTo": [
        {
          "@type": "Service",
          "name": "Structured Cabling",
          "url": `${SITE}/structured-cabling-company`
        },
        {
          "@type": "Service",
          "name": "Switching & Routing",
          "url": `${SITE}/switching-and-routing-solutions`
        },
        {
          "@type": "Service",
          "name": "Managed Wi-Fi Solutions",
          "url": `${SITE}/managed-wifi-solutions-dubai`
        },
        {
          "@type": "Service",
          "name": "Access Control Systems",
          "url": `${SITE}/access-control-systems`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/iot-services#faq`,
      "isPartOf": {
        "@id": `${SITE}/iot-services#webpage`
      },
      "mainEntity": []
    }
  ],
};
