// Resident & On-Site IT Engineers in Dubai (/resident-onsite-engineers-dubai), content from the Managed IT handoff
import type { ManagedItPage } from "@/app/components/ManagedIt/types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";

const IMG = "/assets/images/resident-onsite-engineers";
const TITLE = "Resident & On-Site IT Engineers in Dubai | GS IT";
const DESCRIPTION =
  "Resident and on-site IT engineers in Dubai, full-time or on set days. Backed by GS IT's L2/L3 team, with leave cover and full ticket reporting.";
const HERO_ALT = "GS IT on-site engineer supporting staff at their desks in a Dubai office";

const GRADIENT = {
  blue: "linear-gradient(179.92deg, rgba(17, 73, 158, 0.1) 0.07%, rgba(255, 255, 255, 0.1) 109.21%)",
  teal: "linear-gradient(179.93deg, rgba(33, 169, 143, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.92%)",
  lime: "linear-gradient(179.93deg, rgba(156, 203, 59, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 116.15%)",
  red: "linear-gradient(179.93deg, rgba(230, 62, 49, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.4%)",
};

export const residentOnsiteEngineers: ManagedItPage = {
  slug: "resident-onsite-engineers-dubai",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogTitle: TITLE,
    ogDescription: DESCRIPTION,
    image: `${IMG}/resident-onsite-engineers-dubai-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: HERO_ALT,
    twitterTitle: TITLE,
    twitterDescription: DESCRIPTION,
  },
  hero: {
    tag: "Resident and on-site engineers",
    heading: "Resident & On-Site\nIT Engineers in Dubai",
    highlightLast: 4,
    description:
      "GS IT places qualified engineers at your office, full-time or on set days, to manage daily IT support, preventive maintenance and hands-on infrastructure work, backed by our central L2 and L3 team.",
    buttons: [
      { text: "Get a proposal", href: "#get-a-quote", outline: false },
      { text: "See engagement models", href: "#models", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Serving businesses across the UAE" },
      { value: "End-to-End", desc: "Ticket ownership on site" },
      { value: "L1 to L3", desc: "Specialist escalation built in" },
      { value: "Covered", desc: "Leave, absence and replacement" },
    ],
    image: { src: `${IMG}/resident-onsite-engineers-hero.webp`, alt: HERO_ALT, width: 1791, height: 1312 },
    mobileImage: { src: `${IMG}/resident-onsite-engineers-hero-mobile.webp`, alt: HERO_ALT, width: 900, height: 826 },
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
        tag: "Resident and on-site support",
        heading: "When IT Breaks,\nThe Day Stops.",
        highlightLast: 3,
        paragraphs: [
          {
            text: "IT issues rarely announce themselves. One minute everything works, the next your email is down, the boardroom screen won't connect, or a laptop refuses to start minutes before a client call. If the only help available is a remote ticket waiting in a queue, a five-minute fix can quietly become a lost afternoon. A dedicated engineer at your office changes that: they're already on site when something breaks, and they know your systems well enough to resolve it quickly.",
          },
          {
            text: "Beyond firefighting, an on-site engineer keeps small problems from growing. They handle routine maintenance, onboard new starters, look after printers, Wi-Fi and meeting rooms, and flag risks before they turn into downtime, so your team can stay focused on the work that matters.",
          },
        ],
        images: [
          { src: `${IMG}/onsite-engineer-guiding-staff.webp`, alt: "GS IT on-site engineer guiding a staff member at her workstation", width: 1600, height: 1109 },
          { src: `${IMG}/engineer-helping-office-staff.webp`, alt: "GS IT engineer helping office staff with a workstation issue", width: 900, height: 506 },
        ],
      },
      benefits: {
        head: {
          tag: "",
          heading: "When Do You Need\nan On-Site IT Engineer?",
          highlightLast: 4,
          subhead: "Not every IT issue can be solved remotely. These are the signs your business needs a physical presence, not just a remote session.",
          variant: "stack",
        },
        cards: [
          { icon: "<path d=\"m17 2 4 4-4 4\"></path><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"></path><path d=\"m7 22-4-4 4-4\"></path><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"></path>", title: "Recurring IT Issues", description: "Hardware, network, cabling or connectivity problems keep returning and need hands-on attention at your location.", gradient: GRADIENT.blue },
          { icon: "<circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>", title: "Frequent User Support", description: "Employees regularly need help with devices, applications, access, peripherals and other everyday IT issues.", gradient: GRADIENT.teal },
          { icon: "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"></path><path d=\"M12 9v4\"></path><path d=\"M12 17h.01\"></path>", title: "Business-Critical Operations", description: "IT problems can quickly disrupt employees, meetings, operations or customer-facing services.", gradient: GRADIENT.lime },
          { icon: "<path d=\"M16 7h6v6\"></path><path d=\"m22 7-8.5 8.5-5-5L2 17\"></path>", title: "Growing IT Workload", description: "More users, devices and systems mean more requests than a remote queue or a single internal hire can absorb.", gradient: GRADIENT.red },
          { icon: "<circle cx=\"12\" cy=\"10\" r=\"3\"></circle><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path>", title: "Multiple Business Locations", description: "Distributed offices need reliable on-site coverage and the same support standard at every location.", gradient: GRADIENT.blue },
          { icon: "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"></path>", title: "Regular Hands-On Maintenance", description: "Servers, network equipment, workstations and other infrastructure need inspections, maintenance and physical checks.", gradient: GRADIENT.teal },
        ],
        outcome: {
          tag: "The Outcome",
          title: "IT ownership in the room",
          description: "An engineer who knows your people and systems, with GS IT’s L2 and L3 team for escalation.",
          badges: ["On-site L1", "L2 / L3 escalation", "Leave covered"],
        },
      },
    },
    {
      type: "tagCards",
      id: "services",
      head: {
        tag: "Day to Day Activities",
        heading: "What Our\nIT Engineers Deliver",
        highlightLast: 3,
        subhead: "End-to-end on-site support across users and infrastructure, preventive checks, audits and advice. Delivered by your engineer, backed by the central team.",
      },
      items: [
        { tag: "Users and infrastructure", title: "End-to-End User and Infrastructure Support", description: "Desk-side fixes for users, devices, network and servers, handled in person." },
        { tag: "Upkeep", title: "Infrastructure Setup and Upkeep", description: "Printers, Wi-Fi, meeting rooms and new starter setups kept working every day." },
        { tag: "Prevention", title: "Preventive Checks", description: "Backup, antivirus and firewall checks, so problems surface before users notice." },
        { tag: "Records", title: "IT Audit, Inventory and Asset Labelling", description: "An up-to-date asset register, tagged devices and audit-ready records." },
        { tag: "Advice", title: "Consultation and Awareness", description: "Backup, security, DR and BC advice, plus user awareness sessions for your team." },
        {
          tag: "Escalation",
          isDarkTag: true,
          title: "Central IT and L2 / L3 Escalation",
          description: "Specialist problems passed to the central team, with your engineer keeping ownership.",
          href: "#how-it-works",
        },
      ],
      box: {
        title: "How your engagement is scoped",
        text: "We scope every engagement after a short assessment of your environment, then send a written proposal with a fixed monthly fee. It is shaped by:",
        checks: [
          "Number of users and devices",
          "Number of sites to cover",
          "Full-time, set days or on demand",
          "Business hours and working days",
          "Engineer skill level required",
          "Systems in scope, including AV and ELV",
          "Reporting and escalation needs",
        ],
      },
      cta: {
        title: "Need an engineer on site?",
        text: "Tell us about your users, sites and business days and we will propose the right engineer and model.",
        button: { text: "Request a proposal", href: "#get-a-quote" },
      },
    },
    {
      type: "tiers",
      id: "models",
      data: {
        header: {
          tag: "Engagement Models",
          heading: "Resident, Scheduled\nor On Demand",
          highlightLast: 3,
          subhead: "Choose how often you need an engineer on site. Every model includes ticket ownership, escalation to our central team and reporting to your point of contact.",
        },
        topBanner: {
          icon: "<circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>",
          time: "1 owner",
          description: "One named engineer owns your tickets on site | L2 and L3 specialists stand behind every model.",
        },
        labels: { metric: "On site", approach: "How it runs" },
        priorityLevels: [
          {
            id: "high-priority",
            priorityLabel: "Full-time",
            title: "Resident Engineer",
            description: "Suits offices that need hands-on IT support every working day.",
            onsiteSupportTime: "Daily",
            resolutionApproachTitle: "Embedded in your team",
            resolutionApproachDesc: "A dedicated GS IT engineer works from your premises during your business hours and becomes your on-site IT owner.",
          },
          {
            id: "medium-priority",
            priorityLabel: "Set days",
            title: "Scheduled On-Site Engineer",
            description: "Suits smaller offices and branches with steady but lighter workloads.",
            onsiteSupportTime: "Weekly",
            resolutionApproachTitle: "Planned visit days",
            resolutionApproachDesc: "Your engineer is on site on agreed days for support, maintenance and checks, with remote cover in between.",
          },
          {
            id: "low-priority",
            priorityLabel: "As needed",
            title: "On-Demand On-Site Support",
            description: "Suits peaks, projects, or cover while your own IT staff are away.",
            onsiteSupportTime: "Per task",
            resolutionApproachTitle: "Booked when you need it",
            resolutionApproachDesc: "An engineer is scheduled for specific tasks, short projects or leave cover, without a full-time commitment.",
          },
        ],
        disclaimer:
          "Visit frequency, hours and locations are agreed in your proposal. You can move between models as your needs change. For urgent one-off faults, see",
        disclaimerLink: { text: "On-Call & 24/7 IT Support", href: "/on-call-it-support-dubai" },
      },
      cta: {
        title: "Not sure which model fits?",
        text: "We will look at your workload, sites and business hours and recommend the right level of on-site cover.",
        button: { text: "Discuss your requirements", href: "#get-a-quote" },
      },
    },
    {
      type: "steps",
      id: "how-it-works",
      head: {
        tag: "How It Works",
        heading: "Every Issue {{Has a Path.}}",
        highlightLast: 3,
        subhead: "Your engineer owns on-site L1. When an issue needs more, it flows through the team, without you having to manage the handoff.",
        variant: "stackRule",
      },
      items: [
        { title: "On-site L1: engineer handles it", text: "Resolved directly at your premises, hands-on." },
        { title: "Helpdesk / L2: shared team support", text: "Extra hands from the helpdesk when the workload needs it." },
        { title: "L3 / Central IT: specialist depth", text: "Central specialists take on complex problems." },
        { title: "Report: back to your point of contact", text: "Resolution notes and reporting to your point of contact." },
      ],
      box: {
        title: "Add 24/7 Remote Cover",
        text: "Pair your on-site engineer with an IT AMC for remote helpdesk, monitoring and preventive maintenance, with 24/7 cover available under your contract terms.",
        button: { text: "View IT AMC plans", href: "/it-amc-dubai" },
        checks: [
          "One ticket history across on-site and remote work.",
          "The same engineers who know your setup.",
          "Monthly reporting to your point of contact.",
          "One partner for IT, AV, ELV, cloud and security.",
        ],
      },
    },
    {
      type: "iconGrid",
      id: "coverage",
      head: {
        tag: "360° Coverage",
        heading: "One Partner.\nEvery Layer of Your IT.",
        highlightLast: 5,
        subhead: "Your engineer is one person but never working alone. GS IT specialists across IT, AV, ELV, cloud and security support them with escalation, implementation and advice.",
        variant: "stack",
      },
      items: [
        { icon: "<rect height=\"14\" rx=\"2\" width=\"20\" x=\"2\" y=\"6\"></rect><path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"></path>", title: "Managed IT", text: "Helpdesk, ticket ownership and day-to-day operations." },
        { icon: "<rect height=\"8\" rx=\"2\" ry=\"2\" width=\"20\" x=\"2\" y=\"2\"></rect><rect height=\"8\" rx=\"2\" ry=\"2\" width=\"20\" x=\"2\" y=\"14\"></rect><line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"></line><line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"></line>", title: "Networks and Infrastructure", text: "Servers, networks and infrastructure specialists." },
        { icon: "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"></path>", title: "Cloud", text: "Cloud platforms, migration and managed operations." },
        { icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path><path d=\"m9 12 2 2 4-4\"></path>", title: "Cyber Security", text: "Security checks, compliance guidance and escalation." },
        { icon: "<path d=\"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97\"></path><path d=\"M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z\"></path><path d=\"M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15\"></path><path d=\"M2 21v-4\"></path><path d=\"M7 9h.01\"></path>", title: "ELV and Physical Security", text: "Access control, CCTV and intercom expertise." },
        { icon: "<rect height=\"14\" rx=\"2\" width=\"20\" x=\"2\" y=\"3\"></rect><path d=\"M8 21h8\"></path><path d=\"M12 17v4\"></path>", title: "AV and Workplace", text: "Video conferencing and meeting room support." },
        { icon: "<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"></path>", title: "Unified Communications", text: "IP phones, PBX and call routing support." },
      ],
      last: { title: "Your Environment", text: "Tell us what you run and we will match the right engineer to it.", href: "#get-a-quote" },
    },
    {
      type: "comparison",
      id: "compare",
      data: {
        header: {
          tag: "How It Compares",
          heading: "One Engineer.\nA Full IT Team Behind Them.",
          highlightLast: 6,
          subhead: "How a GS IT on-site engineer compares with hiring directly or relying on remote-only support.",
        },
        columns: ["WHAT YOU NEED", "DIRECT HIRE", "REMOTE-ONLY SUPPORT", "GS IT Engineer"],
        badge: "Specialist",
        highlight: { title: "GS IT Engineer", sub: "Resident or on-site" },
        ariaLabel: "Comparison of on-site IT support options",
        rows: [
          {
            id: "hands-on",
            coverageArea: "Hands-on help at your desks",
            typicalITAMC: { status: "covered", text: "Covered" },
            specialistAVELV: { status: "not-covered", text: "Not covered" },
            gsIt360: { status: "covered", text: "Resident or on set days" },
          },
          {
            id: "recruitment",
            coverageArea: "Recruitment, payroll and visas",
            typicalITAMC: { status: "varies", text: "Your cost and effort" },
            specialistAVELV: { status: "count", text: "Not applicable" },
            gsIt360: { status: "covered", text: "Handled by GS IT" },
          },
          {
            id: "leave",
            coverageArea: "Leave and sickness cover",
            typicalITAMC: { status: "not-covered", text: "Gap until they return" },
            specialistAVELV: { status: "covered", text: "Covered remotely" },
            gsIt360: { status: "covered", text: "Planned replacement, central team cover" },
          },
          {
            id: "depth",
            coverageArea: "L2 / L3 specialist depth",
            typicalITAMC: { status: "varies", text: "One person's skills" },
            specialistAVELV: { status: "covered", text: "Covered" },
            gsIt360: { status: "covered", text: "Central IT and L2 / L3 team" },
          },
          {
            id: "av-elv",
            coverageArea: "AV, ELV and security systems",
            typicalITAMC: { status: "varies", text: "Rarely covered" },
            specialistAVELV: { status: "not-covered", text: "Not covered" },
            gsIt360: { status: "covered", text: "In-house specialists" },
          },
          {
            id: "tickets",
            coverageArea: "Ticket visibility and reporting",
            typicalITAMC: { status: "varies", text: "Depends on the person" },
            specialistAVELV: { status: "covered", text: "Covered" },
            gsIt360: { status: "covered", text: "Every ticket tracked" },
          },
          {
            id: "cost",
            coverageArea: "Monthly cost",
            typicalITAMC: { status: "count", text: "Salary plus overheads" },
            specialistAVELV: { status: "count", text: "Varies by contract" },
            gsIt360: { status: "covered", text: "Fixed monthly fee" },
          },
          {
            id: "fit",
            coverageArea: "If the fit is wrong",
            typicalITAMC: { status: "count", text: "New hiring cycle" },
            specialistAVELV: { status: "count", text: "Not applicable" },
            gsIt360: { status: "covered", text: "Replaced with a planned transition" },
          },
        ],
        footers: {
          left: {
            title: "The direct-hire route",
            description: "Salary, visa, leave and replacement risk sit with you, and the skills stop at one person.",
          },
          right: {
            title: "GS IT Engineer",
            description: "One engineer on site, with a full IT team, leave cover and fixed monthly pricing behind them.",
          },
        },
      },
    },
    {
      type: "why",
      id: "why-gs-it",
      head: {
        tag: "Why GS IT",
        heading: "More Than an Engineer.\nA Managed IT Partner.",
        highlightLast: 4,
        subhead: "UAE businesses rely on GS IT for clear accountability, certified expertise and partnerships built to last.",
      },
      items: [
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><circle cx=\"12\" cy=\"12\" r=\"6\"></circle><circle cx=\"12\" cy=\"12\" r=\"2\"></circle>",
          title: "One partner for every layer",
          text: "IT, AV, cybersecurity and ELV sit under one team and one point of contact, so your engineer can bring in the right specialist without you managing several providers.",
        },
        {
          icon: "<path d=\"m17 11-5-5-5 5\"></path><path d=\"m17 18-5-5-5 5\"></path>",
          title: "Escalation to named people",
          text: "Issues move from your engineer to an IT Team Lead and, for critical cases, to GS IT management. They never sit in an anonymous helpdesk queue.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><polyline points=\"12 6 12 12 16 14\"></polyline>",
          title: "Remote cover around the clock",
          text: "Add an IT AMC and a remote support desk picks up tickets outside your engineer’s hours, with 24/7 cover available under your contract terms.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"8\" r=\"6\"></circle><path d=\"M15.477 12.89 17 22l-5-3-5 3 1.523-9.11\"></path>",
          title: "Authorised and certified",
          text: "We are an authorised partner and certified across the networking, security, cloud and AV platforms we maintain, with SIRA-approved CCTV and ELV expertise in house.",
        },
        {
          icon: "<path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\"></path><path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\"></path><path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\"></path><path d=\"M10 6h4\"></path><path d=\"M10 10h4\"></path><path d=\"M10 14h4\"></path><path d=\"M10 18h4\"></path>",
          title: "Same standard at every site",
          text: "From a single office to multi-site operations across the UAE, every location gets the same processes, documentation and reporting.",
        },
        {
          icon: "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\"></path><path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\"></path><path d=\"m21 3 1 11h-2\"></path><path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\"></path><path d=\"M3 4h8\"></path>",
          title: "Long-term relationships",
          text: "Some UAE clients have relied on GS IT support for more than a decade. We build engagements to last, not just to fill a seat.",
        },
      ],
    },
    {
      type: "team",
      id: "accreditations",
      head: {
        tag: "Technology Partners",
        heading: "Certified Across\nthe Platforms You Run.",
        highlightLast: 4,
        subhead: "Your engineer is backed by a team that is an authorised partner and certified across the networking, security, cloud and AV platforms most UAE offices rely on.",
      },
      teams: [],
      accreditation: {
        title: "Key accreditations",
        subtitle: "Authorised partner and certified across the platforms we maintain for you.",
      },
    },
    {
      type: "reviews",
      head: {
        tag: "Client Reviews",
        heading: `Trusted by\n${portfolioFormatted.clients}+ Dubai Businesses`,
        highlightLast: 3,
        subhead: "",
      },
    },
    {
      type: "related",
      id: "related",
      head: {
        tag: "Related Services",
        heading: "Build Your\nSupport Model",
        highlightLast: 2,
        subhead: "Services clients often combine with a resident or on-site engineer.",
      },
      items: [
        { icon: "<path d=\"M12 12h.01\"></path> <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"></path> <path d=\"M22 13a18.15 18.15 0 0 1-20 0\"></path> <rect height=\"14\" rx=\"2\" width=\"20\" x=\"2\" y=\"6\"></rect>", title: "IT AMC Services", href: "/it-amc-dubai" },
        { icon: "<path d=\"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z\"></path> <path d=\"M21 16v2a4 4 0 0 1-4 4h-5\"></path>", title: "On-Call and 24/7 IT Support", href: "/on-call-it-support-dubai" },
        { icon: "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"></path>", title: "24/7 IT Monitoring (NOC)", href: "/24-7-it-monitoring-noc-dubai" },
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>", title: "IT Outsourcing", href: "/it-outsourcing-dubai" },
        { icon: "<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"></path> <circle cx=\"12\" cy=\"12\" r=\"10\"></circle>", title: "IT Consulting", href: "/it-consulting" },
        { icon: "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"></path> <path d=\"M15 18H9\"></path> <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"></path> <circle cx=\"17\" cy=\"18\" r=\"2\"></circle> <circle cx=\"7\" cy=\"18\" r=\"2\"></circle>", title: "IT Relocation", href: "/it-relocation" },
        { icon: "<path d=\"M12 17v4\"></path> <path d=\"m15.2 4.9-.9-.4\"></path> <path d=\"m15.2 7.1-.9.4\"></path> <path d=\"m16.9 3.2-.4-.9\"></path> <path d=\"m16.9 8.8-.4.9\"></path> <path d=\"m19.5 2.3-.4.9\"></path> <path d=\"m19.5 9.7-.4-.9\"></path> <path d=\"m21.7 4.5-.9.4\"></path> <path d=\"m21.7 7.5-.9-.4\"></path> <path d=\"M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7\"></path> <path d=\"M8 21h8\"></path> <circle cx=\"18\" cy=\"6\" r=\"3\"></circle>", title: "Managed IT Services", href: "/managed-it-services-dubai" },
        { icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path> <path d=\"m9 12 2 2 4-4\"></path>", title: "Cybersecurity Solutions", href: "/cyber-security-solutions-dubai" },
      ],
    },
    {
      type: "faq",
      id: "faq",
      head: { tag: "FAQs", heading: "Questions About On-Site IT Engineers", highlightLast: 3, subhead: "" },
      items: [
        {
          question: "What is an on-site IT engineer?",
          answer: "An on-site IT engineer provides hands-on technical support at your location, managing IT issues, maintenance, infrastructure, devices and user requests.",
        },
        {
          question: "What is the difference between a resident engineer and an on-site engineer?",
          answer: "A resident engineer works from your premises full-time during your business hours. An on-site engineer can also visit on scheduled days or be booked on demand for tasks, projects or leave cover. Both are GS IT employees backed by the same central team.",
        },
        {
          question: "What does an on-site IT support engineer do?",
          answer: "Day to day, the engineer resolves user and device issues at the desk, keeps networks, Wi-Fi, printers and meeting rooms running, runs backup, antivirus and firewall checks, and maintains the IT asset register. Anything beyond on-site L1 is escalated to GS IT’s L2 and L3 team.",
        },
        {
          question: "Does GS IT provide on-site IT support in Dubai?",
          answer: "Yes. GS IT places resident and scheduled engineers at offices across Dubai and the wider UAE, and can book an engineer on demand for specific tasks. Every engineer is backed by GS IT’s central L2 and L3 team.",
        },
        {
          question: "Can I get a dedicated IT engineer for my office?",
          answer: "Yes. Under the resident model, a dedicated GS IT engineer works from your premises during your business hours and becomes your on-site IT owner. The engagement is billed as a fixed monthly fee, with leave cover set out in your proposal.",
        },
        {
          question: "What systems can an on-site IT engineer support?",
          answer: "Our engineers support computers, servers, networks, Wi-Fi, meeting room technology, peripherals, operating systems and other workplace IT infrastructure.",
        },
        {
          question: "Can an on-site engineer work with our internal IT team?",
          answer: "Yes. Our engineers can work alongside your internal IT team, handling local support while coordinating specialist help and technical escalations.",
        },
        {
          question: "How do I choose the right on-site IT support model?",
          answer: "Choose based on your workload, number of sites, business hours and response needs, and whether you need a resident, scheduled or on-demand engineer. We can recommend a model after a short assessment.",
        },
        {
          question: "What if we only need help when something breaks?",
          answer: "If IT faults are occasional, GS IT’s On-Call & 24/7 IT Support may suit you better. It is billed per approved request, with on-site visits arranged when a fault needs them. A resident or scheduled engineer suits offices with steady, daily IT needs.",
          links: [{ text: "On-Call & 24/7 IT Support", href: "/on-call-it-support-dubai" }],
        },
        {
          question: "Can an on-site engineer support multiple locations?",
          answer: "Yes, depending on your requirements. GS IT can cover multiple locations through dedicated engineers and coordinated support, with specialist teams available when more expertise is needed.",
        },
        {
          question: "What happens when an on-site engineer cannot resolve an issue?",
          answer: "The engineer escalates complex issues to the right GS IT specialist or technology partner, while keeping ownership of the ticket, communication and follow-up.",
        },
        {
          question: "How quickly can an on-site IT engineer start?",
          answer: "Start dates are agreed in your proposal. Before day one, GS IT prepares site access, documentation, responsibilities and key contacts, so your engineer can begin work with the right context.",
        },
        {
          question: "Who employs the engineer placed at our office?",
          answer: "The engineer remains a GS IT employee throughout. Employment, supervision, HR management and related responsibilities stay with GS IT, while the engineer works to your daily coordination.",
        },
        {
          question: "What happens when the engineer is on leave or absent?",
          answer: "For planned leave, GS IT arranges a suitable replacement with prior notice. For unplanned absence, the central team provides support to keep your service running. Cover terms are set out in your proposal.",
        },
        {
          question: "How much does a resident or on-site IT engineer cost in Dubai?",
          answer: "Cost depends on the engagement model, number of users and sites, business hours, the skill level required and the systems in scope. You receive a written proposal with a fixed monthly fee after a short assessment.",
        },
      ],
    },
    {
      type: "callback",
      id: "get-a-quote",
      image: `${IMG}/resident-onsite-engineers-cta-background.webp`,
      imageRatio: 0.383,
      tag: "Get Started",
      heading: "Need an Engineer On Site? Let's Scope It.",
      highlightLast: 3,
      text: "Tell us about your environment and business days. We will scope the right engineer and model, and get them on site backed by the full team from day one.",
      // button: { text: "Get a proposal", href: "#get-a-quote" }, // Hidden: the form beside this section is the only action
      form: {
        title: "Request a Call Back",
        subtitle: "Tell us about your sites, users and business days",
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
            rows: 4,
            placeholder: "Number of users and sites, full-time or set days, systems in scope, and your preferred start date",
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
      "@id": `${SITE}/resident-onsite-engineers-dubai#webpage`,
      url: `${SITE}/resident-onsite-engineers-dubai`,
      name: "Resident & On-Site IT Engineers in Dubai | GS IT",
      description: "Resident and on-site IT engineers in Dubai, full-time or on set days. Backed by GS IT's L2/L3 team, with leave cover and full ticket visibility.",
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
        "@id": `${SITE}/resident-onsite-engineers-dubai#service`
      },
      breadcrumb: {
        "@id": `${SITE}/resident-onsite-engineers-dubai#breadcrumb`
      },
      mainEntity: {
        "@id": `${SITE}/resident-onsite-engineers-dubai#service`
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${SITE}/resident-onsite-engineers-dubai#primaryimage`,
        url: `${SITE}/assets/images/resident-onsite-engineers/resident-onsite-engineers-dubai-og.jpg`,
        width: 1200,
        height: 630,
        caption: "GS IT on-site engineer supporting staff at their desks in a Dubai office"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/resident-onsite-engineers-dubai#breadcrumb`,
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
          name: "Resident & On-Site Engineers",
          item: `${SITE}/resident-onsite-engineers-dubai`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/resident-onsite-engineers-dubai#service`,
      name: "Resident & On-Site IT Engineers in Dubai",
      serviceType: [
        "Resident IT engineer",
        "On-site IT support",
        "IT staff augmentation",
        "Dedicated IT engineer"
      ],
      description: "GS IT places resident and on-site IT engineers at client offices in Dubai and the UAE, full-time, on scheduled days or on demand, backed by L2/L3 specialists, leave cover and full ticket visibility.",
      url: `${SITE}/resident-onsite-engineers-dubai`,
      image: `${SITE}/assets/images/resident-onsite-engineers/resident-onsite-engineers-dubai-og.jpg`,
      mainEntityOfPage: {
        "@id": `${SITE}/resident-onsite-engineers-dubai#webpage`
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
          name: "IT AMC",
          url: `${SITE}/it-amc-dubai`
        },
        {
          "@type": "Service",
          name: "Managed IT Services",
          url: `${SITE}/managed-it-services-dubai`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/resident-onsite-engineers-dubai#faq`,
      isPartOf: {
        "@id": `${SITE}/resident-onsite-engineers-dubai#webpage`
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "What is an on-site IT engineer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "An on-site IT engineer provides hands-on technical support at your location, managing IT issues, maintenance, infrastructure, devices and user requests."
          }
        },
        {
          "@type": "Question",
          name: "What is the difference between a resident engineer and an on-site engineer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A resident engineer works from your premises full-time during your business hours. An on-site engineer can also visit on scheduled days or be booked on demand for tasks, projects or leave cover. Both are GS IT employees backed by the same central team."
          }
        },
        {
          "@type": "Question",
          name: "What does an on-site IT support engineer do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Day to day, the engineer resolves user and device issues at the desk, keeps networks, Wi-Fi, printers and meeting rooms running, runs backup, antivirus and firewall checks, and maintains the IT asset register. Anything beyond on-site L1 is escalated to GS IT’s L2 and L3 team."
          }
        },
        {
          "@type": "Question",
          name: "Does GS IT provide on-site IT support in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. GS IT places resident and scheduled engineers at offices across Dubai and the wider UAE, and can book an engineer on demand for specific tasks. Every engineer is backed by GS IT’s central L2 and L3 team."
          }
        },
        {
          "@type": "Question",
          name: "Can I get a dedicated IT engineer for my office?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Under the resident model, a dedicated GS IT engineer works from your premises during your business hours and becomes your on-site IT owner. The engagement is billed as a fixed monthly fee, with leave cover set out in your proposal."
          }
        },
        {
          "@type": "Question",
          name: "What systems can an on-site IT engineer support?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our engineers support computers, servers, networks, Wi-Fi, meeting room technology, peripherals, operating systems and other workplace IT infrastructure."
          }
        },
        {
          "@type": "Question",
          name: "Can an on-site engineer work with our internal IT team?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our engineers can work alongside your internal IT team, handling local support while coordinating specialist help and technical escalations."
          }
        },
        {
          "@type": "Question",
          name: "How do I choose the right on-site IT support model?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Choose based on your workload, number of sites, business hours and response needs, and whether you need a resident, scheduled or on-demand engineer. We can recommend a model after a short assessment."
          }
        },
        {
          "@type": "Question",
          name: "What if we only need help when something breaks?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "If IT faults are occasional, GS IT’s On-Call & 24/7 IT Support may suit you better. It is billed per approved request, with on-site visits arranged when a fault needs them. A resident or scheduled engineer suits offices with steady, daily IT needs."
          }
        },
        {
          "@type": "Question",
          name: "Can an on-site engineer support multiple locations?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, depending on your requirements. GS IT can cover multiple locations through dedicated engineers and coordinated support, with specialist teams available when more expertise is needed."
          }
        },
        {
          "@type": "Question",
          name: "What happens when an on-site engineer cannot resolve an issue?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The engineer escalates complex issues to the right GS IT specialist or technology partner, while keeping ownership of the ticket, communication and follow-up."
          }
        },
        {
          "@type": "Question",
          name: "How quickly can an on-site IT engineer start?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Start dates are agreed in your proposal. Before day one, GS IT prepares site access, documentation, responsibilities and key contacts, so your engineer can begin work with the right context."
          }
        },
        {
          "@type": "Question",
          name: "Who employs the engineer placed at our office?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The engineer remains a GS IT employee throughout. Employment, supervision, HR management and related responsibilities stay with GS IT, while the engineer works to your daily coordination."
          }
        },
        {
          "@type": "Question",
          name: "What happens when the engineer is on leave or absent?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For planned leave, GS IT arranges a suitable replacement with prior notice. For unplanned absence, the central team provides support to keep your service running. Cover terms are set out in your proposal."
          }
        },
        {
          "@type": "Question",
          name: "How much does a resident or on-site IT engineer cost in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cost depends on the engagement model, number of users and sites, business hours, the skill level required and the systems in scope. You receive a written proposal with a fixed monthly fee after a short assessment."
          }
        }
      ]
    }
  ],
};
