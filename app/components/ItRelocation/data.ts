// Generated word for word from the design handoff (ai-41-ganesh-gsit-managed-it-handoff/pages/it-relocation.html).
import type { ManagedItPage } from "@/app/components/ManagedIt/types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";

const IMG = "/assets/images/it-relocation";
const ENG = "/assets/images/itamc/engineers";
const TITLE = "Office IT Relocation Services in Dubai | GS IT";
const DESCRIPTION =
  "Office IT relocation services in Dubai. GS IT plans, moves, reconnects and tests your servers, network and workstations, with after-hours cutovers and full documentation.";
const HERO_ALT = "GS IT engineers moving a crated server rack through a data centre";
const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const GRADIENTS = [
  "linear-gradient(179.92deg, rgba(17, 73, 158, 0.1) 0.07%, rgba(255, 255, 255, 0.1) 109.21%)",
  "linear-gradient(179.93deg, rgba(33, 169, 143, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.92%)",
  "linear-gradient(179.93deg, rgba(156, 203, 59, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 116.15%)",
  "linear-gradient(179.93deg, rgba(230, 62, 49, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.4%)",
];

export const itRelocation: ManagedItPage = {
  slug: "it-relocation",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogTitle: TITLE,
    ogDescription: DESCRIPTION,
    image: `${IMG}/it-relocation-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: HERO_ALT,
    twitterTitle: TITLE,
    twitterDescription: DESCRIPTION,
  },
  hero: {
    tag: "Your IT moved, reconnected and ready",
    heading: "Office IT Relocation\nServices in Dubai",
    highlightLast: 3,
    description:
      "Your team leaves the old office on Friday and logs in at the new one on Monday. GS IT plans, moves, reconnects and tests your servers, network, workstations and phones, so your data stays protected and the move stays on schedule.",
    buttons: [
      { text: "Get a relocation quote", href: "#get-a-quote", outline: false },
      { text: "See our services", href: "#services", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Serving businesses across the UAE" },
      { value: "End-to-End", desc: "From site survey to go-live testing" },
      { value: "After-Hours", desc: "Cutovers planned around your work week" },
      { value: "Documented", desc: "Asset register and port maps at handover" },
    ],
    image: { src: `${IMG}/it-relocation-hero.webp`, alt: HERO_ALT, width: 1800, height: 1071 },
    mobileImage: { src: `${IMG}/it-relocation-hero-mobile-v2.webp`, alt: HERO_ALT, width: 900, height: 1140 },
  },
  trustedBy: [
    { src: "/assets/images/clients/tiger-group-logo.svg", alt: "Tiger Group logo" },
    { src: "/assets/images/clients/noon-minutes-logo.svg", alt: "noon Minutes logo" },
    { src: "/assets/images/clients/icbc-logo.svg", alt: "ICBC logo" },
    { src: "/assets/images/clients/innovo-logo.svg", alt: "Innovo logo" },
    { src: "/assets/images/clients/al-futtaim-logo.svg", alt: "Al-Futtaim logo" },
  ],
  sections: [
    {
      type: "intro",
      id: "overview",
      overview: {
        tag: "Overview",
        heading: "End-to-End IT Relocation.\nManaged by Engineers.",
        highlightLast: 3,
        paragraphs: [
          {
            text: "GS IT's office IT relocation services cover the physical move and the technical restart at your new address in the UAE. One engineering team surveys both sites, plans the sequence, moves the equipment and brings every system back online before your staff arrive. You deal with one plan and one owner, not separate movers, cabling contractors and IT freelancers.",
            links: [{ text: "cabling contractors", href: "/structured-cabling-company" }],
          },
        ],
        images: [
          { src: `${IMG}/server-rack-reinstallation-new-office.webp`, alt: "GS IT engineers reinstalling a server rack in a new office", width: 1142, height: 775 },
          { src: `${IMG}/packed-it-equipment-loading-bay.webp`, alt: "Engineer checking packed IT equipment at a loading bay", width: 1142, height: 775 },
        ],
      },
      benefits: {
        head: {
          tag: "",
          heading: "What a Managed Move Changes for Your Team",
          highlightLast: 4,
          subhead:
            "Most office moves go wrong in the gap between the movers and the IT team. We close that gap by owning both sides of the move: the physical transfer and the technical restart.",
        },
        cards: [
          {
            icon: "<rect height=\"4\" rx=\"1\" ry=\"1\" width=\"8\" x=\"8\" y=\"2\"></rect><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"></path><path d=\"M12 11h4\"></path><path d=\"M12 16h4\"></path><path d=\"M8 11h.01\"></path><path d=\"M8 16h.01\"></path>",
            title: "Engineer-Led Planning",
            description: "Engineers assess your current servers and network first, so the move follows a predictable sequence.",
            gradient: GRADIENTS[0],
          },
          {
            icon: "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"></path><path d=\"M12 22V12\"></path><path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\"></path><path d=\"m7.5 4.27 9 5.15\"></path>",
            title: "No Packing for Your Staff",
            description: "Our crews disconnect, label and pack every workstation, so your team keeps working until the last hour.",
            gradient: GRADIENTS[1],
          },
          {
            icon: "<circle cx=\"16\" cy=\"16\" r=\"6\"></circle><path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\"></path><path d=\"M16 2v4\"></path><path d=\"M8 2v4\"></path><path d=\"M3 10h5\"></path><path d=\"M17.5 17.5 16 16.3V14\"></path>",
            title: "Timed to Your Calendar",
            description: "Cutovers run in the evening or over the weekend, outside your normal business hours.",
            gradient: GRADIENTS[2],
          },
          {
            icon: "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m16 12-4-4-4 4\"></path><path d=\"M12 16V8\"></path>",
            title: "Upgrades While Racks Are Open",
            description: "We flag ageing firewalls and switches, so you can replace them during the move, not after it.",
            gradient: GRADIENTS[3],
          },
        ],
        outcome: {
          tag: "The Outcome",
          title: "Business as usual on day one",
          description: "Your team logs in at the new office to working email, files, phones and printers.",
          badges: ["One plan", "One team", "One set of records"],
        },
      },
    },
    {
      type: "tagCards",
      id: "services",
      head: {
        tag: "Our Services",
        heading: "IT Moving Services\nBuilt for Continuity",
        highlightLast: 3,
        subhead: "Each service runs on its own or as part of a full office move, so the scope matches what you are actually moving.",
      },
      items: [
        {
          tag: "Plan first",
          title: "IT Consultation and Move Planning",
          description: "Engineers review your current setup and decide what moves, what gets upgraded and what retires, before anything is unplugged.",
        },
        {
          tag: "Data centre",
          title: "Data Centre Relocation",
          description: "Mission-critical systems move to the new facility in a controlled sequence, with backups verified before shutdown.",
        },
        {
          tag: "Server room",
          title: "Server Room Relocation",
          description: "Racks and servers move to the new room and come back online with their original configuration intact.",
        },
        {
          tag: "Transport",
          title: "IT Equipment Transportation",
          description: "Equipment travels in anti-static packaging and padded vehicles, with every item logged from pickup to delivery.",
        },
        {
          tag: "Retire safely",
          title: "Decommissioning and Secure Disposal",
          description: "Hardware you no longer need is wiped and retired, with a record of each device for your audit trail.",
        },
        {
          tag: "New site cabling",
          title: "Structured Cabling and Connectivity",
          description: "Data cabling at the new site is installed, patched and tested before your equipment arrives. Learn more",
          isDarkTag: true,
          href: "/structured-cabling-company",
        },
      ],
      box: {
        title: "How your move is quoted",
        text: "Every move is different, so we quote after surveying both locations. You receive a written quote and move plan before any work starts. Your quote is shaped by:",
        checks: [
          "Number of workstations and users",
          "Server racks and network equipment",
          "Distance between the two sites",
          "Cutover window and after-hours work",
          "Cabling and data ports at the new site",
          "AV, CCTV and access control to move",
          "Equipment to retire or dispose of",
        ],
      },
      cta: {
        title: "Moving in the next few months?",
        text: "Book a site survey of both locations and get a written quote and move plan.",
        button: { text: "Request a site survey", href: "#get-a-quote" },
      },
    },
    {
      type: "iconGrid",
      id: "relocation-types",
      head: {
        tag: "Relocation Types",
        heading: "IT Relocation for\nEvery Kind of Office Move",
        highlightLast: 5,
        subhead: "We scope each move around where you are going and which systems must stay online while you get there.",
        variant: "stack",
      },
      items: [
        { icon: "<path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\"></path><path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\"></path><path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\"></path><path d=\"M10 6h4\"></path><path d=\"M10 10h4\"></path><path d=\"M10 14h4\"></path><path d=\"M10 18h4\"></path>", title: "Full Office Relocation", text: "Your complete IT setup moves to a new building, with cutover set for quiet hours." },
        { icon: "<path d=\"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z\"></path><path d=\"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65\"></path><path d=\"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65\"></path>", title: "Floor or Unit Change", text: "Moves within the same tower still need fresh port maps and a full network test." },
        { icon: "<path d=\"m8 6 4-4 4 4\"></path><path d=\"M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22\"></path><path d=\"m20 22-5-5\"></path>", title: "Office Consolidation", text: "Two or more sites merge into one office with shared servers and a single network." },
        { icon: "<rect height=\"6\" rx=\"1\" width=\"6\" x=\"16\" y=\"16\"></rect><rect height=\"6\" rx=\"1\" width=\"6\" x=\"2\" y=\"16\"></rect><rect height=\"6\" rx=\"1\" width=\"6\" x=\"9\" y=\"2\"></rect><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"></path><path d=\"M12 12V8\"></path>", title: "New Branch Setup", text: "A new office is linked to your main site with secure connectivity and shared access." },
        { icon: "<rect height=\"8\" rx=\"2\" ry=\"2\" width=\"20\" x=\"2\" y=\"2\"></rect><rect height=\"8\" rx=\"2\" ry=\"2\" width=\"20\" x=\"2\" y=\"14\"></rect><line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"></line><line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"></line>", title: "Server Room Move Only", text: "Only the server room or rack relocates while desks and users stay where they are." },
        { icon: "<path d=\"m14 10 7-7\"></path><path d=\"M20 10h-6V4\"></path><path d=\"m3 21 7-7\"></path><path d=\"M4 14h6v6\"></path>", title: "Downsizing to a Smaller Office", text: "Surplus hardware is retired and the equipment you keep is consolidated into fewer racks." },
        { icon: "<circle cx=\"6\" cy=\"19\" r=\"3\"></circle><circle cx=\"18\" cy=\"5\" r=\"3\"></circle><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"></path>", title: "Move Between Emirates", text: "Dubai to Abu Dhabi, Sharjah or the Northern Emirates, with transit time built into the plan." },
      ],
      last: { title: "Not Sure Which Fits?", text: "Tell us where you are moving and we will recommend the right scope.", href: "#get-a-quote" },
    },
    {
      type: "comparison",
      id: "comparison",
      data: {
        header: {
          tag: "Why Choose GS IT for Relocation",
          heading: "Movers Move Boxes.\nWe Move Working IT.",
          highlightLast: 3,
          subhead: "What a general office mover covers, next to what a specialist IT relocation partner takes responsibility for.",
        },
        columns: ["MOVE TASK", "GENERAL OFFICE MOVER", "IT-ONLY CONTRACTOR", "GS IT Relocation"],
        badge: "Specialist",
        highlight: { title: "GS IT Relocation", sub: "Move, reconnect, test" },
        ariaLabel: "Comparison of IT relocation coverage across provider types",
        rows: [
          {
            id: "packing",
            coverageArea: "Packing and transport of IT equipment",
            typicalITAMC: { status: "covered", text: "Covered" },
            specialistAVELV: { status: "not-covered", text: "Not covered" },
            gsIt360: { status: "covered", text: "Covered, with every item logged" },
          },
          {
            id: "shutdown",
            coverageArea: "Shutdown, labelling and port mapping",
            typicalITAMC: { status: "not-covered", text: "Not covered" },
            specialistAVELV: { status: "covered", text: "Covered" },
            gsIt360: { status: "covered", text: "Covered" },
          },
          {
            id: "cabling",
            coverageArea: "Structured cabling at the new site",
            typicalITAMC: { status: "not-covered", text: "Not covered" },
            specialistAVELV: { status: "varies", text: "Often subcontracted" },
            gsIt360: { status: "covered", text: "In-house team" },
          },
          {
            id: "telecom",
            coverageArea: "Telecom line transfer",
            typicalITAMC: { status: "not-covered", text: "Not covered" },
            specialistAVELV: { status: "varies", text: "Left to you" },
            gsIt360: { status: "covered", text: "Coordinated with your provider" },
          },
          {
            id: "av",
            coverageArea: "AV, CCTV and access control",
            typicalITAMC: { status: "varies", text: "Moved, not reconnected" },
            specialistAVELV: { status: "not-covered", text: "Not covered" },
            gsIt360: { status: "covered", text: "Reconnected and tested" },
          },
          {
            id: "permits",
            coverageArea: "Building permits and work windows",
            typicalITAMC: { status: "covered", text: "Covered" },
            specialistAVELV: { status: "varies", text: "Left to you" },
            gsIt360: { status: "covered", text: "Agreed with site management" },
          },
          {
            id: "testing",
            coverageArea: "Testing before staff arrive",
            typicalITAMC: { status: "not-covered", text: "Not covered" },
            specialistAVELV: { status: "varies", text: "Varies" },
            gsIt360: { status: "covered", text: "Logins, apps and phones tested" },
          },
          {
            id: "records",
            coverageArea: "Records at handover",
            typicalITAMC: { status: "count", text: "Inventory list" },
            specialistAVELV: { status: "count", text: "Varies" },
            gsIt360: { status: "covered", text: "Asset register and port maps" },
          },
          {
            id: "support",
            coverageArea: "Support after the move",
            typicalITAMC: { status: "count", text: "None" },
            specialistAVELV: { status: "count", text: "Separate arrangement" },
            gsIt360: { status: "covered", text: "Move fixes included, AMC available" },
          },
        ],
        footers: {
          left: {
            title: "The multi-party move",
            description: "Movers, cabling crews and IT support on separate schedules. Coordination falls on you.",
          },
          right: { title: "GS IT Relocation", description: "One plan, one team and one owner, from site survey to go-live." },
        },
      },
    },
    {
      type: "tiers",
      id: "cutover",
      data: {
        header: {
          tag: "Cutover Options",
          heading: "Choose Your Cutover Approach",
          highlightLast: 2,
          subhead: "The right approach depends on how much downtime your team can accept. These are the three models we plan and run.",
        },
        topBanner: {
          icon: "<circle cx=\"16\" cy=\"16\" r=\"6\"></circle><path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\"></path><path d=\"M16 2v4\"></path><path d=\"M8 2v4\"></path><path d=\"M3 10h5\"></path><path d=\"M17.5 17.5 16 16.3V14\"></path>",
          time: "1 weekend",
          description: "Typical cutover window for a small or mid-sized office | Larger sites move in planned phases.",
        },
        labels: { metric: "Staff downtime", approach: "How it runs" },
        priorityLevels: [
          {
            id: "high-priority",
            priorityLabel: "Fastest",
            title: "Single Weekend Cutover",
            description: "Suits small or mid-sized offices with a single server room.",
            onsiteSupportTime: "0 workdays",
            resolutionApproachTitle: "Friday shutdown, Monday go-live",
            resolutionApproachDesc: "Systems shut down Friday evening and are fully operational by Monday morning.",
          },
          {
            id: "medium-priority",
            priorityLabel: "Balanced",
            title: "Phased by Department",
            description: "Suits businesses where some teams cannot pause work.",
            onsiteSupportTime: "Per team",
            resolutionApproachTitle: "Moves in planned stages",
            resolutionApproachDesc: "Departments relocate in scheduled stages while core shared systems stay live throughout.",
          },
          {
            id: "low-priority",
            priorityLabel: "Lowest risk",
            title: "Parallel Running",
            description: "Suits businesses with client systems online 24/7.",
            onsiteSupportTime: "Near zero",
            resolutionApproachTitle: "New site verified first",
            resolutionApproachDesc: "The new site is built and tested while the old one keeps running, so the final switch is brief.",
          },
        ],
        disclaimer:
          "Downtime depends on your systems, building access and telecom line activation dates. We confirm the exact window in your written move plan.",
      },
      cta: {
        title: "Which cutover suits your timeline?",
        text: "We match your systems to the right approach and build the schedule around your operations.",
        button: { text: "Discuss cutover options", href: "#get-a-quote" },
      },
    },
    {
      type: "steps",
      id: "how-we-deliver",
      head: {
        tag: "How We Deliver",
        heading: "From Site Survey to Go-Live",
        highlightLast: 2,
        subhead: "One team runs every stage, so nothing gets lost between the people who unplug your systems and the people who bring them back.",
        variant: "stackRule",
      },
      items: [
        { title: "Site Survey and Audit", text: "We audit both sites and record your hardware, cabling and network links." },
        { title: "Move Plan and Schedule", text: "A written plan sets the move order, downtime windows and a named owner for each task." },
        { title: "Backup and Labelling", text: "Data is backed up and verified, and every device and cable gets a matching label." },
        { title: "Shutdown and Transport", text: "Systems shut down in order, then travel packed and secured to the new site." },
        { title: "Reinstallation and Setup", text: "Racks and desks are set up to plan, and network settings are restored from backup." },
        { title: "Testing and Handover", text: "Logins and core apps are tested before staff arrive, and you receive updated records." },
      ],
      box: {
        title: "Keep the New Office Running",
        text: "After go-live, an IT AMC gives you a proactive helpdesk, preventive maintenance and fast local support at the new address.",
        button: { text: "View IT AMC plans", href: "/it-amc-dubai" },
        checks: [
          "Fixes linked to the move are included in scope.",
          "Updated asset register and port maps at handover.",
          "The engineers who moved you already know your setup.",
          "One partner for the move and the support after it.",
        ],
      },
    },
    {
      type: "checklists",
      id: "readiness",
      head: {
        tag: "Readiness Checks",
        heading: "Site Readiness and Go-Live Checks",
        highlightLast: 2,
        subhead:
          "A new office must be ready before equipment arrives. We confirm these points first, then test everything else before your team logs in.",
      },
      fit: {
        business: {
          title: "Before Equipment Arrives",
          items: [
            { title: "Power and UPS", description: "Dedicated circuits and UPS runtime confirmed for server racks" },
            { title: "Server room cooling", description: "Cooling capacity measured against your total hardware heat load" },
            { title: "Cabling and data ports", description: "Cable runs certified, with desk ports patched and mapped" },
            { title: "Internet lines", description: "Line speed verified against your contract before move day" },
            { title: "Access routes", description: "Loading bays, service lifts and paths cleared for heavy racks" },
            { title: "Physical security", description: "Server room locks and access control active on site" },
          ],
        },
        challenges: {
          title: "Before Staff Log In",
          type: "check",
          items: [
            { title: "User access", description: "Logins and department shared drives verified" },
            { title: "Email", description: "Inbound and outbound mail tested on desktop and mobile" },
            { title: "Printers", description: "Network printers mapped and tested on staff devices" },
            { title: "Business applications", description: "Core applications load at normal speed" },
            { title: "Remote access", description: "VPN and remote access authenticated from outside the office" },
            { title: "Phones", description: "Desk phones registered, with calls routed to the right extensions" },
          ],
        },
        note: {
          title: "Nothing Goes Live on a Failed Check",
          description:
            "Every check is signed off before your staff arrive. If a test fails, the issue is fixed before go-live, or the affected system stays on its previous setup until it is. You receive a go-live summary listing every test and its result.",
        },
      },
    },
    {
      type: "team",
      id: "team",
      head: {
        tag: "Our Team and Accreditation",
        heading: "75+ engineers behind every move,\nacross every system you run.",
        highlightLast: 5,
        subhead:
          "The engineers who move your equipment are the same specialists who configure it, from servers and switches to meeting rooms and SIRA-approved CCTV.",
      },
      teams: [
        { id: "it-engineers", title: "IT Engineers", description: "Servers, storage, workstations and user access", icon: `${ENG}/it-engineer.svg` },
        { id: "network-engineers", title: "Network Engineers", description: "Switching, routing, Wi-Fi and internet line cutover", icon: `${ENG}/network-engineer.svg` },
        { id: "av-engineers", title: "AV Engineers", description: "Meeting rooms, displays and conferencing reinstalled and tested", icon: `${ENG}/av-engineer.svg` },
        { id: "sira-engineers", title: "SIRA-Approved Engineers", description: "CCTV and access control moved and recommissioned", icon: `${ENG}/sira-engineer.svg` },
        { id: "cybersecurity-experts", title: "Cybersecurity Experts", description: "Firewalls and VPN reconfigured for the new site", icon: `${ENG}/cybersecurity-expert.svg` },
        { id: "remote-support", title: "Remote Support Team", description: "Helpdesk cover for your staff on the first working day", icon: `${ENG}/remote-support.svg` },
      ],
      accreditation: {
        title: "Key accreditation",
        subtitle: "Authorised partner and certified across the platforms we maintain for you.",
      },
    },
    {
      type: "reviews",
      id: "reviews",
      head: { tag: "Client Reviews", heading: `Trusted by\n${portfolioFormatted.clients}+ Dubai Businesses`, highlightLast: 3, subhead: "" },
    },
    {
      type: "related",
      id: "related",
      head: {
        tag: "Related Services",
        heading: "Before and After Your Move",
        highlightLast: 2,
        subhead: "Services clients often add when they plan a new office or settle into one.",
      },
      items: [
        { icon: "<path d=\"M12 12h.01\"></path> <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"></path> <path d=\"M22 13a18.15 18.15 0 0 1-20 0\"></path> <rect height=\"14\" rx=\"2\" width=\"20\" x=\"2\" y=\"6\"></rect>", title: "IT AMC Services", href: "/it-amc-dubai" },
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>", title: "IT Outsourcing", href: "/it-outsourcing-dubai" },
        { icon: "<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"></path> <circle cx=\"12\" cy=\"12\" r=\"10\"></circle>", title: "IT Consulting", href: "/it-consulting" },
        { icon: "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"></path>", title: "24/7 IT Monitoring (NOC)", href: "/24-7-it-monitoring-noc-dubai" },
        { icon: "<path d=\"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z\"></path> <path d=\"M21 16v2a4 4 0 0 1-4 4h-5\"></path>", title: "On-Call and 24/7 IT Support", href: "/on-call-it-support-dubai" },
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <polyline points=\"16 11 18 13 22 9\"></polyline>", title: "Resident and On-Site Engineers", href: "/resident-onsite-engineers-dubai" },
        { icon: "<path d=\"M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1\"></path> <path d=\"M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9\"></path> <path d=\"M21 21v-2h-4\"></path> <path d=\"M3 5h4V3\"></path> <path d=\"M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3\"></path>", title: "Structured Cabling", href: "/structured-cabling-company" },
        { icon: "<rect height=\"6\" rx=\"1\" width=\"6\" x=\"16\" y=\"16\"></rect> <rect height=\"6\" rx=\"1\" width=\"6\" x=\"2\" y=\"16\"></rect> <rect height=\"6\" rx=\"1\" width=\"6\" x=\"9\" y=\"2\"></rect> <path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"></path> <path d=\"M12 12V8\"></path>", title: "Switching and Routing", href: "/switching-and-routing-solutions" },
      ],
    },
    {
      type: "faq",
      id: "faq",
      head: { tag: "FAQs", heading: "Common Questions on IT Office Relocation", highlightLast: 3, subhead: "" },
      items: [
        {
          question: "How long does an office IT relocation take in Dubai?",
          answer:
            "A small or mid-sized office usually moves over a single weekend. Preparation starts several weeks earlier so cabling and internet lines are ready on time. Larger projects with server rooms or several floors move in planned phases.",
        },
        {
          question: "How much does an office IT relocation cost in Dubai?",
          answer:
            "Cost depends on the number of workstations and servers, the distance between sites, the cutover window, and any cabling, AV or security work at the new office. We quote after surveying both locations, and the written quote lists exactly what is included.",
        },
        {
          question: "How far in advance should we plan our IT office move?",
          answer:
            "Start the IT plan as soon as you sign the new lease. Internet line activation and cabling need lead time to schedule. Planning early sets the task order and secures a realistic cutover date.",
        },
        {
          question: "Can you move our IT before the new office fit-out is finished?",
          answer:
            "Yes, once the server room and cabling paths are complete. Painting and furniture assembly can continue around the technology setup, and racks stay sealed and protected until dusty work on site has finished.",
        },
        {
          question: "Can you relocate our IT between Dubai and other emirates?",
          answer:
            "Yes. We handle moves between Dubai and other emirates such as Abu Dhabi and Sharjah. Transit time is built into the cutover schedule, and the same engineering team runs the survey and the reinstallation.",
        },
        {
          question: "Will our phone numbers stay the same after the move?",
          answer:
            "Numbers are usually retained when lines move with your current telecom provider, which confirms eligibility once it receives the transfer request. After approval, we reconfigure your phone system so extensions and direct lines work as before.",
        },
        {
          question: "How is our data protected during the move?",
          answer:
            "Every server is backed up and the backups are verified before shutdown. Storage drives stay under the direct supervision of our technical staff in transit, and system checks confirm your files are accessible after start-up.",
        },
        {
          question: "Do you handle IT moves for small offices?",
          answer:
            "Yes. We move small offices as well as larger facilities. Relocating a few desks, routers and printers often wraps up in one evening, with the same labelling and post-move testing as a larger move.",
        },
        {
          question: "Can you work alongside our general office movers?",
          answer:
            "Yes. We work to the same schedule as your furniture movers or logistics provider. They move desks and furniture, and we handle the shutdown, packing and setup of sensitive hardware.",
        },
        {
          question: "Can you move our AV, CCTV and access control systems too?",
          answer:
            "Yes. One GS IT team covers IT, audio-visual, CCTV and access control, so meeting rooms and security systems are moved, reconnected and tested along with your network. SIRA-approved engineers handle CCTV where required.",
        },
        {
          question: "Do you provide a written plan before the move?",
          answer:
            "Yes. After the site survey you receive a written move plan with the move order, downtime windows and a named owner for each task. It is agreed with you before any equipment is shut down.",
        },
        {
          question: "What should we look for when comparing IT relocation companies in the UAE?",
          answer:
            "Choose a partner that runs the site survey, planning and reinstallation as one job. It should assess both locations, give you a written plan, and test your network and applications before sign-off.",
        },
        {
          question: "Do you provide IT support after the relocation is complete?",
          answer:
            "Yes. Post-move support covers any issues linked to the relocation. Ongoing maintenance and monitoring run under a separate IT AMC, which many clients start once they settle into the new office.",
        },
      ],
    },
    {
      type: "callback",
      id: "get-a-quote",
      image: `${IMG}/it-relocation-cta-background.webp`,
      imageRatio: 0.383,
      mobileImage: `${IMG}/it-relocation-cta-background-mobile.webp`,
      mobileImageRatio: 0.696,
      tag: "Plan Your Move",
      heading: "Shifting Offices in the UAE?\nPlan the IT Side With Us.",
      highlightLast: 6,
      text: "Planning and site survey · Secure transport · Reconnection and testing · Handover with updated records",
      // button: { text: "Get a relocation quote", href: "#cb-name" }, // Hidden: the form beside this section is the only action
      form: {
        title: "Request a Call Back",
        subtitle: "Tell us about your current office and the new address",
        submitText: "Request Call Back",
        fields: [
          { name: "name", label: "Name", type: "text", required: true, autoComplete: "name", half: true },
          { name: "company", label: "Company", type: "text", autoComplete: "organization", half: true },
          { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
          { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
          {
            name: "requirement",
            label: "Requirement Details",
            type: "textarea",
            rows: 3,
            placeholder: "Current office, new address, move date, number of users and anything else we should know",
          },
        ],
      },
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
      "@type": "WebPage",
      "@id": `${SITE}/it-relocation#webpage`,
      url: `${SITE}/it-relocation`,
      name: "Office IT Relocation Services in Dubai | GS IT",
      description: "Office IT relocation services in Dubai. GS IT plans, moves, reconnects and tests your servers, network and workstations, with after-hours cutovers and full documentation.",
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "GS IT",
        publisher: {
          "@id": `${SITE}/#organization`
        }
      },
      publisher: {
        "@id": `${SITE}/#organization`
      },
      about: {
        "@id": `${SITE}/it-relocation#service`
      },
      breadcrumb: {
        "@id": `${SITE}/it-relocation#breadcrumb`
      },
      mainEntity: {
        "@id": `${SITE}/it-relocation#service`
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${SITE}/it-relocation#primaryimage`,
        url: `${SITE}/assets/images/it-relocation/it-relocation-og.jpg`,
        width: 1200,
        height: 630,
        caption: "GS IT engineers moving a crated server rack through a data centre"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/it-relocation#breadcrumb`,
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
          name: "Managed IT Services",
          item: `${SITE}/managed-it-services-dubai`
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "IT Relocation",
          item: `${SITE}/it-relocation`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/it-relocation#service`,
      name: "Office IT Relocation Services in Dubai",
      serviceType: [
        "Office IT relocation",
        "Server room relocation",
        "Data centre relocation",
        "IT equipment moving"
      ],
      description: "GS IT plans, moves, reconnects and tests office servers, networks, workstations and phones across Dubai and the UAE, with after-hours cutovers and full documentation.",
      url: `${SITE}/it-relocation`,
      image: `${SITE}/assets/images/it-relocation/it-relocation-og.jpg`,
      mainEntityOfPage: {
        "@id": `${SITE}/it-relocation#webpage`
      },
      provider: {
        "@id": `${SITE}/#organization`
      },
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
      isRelatedTo: [
        {
          "@type": "Service",
          name: "On-Call & 24/7 IT Support",
          url: `${SITE}/on-call-it-support-dubai`
        },
        {
          "@type": "Service",
          name: "Resident & On-Site Engineers",
          url: `${SITE}/resident-onsite-engineers-dubai`
        },
        {
          "@type": "Service",
          name: "IT AMC",
          url: `${SITE}/it-amc-dubai`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/it-relocation#faq`,
      isPartOf: {
        "@id": `${SITE}/it-relocation#webpage`
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How long does an office IT relocation take in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A small or mid-sized office usually moves over a single weekend. Preparation starts several weeks earlier so cabling and internet lines are ready on time. Larger projects with server rooms or several floors move in planned phases."
          }
        },
        {
          "@type": "Question",
          name: "How much does an office IT relocation cost in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cost depends on the number of workstations and servers, the distance between sites, the cutover window, and any cabling, AV or security work at the new office. We quote after surveying both locations, and the written quote lists exactly what is included."
          }
        },
        {
          "@type": "Question",
          name: "How far in advance should we plan our IT office move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Start the IT plan as soon as you sign the new lease. Internet line activation and cabling need lead time to schedule. Planning early sets the task order and secures a realistic cutover date."
          }
        },
        {
          "@type": "Question",
          name: "Can you move our IT before the new office fit-out is finished?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, once the server room and cabling paths are complete. Painting and furniture assembly can continue around the technology setup, and racks stay sealed and protected until dusty work on site has finished."
          }
        },
        {
          "@type": "Question",
          name: "Can you relocate our IT between Dubai and other emirates?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We handle moves between Dubai and other emirates such as Abu Dhabi and Sharjah. Transit time is built into the cutover schedule, and the same engineering team runs the survey and the reinstallation."
          }
        },
        {
          "@type": "Question",
          name: "Will our phone numbers stay the same after the move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Numbers are usually retained when lines move with your current telecom provider, which confirms eligibility once it receives the transfer request. After approval, we reconfigure your phone system so extensions and direct lines work as before."
          }
        },
        {
          "@type": "Question",
          name: "How is our data protected during the move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every server is backed up and the backups are verified before shutdown. Storage drives stay under the direct supervision of our technical staff in transit, and system checks confirm your files are accessible after start-up."
          }
        },
        {
          "@type": "Question",
          name: "Do you handle IT moves for small offices?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We move small offices as well as larger facilities. Relocating a few desks, routers and printers often wraps up in one evening, with the same labelling and post-move testing as a larger move."
          }
        },
        {
          "@type": "Question",
          name: "Can you work alongside our general office movers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We work to the same schedule as your furniture movers or logistics provider. They move desks and furniture, and we handle the shutdown, packing and setup of sensitive hardware."
          }
        },
        {
          "@type": "Question",
          name: "Can you move our AV, CCTV and access control systems too?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. One GS IT team covers IT, audio-visual, CCTV and access control, so meeting rooms and security systems are moved, reconnected and tested along with your network. SIRA-approved engineers handle CCTV where required."
          }
        },
        {
          "@type": "Question",
          name: "Do you provide a written plan before the move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. After the site survey you receive a written move plan with the move order, downtime windows and a named owner for each task. It is agreed with you before any equipment is shut down."
          }
        },
        {
          "@type": "Question",
          name: "What should we look for when comparing IT relocation companies in the UAE?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Choose a partner that runs the site survey, planning and reinstallation as one job. It should assess both locations, give you a written plan, and test your network and applications before sign-off."
          }
        },
        {
          "@type": "Question",
          name: "Do you provide IT support after the relocation is complete?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Post-move support covers any issues linked to the relocation. Ongoing maintenance and monitoring run under a separate IT AMC, which many clients start once they settle into the new office."
          }
        }
      ]
    }
  ],
};
