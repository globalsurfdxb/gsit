// Generated word for word from the design handoff (ai-41-ganesh-gsit-managed-it-handoff/pages/it-relocation.html).
import type { ManagedItPage } from "@/app/components/ManagedIt/types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { businessRef } from "@/app/components/common/businessSchema";

const IMG = "/assets/images/it-relocation";
const ENG = "/assets/images/itamc/engineers";
const PAGE_URL = `${CANONICAL_SITE}/it-relocation`;
const TITLE = "IT Relocation Services in Dubai | IT Moving Company | GS IT";
const DESCRIPTION =
  "GS IT provides professional IT relocation services in Dubai, ensuring secure equipment transfers, seamless system redeployment and minimal downtime. Get a quote.";
// Share text from the SEO handoff (OG and Twitter use the same)
const SHARE_TITLE = "Office IT Relocation in Dubai, Planned and Tested | GS IT";
const SHARE_DESCRIPTION =
  "One GS IT engineering team surveys both sites, moves your servers, network and workstations after hours, and tests every system before your staff log in.";
// One alt for the hero on every screen, the share image and the schema image
const HERO_ALT = "Mover in a hi-vis vest pulling a shrink-wrapped server rack on a pallet jack through an office";
const HERO = { src: `${IMG}/it-relocation-server-rack-move-hero.webp`, width: 1920, height: 792 };
// Phones: right side of the hero, without the white fade on the left
const HERO_MOBILE = { src: `${IMG}/it-relocation-server-rack-move-hero-mobile.webp`, width: 900, height: 1003 };
// Share image and schema image: the mobile banner
const OG_IMAGE = HERO_MOBILE.src;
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
    ogTitle: SHARE_TITLE,
    ogDescription: SHARE_DESCRIPTION,
    image: OG_IMAGE,
    imageType: "image/webp",
    imageWidth: HERO_MOBILE.width,
    imageHeight: HERO_MOBILE.height,
    imageAlt: HERO_ALT,
    twitterTitle: SHARE_TITLE,
    twitterDescription: SHARE_DESCRIPTION,
  },
  hero: {
    tag: "Office IT Relocation · Dubai & UAE",
    heading: "Office IT Relocation\nServices in Dubai",
    highlightLast: 3,
    description:
      "Plan your office IT relocation with GS IT and move with less disruption to your business. We transport, reconnect and test servers, networks, workstations and phones for offices across the UAE, with after-hours cutovers that help limit downtime.",
    buttons: [
      { text: "Get a relocation quote", href: "#get-a-quote", outline: false },
      { text: "See our services", href: "#services", outline: true },
    ],
    points: [
      {
        value: `${portfolioData.years}+ Years`,
        desc: "Serving businesses across the UAE",
      },
      { value: "End-to-End", desc: "Planning, transport and testing" },
      { value: "After-Hours", desc: "Evening and weekend cutovers" },
      { value: "Documented", desc: "Asset register and port maps at handover" },
    ],
    image: { ...HERO, alt: HERO_ALT },
    mobileImage: { ...HERO_MOBILE, alt: HERO_ALT },
    noFade: true, // no white overlay over the banner photo on desktop
    tabletOverlay: true, // below desktop (768–1279px): white fade from the left so the copy stays readable
  },
  trustedBy: [
    {
      src: "/assets/images/clients/tiger-group-logo.svg",
      alt: "Tiger Group logo",
    },
    {
      src: "/assets/images/clients/noon-minutes-logo.svg",
      alt: "noon Minutes logo",
    },
    { src: "/assets/images/clients/icbc-logo.svg", alt: "ICBC logo" },
    { src: "/assets/images/clients/innovo-logo.svg", alt: "Innovo logo" },
    {
      src: "/assets/images/clients/al-futtaim-logo.svg",
      alt: "Al-Futtaim logo",
    },
  ],
  sections: [
    {
      type: "intro",
      id: "overview",
      overview: {
        tag: "Overview",
        heading: "End-to-End IT Relocation \nWith a Single Partner",
        highlightLast: 3,
        paragraphs: [
          {
            text: "GS IT's office IT relocation services cover the physical move and the technical restart at your new address in the UAE. One team manages the site surveys, cabling, transport and reinstallation, giving your business one point of contact throughout the move.",
            links: [
              {
                text: "cabling",
                href: "/structured-cabling-company",
              },
            ],
          },
        ],
        // One still photo (no crossfade)
        images: [
          {
            src: `${IMG}/it-equipment-packing-barcode-scan.jpg`,
            alt: "Technicians scanning and logging a boxed server marked fragile before an office move",
            width: 1193,
            height: 918,
          },
        ],
      },
      benefits: {
        head: {
          tag: "",
          heading: "What a Managed Move\nChanges for Your Team",
          highlightLast: 4,
          subhead:
            "Office moves involve movers, cabling, telecom and IT, often working to separate schedules. GS IT brings them together and takes responsibility for both the physical transfer and the technical restart.",
        },
        cardHeading: "h3", // SEO: card titles as h3
        cards: [
          {
            icon: '<rect height="4" rx="1" ry="1" width="8" x="8" y="2"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path>',
            title: "Engineer-Led Planning",
            description:
              "A review of your servers and network sets a clear order for the move.",
            gradient: GRADIENTS[0],
          },
          {
            icon: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"></path><path d="m7.5 4.27 9 5.15"></path>',
            title: "No Packing for Your Staff",
            description:
              "Our crews disconnect, label and pack the workstations at the agreed shutdown.",
            gradient: GRADIENTS[1],
          },
          {
            icon: '<circle cx="16" cy="16" r="6"></circle><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"></path><path d="M16 2v4"></path><path d="M8 2v4"></path><path d="M3 10h5"></path><path d="M17.5 17.5 16 16.3V14"></path>',
            title: "Timed to Your Calendar",
            description:
              "Moving after hours keeps your team productive during the working day.",
            gradient: GRADIENTS[2],
          },
          {
            icon: '<circle cx="12" cy="12" r="10"></circle><path d="m16 12-4-4-4 4"></path><path d="M12 16V8"></path>',
            title: "Upgrades During the Move",
            description:
              "Aging firewalls and switches can be replaced in the same shutdown.",
            gradient: GRADIENTS[3],
          },
        ],
        outcome: {
          tag: "The Outcome:",
          title: "Ready for the First Working Day",
          description:
            "Your team logs in at the new office to working email, files, phones and printers.",
          badges: ["One plan", "One team", "One set of records"],
        },
      },
    },
    {
      type: "tagCards",
      id: "services",
      head: {
        tag: "What We Move",
        heading: "IT Moving Services\nBuilt for Continuity",
        highlightLast: 3,
        subhead:
          "Book a single service or combine several into a full office move, with the scope set by your equipment and sites.",
      },
      items: [
        {
          tag: "Planning",
          title: "IT Consultation & Move Planning",
          description:
            "Engineers review your setup and agree what moves, what is upgraded and what retires.",
        },
        {
          tag: "Critical systems",
          title: "Data Center Relocation",
          description:
            "Critical systems move in a controlled sequence that protects data and limits time offline.",
        },
        {
          tag: "Racks & servers",
          title: "Server Room Relocation",
          description:
            "Racks and servers return to service in the new room with their existing configuration.",
        },
        {
          tag: "Transport",
          title: "IT Equipment Transportation",
          description:
            "Anti-static packaging, padded vehicles and itemized logging protect hardware in transit.",
        },
        {
          tag: "Disposal",
          title: "Decommissioning & Secure Disposal",
          description:
            "Surplus hardware is wiped and retired, with a record of each device for your audit trail.",
        },
        {
          tag: "New site",
          title: "Structured Cabling & Connectivity",
          description:
            "Tested data points and patching give your equipment a working connection on arrival. Learn more",
          isDarkTag: true,
          href: "/structured-cabling-company",
        },
      ],
      box: {
        title: "How Your Move Is Quoted",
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
        text: "An early site survey leaves enough time to arrange cabling, internet lines and a suitable move date.",
        button: { text: "Request a site survey", href: "#get-a-quote" },
      },
    },
    {
      type: "iconGrid",
      id: "relocation-types",
      head: {
        tag: "IT Relocation Types",
        heading: "Support for Office Moves\nof Different Sizes & Scopes",
        highlightLast: 5,
        subhead:
          "We scope each move around where you are going and which systems must stay online while you get there.",
        variant: "stack",
      },
      items: [
        {
          icon: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path><path d="M10 6h4"></path><path d="M10 10h4"></path><path d="M10 14h4"></path><path d="M10 18h4"></path>',
          title: "Full Office Relocation",
          text: "Your complete IT setup moves to a new building, with cutover set for quiet hours.",
        },
        {
          icon: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"></path><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"></path><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"></path>',
          title: "Floor or Unit Change",
          text: "Moves within the same tower still need fresh port maps and a full network test.",
        },
        {
          icon: '<path d="m8 6 4-4 4 4"></path><path d="M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22"></path><path d="m20 22-5-5"></path>',
          title: "Office Consolidation",
          text: "Two or more sites merge into one office with shared servers and a single network.",
        },
        {
          icon: '<rect height="6" rx="1" width="6" x="16" y="16"></rect><rect height="6" rx="1" width="6" x="2" y="16"></rect><rect height="6" rx="1" width="6" x="9" y="2"></rect><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path><path d="M12 12V8"></path>',
          title: "New Branch Setup",
          text: "A new office connects to your main site through secure links and shared access.",
        },
        {
          icon: '<rect height="8" rx="2" ry="2" width="20" x="2" y="2"></rect><rect height="8" rx="2" ry="2" width="20" x="2" y="14"></rect><line x1="6" x2="6.01" y1="6" y2="6"></line><line x1="6" x2="6.01" y1="18" y2="18"></line>',
          title: "Server Room Move Only",
          text: "Only the server room or rack relocates while desks and users stay where they are.",
        },
        {
          icon: '<path d="m14 10 7-7"></path><path d="M20 10h-6V4"></path><path d="m3 21 7-7"></path><path d="M4 14h6v6"></path>',
          title: "Downsizing to a Smaller Office",
          text: "Surplus hardware is retired and the equipment you keep is consolidated into fewer racks.",
        },
        {
          icon: '<circle cx="6" cy="19" r="3"></circle><circle cx="18" cy="5" r="3"></circle><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"></path>',
          title: "Move Between Emirates",
          text: "Dubai to Abu Dhabi, Sharjah or the Northern Emirates, with transit time built into the plan.",
        },
      ],
      last: {
        title: "Not Sure Which Fits?",
        text: "Tell us where you are moving and we will recommend the right scope.",
        href: "#get-a-quote",
      },
    },
    {
      type: "comparison",
      id: "comparison",
      footerHeading: "h3", // SEO: "The multi-party move" and "GS IT Relocation" as h3
      data: {
        header: {
          tag: "Why Choose GS IT for Relocation",
          heading: "More Than Transport,\nA Complete IT Handover",
          highlightLast: 4,
          subhead:
            "Office movers and IT contractors often cover only part of a relocation. A specialist IT relocation partner takes responsibility for the technical work before, during and after the move.",
        },
        columns: [
          "MOVE TASK",
          "GENERAL OFFICE MOVER",
          "IT-ONLY CONTRACTOR",
          "GS IT Relocation",
        ],
        badge: "Specialist",
        highlight: { title: "GS IT Relocation", sub: "Move, reconnect, test" },
        ariaLabel: "Comparison of IT relocation coverage across provider types",
        rows: [
          {
            id: "packing",
            coverageArea: "Packing and transport of IT equipment",
            typicalITAMC: { status: "covered", text: "Covered" },
            specialistAVELV: { status: "not-covered", text: "Not covered" },
            gsIt360: {
              status: "covered",
              text: "Covered, with every item logged",
            },
          },
          {
            id: "shutdown",
            coverageArea: "Shutdown, labeling and port mapping",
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
            gsIt360: {
              status: "covered",
              text: "Coordinated with your provider",
            },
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
            gsIt360: {
              status: "covered",
              text: "Logins, apps and phones tested",
            },
          },
          {
            id: "records",
            coverageArea: "Records at handover",
            typicalITAMC: { status: "count", text: "Inventory list" },
            specialistAVELV: { status: "count", text: "Varies" },
            gsIt360: {
              status: "covered",
              text: "Asset register and port maps",
            },
          },
          {
            id: "support",
            coverageArea: "Support after the move",
            typicalITAMC: { status: "count", text: "None" },
            specialistAVELV: { status: "count", text: "Separate arrangement" },
            gsIt360: {
              status: "covered",
              text: "Move fixes included, AMC available",
            },
          },
        ],
        footers: {
          left: {
            title: "The Multi-Party Move",
            description:
              "Movers, cabling crews and IT support on separate schedules. Coordination falls on you.",
          },
          right: {
            title: "GS IT Relocation",
            description:
              "A single point of contact coordinates the move, reconnection and testing.",
          },
        },
      },
    },
    {
      type: "tiers",
      id: "cutover",
      data: {
        header: {
          tag: "Cutover Options",
          heading: "Match the Move\nto Your Working Hours",
          highlightLast: 4,
          subhead:
            "The right approach depends on how much downtime your team can accept and which systems must stay available.",
        },
        topBanner: {
          icon: '<circle cx="16" cy="16" r="6"></circle><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"></path><path d="M16 2v4"></path><path d="M8 2v4"></path><path d="M3 10h5"></path><path d="M17.5 17.5 16 16.3V14"></path>',
          time: "1 weekend",
          description:
            "Typical cutover window for a small or mid-sized office. Larger sites move in planned phases.",
        },
        labels: { metric: "Staff downtime", approach: "How it runs" },
        priorityLevels: [
          {
            id: "high-priority",
            priorityLabel: "Fastest",
            title: "Single Weekend Cutover",
            description:
              "For small or mid-sized offices with a single server room.",
            onsiteSupportTime: "Weekend only",
            resolutionApproachTitle: "Friday shutdown, Monday go-live",
            resolutionApproachDesc:
              "Systems shut down on Friday evening and are tested by Monday morning.",
          },
          {
            id: "medium-priority",
            priorityLabel: "Balanced",
            title: "Phased by Department",
            description: "A practical choice when some teams cannot pause work.",
            onsiteSupportTime: "Per team",
            resolutionApproachTitle: "Moves in planned stages",
            resolutionApproachDesc:
              "Departments relocate in turn while core shared systems remain available.",
          },
          {
            id: "low-priority",
            priorityLabel: "Lowest risk",
            title: "Parallel Running",
            description: "Suits businesses with client systems online 24/7.",
            onsiteSupportTime: "Near zero",
            resolutionApproachTitle: "New site verified first",
            resolutionApproachDesc:
              "The new site is built and tested first, which keeps the final switchover short.",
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
        subhead:
          "Survey findings, labels and records carry through each stage, giving our engineers an accurate reference when they reconnect your systems.",
        variant: "stackRule",
      },
      items: [
        {
          title: "Site Survey & Audit",
          text: "We audit both sites and record your hardware, cabling and network links.",
        },
        {
          title: "Move Plan & Schedule",
          text: "A written plan sets the move order, downtime windows and a named owner for each task.",
        },
        {
          title: "Backup & Labeling",
          text: "Engineers back up and verify your data, and label each device and cable.",
        },
        {
          title: "Shutdown & Transport",
          text: "Systems shut down in order, then travel packed and secured to the new site.",
        },
        {
          title: "Reinstallation & Setup",
          text: "Racks, desks and network settings return to the agreed layout, ready for final testing.",
        },
        {
          title: "Testing & Handover",
          text: "Final tests confirm logins and core apps, followed by a handover of updated records.",
        },
      ],
      box: {
        title: "Keep the New Office Running",
        text: "After go-live, an IT AMC gives you a proactive helpdesk, preventive maintenance and fast local support at the new address.",
        button: { text: "View IT AMC plans", href: "/it-amc-dubai" },
        checks: [
          "Fixes linked to the move are included in scope.",
          "Updated records supplied at handover.",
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
        heading: "Confirmed Before Arrival,\nTested Before Go-Live",
        highlightLast: 3,
        subhead:
          "Limited rack power or an inactive internet line can delay an entire office move. Identifying these issues early protects your move date and your team's first day at the new office.",
      },
      fit: {
        business: {
          title: "Before Equipment Arrives",
          items: [
            {
              title: "Power & UPS",
              description:
                "Dedicated circuits and UPS runtime confirmed",
            },
            {
              title: "Server Room Cooling",
              description:
                "Cooling capacity checked against heat load",
            },
            {
              title: "Cabling & Data Ports",
              description:
                "Cable runs certified and desk ports mapped",
            },
            {
              title: "Internet Lines",
              description:
                "Line speed verified against your contract",
            },
            {
              title: "Access Routes",
              description:
                "Loading bays, lifts and paths cleared for racks",
            },
            {
              title: "Physical Security",
              description:
                "Server room locks and access control active on site",
            },
          ],
        },
        challenges: {
          title: "Before Staff Log In",
          type: "check",
          items: [
            {
              title: "User Access",
              description: "Logins and department shared drives verified",
            },
            {
              title: "Email",
              description:
                "Mail flow tested on desktop and mobile",
            },
            {
              title: "Printers",
              description:
                "Printers mapped and tested on staff devices",
            },
            {
              title: "Business Applications",
              description: "Core applications open and respond as expected",
            },
            {
              title: "Remote Access",
              description:
                "VPN access tested from outside the office",
            },
            {
              title: "Phones",
              description:
                "Desk phones registered and call routing tested",
            },
          ],
        },
        listHeading: "h3", // SEO: "Before Equipment Arrives" and "Before Staff Log In" as h3
        note: {
          title: "Issues Resolved Before Go-Live",
          description:
            "Checks are completed before your staff arrive, and any failed test is resolved or given an agreed workaround before that system goes live. You receive a go-live summary with the result of each test.",
        },
      },
    },
    {
      type: "team",
      id: "team",
      head: {
        tag: "Our Team",
        heading: "100+ Certified Engineers\nBehind Your Office Move",
        highlightLast: 4,
        subhead:
          "Our engineers reinstall and configure your servers, network, meeting rooms and security systems at the new office, including SIRA-approved CCTV in Dubai.",
      },
      teams: [
        {
          id: "it-engineers",
          title: "IT Engineers",
          description: "Servers, storage, workstations and user access",
          icon: `MonitorSmartphone`,
        },
        {
          id: "network-engineers",
          title: "Network Engineers",
          description: "Switching, routing, Wi-Fi and internet line cutover",
          icon: `Network`,
        },
        {
          id: "av-engineers",
          title: "AV Engineers",
          description:
            "Meeting rooms, displays and conferencing reinstalled and tested",
          icon: `TvMinimal`,
        },
        {
          id: "sira-engineers",
          title: "ELV Engineers",
          description: "Access control, communication and CCTV, with SIRA approval in Dubai",
          icon: `Cctv`,
        },
        {
          id: "cybersecurity-experts",
          title: "Cybersecurity Experts",
          description: "Firewalls and VPN reconfigured for the new site",
          icon: `ShieldCheck`,
        },
        {
          id: "remote-support",
          title: "Remote Support Team",
          description: "Helpdesk cover for your staff on the first working day",
          icon: `Headset`,
        },
      ],
      accreditation: {
        title: "Key Accreditations",
        subtitle:
          "Engineer certifications and GS IT partner accreditations across IT, networking, ELV and AV platforms.",
      },
    },
    {
      type: "reviews",
      id: "reviews",
      head: {
        tag: "Client Reviews",
        heading: `Trusted by\n${portfolioFormatted.clients}+ UAE Businesses`,
        highlightLast: 3,
        subhead: "",
      },
    },
    {
      type: "related",
      id: "related",
      head: {
        tag: "Related Services",
        heading: "Before & After Your Move",
        highlightLast: 2,
        subhead:
          "Services clients often add when they plan a new office or settle into one.",
      },
      items: [
        {
          icon: '<path d="M12 12h.01"></path> <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"></path> <path d="M22 13a18.15 18.15 0 0 1-20 0"></path> <rect height="14" rx="2" width="20" x="2" y="6"></rect>',
          title: "IT AMC Services",
          href: "/it-amc-dubai",
        },
        {
          icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path> <circle cx="9" cy="7" r="4"></circle> <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path> <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
          title: "IT Outsourcing",
          href: "/it-outsourcing-dubai",
        },
        {
          icon: '<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"></path> <circle cx="12" cy="12" r="10"></circle>',
          title: "IT Consulting",
          href: "/it-consulting",
        },
        {
          icon: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path>',
          title: "24/7 IT Monitoring (NOC)",
          href: "/24-7-it-monitoring-noc-dubai",
        },
        {
          icon: '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"></path> <path d="M21 16v2a4 4 0 0 1-4 4h-5"></path>',
          title: "On-Call & 24/7 IT Support",
          href: "/oncall-it-support-dubai",
        },
        {
          icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path> <circle cx="9" cy="7" r="4"></circle> <polyline points="16 11 18 13 22 9"></polyline>',
          title: "Resident & On-Site Engineers",
          href: "/resident-it-engineer-amc",
        },
        {
          icon: '<path d="M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1"></path> <path d="M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9"></path> <path d="M21 21v-2h-4"></path> <path d="M3 5h4V3"></path> <path d="M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3"></path>',
          title: "Structured Cabling",
          href: "/structured-cabling-company",
        },
        {
          icon: '<rect height="6" rx="1" width="6" x="16" y="16"></rect> <rect height="6" rx="1" width="6" x="2" y="16"></rect> <rect height="6" rx="1" width="6" x="9" y="2"></rect> <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path> <path d="M12 12V8"></path>',
          title: "Switching & Routing",
          href: "/switching-and-routing-solutions",
        },
      ],
    },
    {
      type: "faq",
      id: "faq",
      head: {
        tag: "FAQs",
        heading: "Common Questions on IT Office Relocation",
        highlightLast: 3,
        subhead: "",
      },
      items: [
        {
          question: "How long does an office IT relocation take in Dubai?",
          answer:
            "A small or mid-sized office usually moves over a single weekend. Preparation starts several weeks earlier so cabling and internet lines are ready on time. Larger enterprises with several floors or multiple server rooms may need more time and move in planned phases.",
        },
        {
          question: "How much does an office IT relocation cost in Dubai?",
          answer:
            "Cost depends on the number of workstations and servers, the distance between sites, the cutover window, and any cabling, AV or security work at the new office. We quote after surveying both locations, and the written quote lists exactly what is included.",
          links: [{ text: "cabling", href: "/structured-cabling-company" }],
        },
        {
          question: "How far in advance should we plan our IT office move?",
          answer:
            "Plan the IT side several weeks before the move, ideally as soon as you sign the new lease. Internet line activation and cabling both need lead time, and an early start leaves room to set a realistic cutover date.",
        },
        {
          question:
            "Can you move our IT before the new office fit-out is finished?",
          answer:
            "Yes, provided the server room, power, cooling and cabling paths are complete. Painting and furniture assembly can continue in other areas, and racks stay protected until dusty work on site has finished.",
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
          links: [
            { text: "phone system", href: "/ip-telephone-solutions-dubai" },
          ],
        },
        {
          question: "How is our data protected during the move?",
          answer:
            "Every server is backed up and the backups are verified before shutdown. Storage drives stay under the direct supervision of our technical staff in transit, and system checks confirm your files are accessible after start-up.",
        },
        {
          question: "Do you handle IT moves for small offices?",
          answer:
            "Yes. We move small offices as well as larger facilities. Relocating a few desks, routers and printers often wraps up in one evening, with the same labeling and post-move testing as a larger move.",
        },
        {
          question: "Can you work alongside our general office movers?",
          answer:
            "Yes. We work to the same schedule as your furniture movers or logistics provider. They move desks and furniture, and we handle the shutdown, packing and setup of sensitive hardware.",
        },
        {
          question: "Can you move our AV, CCTV and access control systems too?",
          answer:
            "Yes. Meeting room audio-visual, CCTV and access control systems can be included in the same move plan as your network. GS IT handles their removal, reinstallation and commissioning at the new office, with SIRA-approved engineers for CCTV in Dubai where required.",
          links: [
            { text: "audio-visual", href: "/audio-video-solutions" },
            { text: "access control", href: "/access-control-systems" },
          ],
        },
        {
          question: "Do you provide a written plan before the move?",
          answer:
            "Yes. You receive a written move plan after the site survey, covering the schedule, responsibilities and expected downtime. No equipment is shut down until you have approved it.",
        },
        {
          question:
            "What should we look for when comparing IT relocation companies in the UAE?",
          answer:
            "Choose a partner that runs the site survey, planning and reinstallation as one job. It should assess both locations, give you a written plan, and test your network and applications before sign-off.",
        },
        {
          question:
            "Do you provide IT support after the relocation is complete?",
          answer:
            "Yes. Post-move support covers any issues linked to the relocation. Ongoing maintenance and monitoring run under a separate IT AMC, which many clients start once they settle into the new office.",
          links: [{ text: "IT AMC", href: "/it-amc-dubai" }],
        },
        {
          question:
            "Do you coordinate with e& (Etisalat) or du for our internet and phone lines?",
          answer:
            "Yes. We coordinate with e& (Etisalat) or du on the line transfer or new activation at your new office, and schedule the cutover around the activation date they confirm. Our engineers then configure your firewall, network and phone system on the new lines and test them before your team logs in.",
        },
      ],
    },
    {
      type: "callback",
      id: "get-a-quote",
      image: `${IMG}/server-rack-trolley-office-lift-lobby.webp`,
      imageAlt: "Mover in a hi-vis vest pushing a shrink-wrapped server rack on a trolley past office lifts",
      imageRatio: 0.383,
      // Phones: right side of the photo, without the white fade on the left
      mobileImage: `${IMG}/server-rack-trolley-office-lift-lobby-mobile.webp`,
      mobileImageRatio: 0.949,
      mobileImageFade: true, // phones: white blend from the photo into the copy
      tag: "Plan Your Move",
      heading: "Shifting Offices\nin the UAE?",
      highlightLast: 3,
      text: "Our engineers manage the IT relocation for you, with a quote based on your systems, sites and timeline.",
      points: ["Planning & site survey", "Secure transport", "Reconnection & testing", "Handover with updated records"],
      note: "*Weekend cutovers, including a single server room, are typically possible for small and mid-sized businesses. Larger enterprises may need more time, and the exact schedule is confirmed in your written move plan.",
      // button: { text: "Get a relocation quote", href: "#cb-name" }, // Hidden: the form beside this section is the only action
      form: {
        title: "Request a Call Back",
        titleAs: "p", // SEO: a <p>, not an <h2>
        subtitle: "Tell us about your current office and the new address",
        submitText: "Submit request",
        fields: [
          {
            name: "name",
            label: "Name",
            type: "text",
            required: true,
            autoComplete: "name",
            half: true,
          },
          {
            name: "company",
            label: "Company",
            type: "text",
            autoComplete: "organization",
            half: true,
          },
          {
            name: "phone",
            label: "Phone number",
            type: "tel",
            required: true,
            autoComplete: "tel",
            half: true,
          },
          {
            name: "email",
            label: "Work email",
            type: "email",
            required: true,
            autoComplete: "email",
            half: true,
          },
          {
            name: "requirement",
            label: "Requirement Details",
            type: "textarea",
            rows: 3,
            placeholder:
              "Current office, new address, move date, number of users and anything else we should know",
          },
        ],
      },
    },
  ],
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      inLanguage: "en-US",
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Office IT Relocation Services in Dubai | GS IT",
      description:
        "Office IT relocation services in Dubai. GS IT plans, moves, reconnects and tests your servers, network and workstations, with after-hours cutovers.",
      inLanguage: "en-US",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      publisher: businessRef,
      about: { "@id": `${PAGE_URL}#service` },
      mainEntity: { "@id": `${PAGE_URL}#service` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${PAGE_URL}#primaryimage`,
        url: `${SITE}${OG_IMAGE}`,
        contentUrl: `${SITE}${OG_IMAGE}`,
        width: HERO_MOBILE.width,
        height: HERO_MOBILE.height,
        caption: HERO_ALT,
      },
    },
    // Hidden for now with every page's breadcrumb schema (schemaFilter)
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${CANONICAL_SITE}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Managed IT Services",
          item: `${CANONICAL_SITE}/managed-it-services-dubai`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "IT Relocation",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Office IT Relocation Services in Dubai",
      serviceType: [
        "Office IT relocation",
        "Server room relocation",
        "Data center relocation",
        "IT equipment transportation",
        "IT decommissioning and secure disposal",
      ],
      description:
        "GS IT plans, moves, reconnects and tests office servers, networks, workstations and phones across Dubai and the UAE, with after-hours cutovers and full documentation.",
      url: PAGE_URL,
      image: `${SITE}${OG_IMAGE}`,
      mainEntityOfPage: { "@id": `${PAGE_URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      isRelatedTo: [
        {
          "@type": "Service",
          name: "IT AMC Services",
          url: `${CANONICAL_SITE}/it-amc-dubai`,
        },
        {
          "@type": "Service",
          name: "Structured Cabling",
          url: `${CANONICAL_SITE}/structured-cabling-company`,
        },
        {
          "@type": "Service",
          name: "On-Call & 24/7 IT Support",
          url: `${CANONICAL_SITE}/oncall-it-support-dubai`,
        },
        {
          "@type": "Service",
          name: "Resident & On-Site Engineers",
          url: `${CANONICAL_SITE}/resident-it-engineer-amc`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      isPartOf: { "@id": `${PAGE_URL}#webpage` },
      mainEntity: [], // filled from the visible FAQ
    },
  ],
};
