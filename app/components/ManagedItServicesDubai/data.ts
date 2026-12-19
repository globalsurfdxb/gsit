// Generated word for word from the design handoff (ai-48gsit-managed-it-pages-handoff/pages/managed-it-services-dubai.html).
import type { ManagedItPage } from "@/app/components/ManagedIt/types";
import { SITE } from "@/app/components/common/site";
import { contactData } from "@/app/components/common/data";

const IMG = "/assets/images/managed-it-services-dubai";
const PATH = "/managed-it-services-dubai";
const TITLE = "Managed IT Services in Dubai | Fully Managed IT | GS IT";
const DESCRIPTION =
  "Managed IT services in Dubai from GS IT: 24/7 monitoring, managed security, cloud and a vCIO under one SLA. 14+ years in the UAE. Book a free assessment.";
const HERO_ALT = "Managed IT services team in Dubai reviewing an office IT and network plan";
const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const FAQS = [
  {
    question: "What is the difference between managed IT and IT AMC?",
    answer:
      "An IT AMC keeps your systems maintained and supported within an agreed SLA. Managed IT builds on that foundation. It includes everything in the AMC and adds 24/7 monitoring, managed security, cloud and identity administration, tested backup and recovery, and a vCIO.",
  },
  {
    question: "Is managed IT better than hiring an in-house IT engineer in Dubai?",
    answer:
      "For most businesses, yes. One engineer cannot cover servers, security, cloud, backup and strategy around the clock, or cover their own leave. Managed IT gives you a team of specialists for one fixed monthly fee. Many clients keep an internal IT person and use managed IT to back them up.",
  },
  {
    question: "How long does onboarding take, and is it disruptive?",
    answer:
      "Most clients are fully managed within two to three weeks of sign-off, depending on users, devices and sites. Onboarding is planned around your working hours, with monitoring agents, backups and access controls deployed after hours. Known issues are cleared before steady-state service begins.",
  },
  {
    question: "What does a managed IT service contract include?",
    answer:
      "A GS IT managed IT contract covers 24/7 monitoring, patching, helpdesk and on-site support, cybersecurity management, Microsoft 365 and Azure, backup and disaster recovery, identity and access, vCIO reviews and monthly reporting. The exact scope depends on your plan and is documented and signed off before the service starts.",
  },
  {
    question: "How quickly are IT issues handled under managed IT?",
    answer:
      "Remote response begins within 10 minutes on every priority. Critical outages carry a 2-hour remote and 4-hour on-site resolution target, with 24/7 coverage depending on your plan. High-priority issues have a same-business-day on-site resolution target when reported before 2:00 PM. Every target is written into your SLA.",
  },
  {
    question: "Can managed IT support multi-location businesses in the UAE?",
    answer:
      "Yes. We monitor and manage networks, devices and users across your offices, branches and warehouses to one support standard. You get a single point of contact and one monthly report covering all sites, and the number of locations is factored into your scope and fixed monthly fee.",
  },
  {
    question: "Will managed IT help with compliance in Dubai and the UAE?",
    answer:
      "Managed IT gives you the controls and records auditors ask for: access policies, patch history, backup test results, security reports and documented changes. Your vCIO reviews your setup against the requirements that apply to your sector, so gaps can be addressed ahead of an audit.",
  },
  {
    question: "How much do managed IT services cost in Dubai?",
    answer:
      "You pay one fixed monthly fee, set after a free IT assessment. The fee depends on your users and devices, number of locations, SLA coverage, compliance needs and Microsoft cloud scope. We send a documented proposal, so you know exactly what is covered before you commit.",
  },
];

// Phrases that link to another page, by comparison row id / "What's included" card title
const ROW_LINKS: Record<string, { text: string; href: string }[]> = {
  monitoring: [{ text: "24/7 monitoring", href: "/24-7-it-monitoring-noc-dubai" }],
};
const CARD_LINKS: Record<string, { text: string; href: string }[]> = {
  "Backup & Disaster Recovery": [{ text: "Backups", href: "/backup-as-a-service" }],
};
// Links on the card title itself, styled as plain heading text (SEO links)
const CARD_TITLE_LINKS: Record<string, { text: string; href: string }[]> = {
  "IT Strategy & vCIO": [{ text: "IT Strategy & vCIO", href: "/it-consulting" }],
};

// "What's included": four domains, three services each (the domain name is the card tag)
const DOMAINS: { tag: string; items: [string, string][] }[] = [
  {
    tag: "Operations & Support",
    items: [
      ["24/7 Monitoring", "System health checked continuously, so most issues are caught before users notice."],
      ["Patching & Maintenance", "Updates applied after hours to close gaps without disrupting work."],
      ["Helpdesk & On-Site", "Qualified engineers handle requests, remote first and on-site when needed."],
    ],
  },
  {
    tag: "Security & Network",
    items: [
      ["Cybersecurity Management", "Firewalls, endpoints and email run together to detect and contain threats early."],
      ["Vulnerability Management", "Weak points found and closed on a schedule, not after an incident."],
      ["Network & Connectivity", "Stable connectivity across users, floors and branches."],
    ],
  },
  {
    tag: "Cloud, Identity & Data",
    items: [
      ["Microsoft 365 & Azure", "Tenants set up, secured and managed for stable cost and performance."],
      ["Identity & Access", "Access is granted on a new hire's first day and removed on their last."],
      ["Backup & Disaster Recovery", "Backups verified daily and recovery tested, so restoring is routine."],
    ],
  },
  {
    tag: "Strategy & Governance",
    items: [
      ["IT Strategy & vCIO", "A dedicated vCIO aligns technology with business goals and budget."],
      ["Reporting & Compliance", "Clear monthly evidence of performance, incidents and security status."],
      ["Asset & Lifecycle", "Know what you own, what it costs and when it needs replacing."],
    ],
  },
];

export const managedItServicesDubai: ManagedItPage = {
  slug: "managed-it-services-dubai",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogTitle: TITLE,
    ogDescription: DESCRIPTION,
    image: `${IMG}/managed-it-services-dubai-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: HERO_ALT,
    twitterTitle: TITLE,
    twitterDescription: DESCRIPTION,
  },
  hero: {
    tag: "Fully managed IT · Since 2013",
    heading: "Managed IT\nServices in Dubai",
    highlightLast: 3,
    description:
      "Managed IT services in Dubai from GS IT go beyond support and maintenance. We take ownership of running your IT: 24/7 monitoring, managed security, Microsoft cloud, tested recovery and a dedicated vCIO, under one SLA and one fixed monthly fee.",
    buttons: [
       {
        text: "See what full management adds",
        href: "#amc-vs-managed",
        outline: false,
      },
      { text: "Get a managed <uppercase>IT</uppercase> quote", href: "#get-started", outline: true } 
     
    ],
    points: [
      { value: "24/7", desc: "Proactive monitoring" },
      { value: "10 Min", desc: "Remote response on critical issues" },
      { value: "vCIO", desc: "IT strategy included" },
      { value: "One", desc: "Fixed monthly fee" },
    ],
    image: {
      src: `${IMG}/managed-it-services-dubai-hero-wide.webp`,
      alt: HERO_ALT,
      width: 1900,
      height: 765,
    },
    mobileImage: {
      src: `${IMG}/managed-it-services-dubai-hero.webp`,
      alt: HERO_ALT,
      width: 944,
      height: 765,
    },
    tabletImage: `${IMG}/managed-it-services-dubai-hero-tablet.webp`,
  },
  trustedBySmall: true,
  trustedBy: [
    {
      src: "/assets/images/clients/american-school-logo.png",
      alt: "American School logo",
    },
    {
      src: "/assets/images/clients/multibank-group-logo.png",
      alt: "MultiBank Group logo",
    },
    { src: "/assets/images/clients/emaar-logo.png", alt: "Emaar logo" },
    { src: "/assets/images/clients/asgc-logo.png", alt: "ASGC logo" },
  ],
  sections: [
    // Hidden: replaced by the "issues" section below. To restore, swap the two here and in Index.tsx.
    // {
    //   type: "intro",
    //   id: "understanding",
    //   overview: {
    //     tag: "Understanding managed IT",
    //     heading: "Beyond Support.\nYour IT, Owned.",
    //     highlightLast: 3,
    //     paragraphs: [
    //       { text: "The step from keeping IT supported to having it run for you." },
    //       {
    //         text: "An IT AMC keeps your infrastructure maintained and supported for a predictable monthly fee. Managed IT keeps all of that, then adds the layer most businesses end up trying to build in-house: someone watching every system around the clock, security run as one defence, recovery that is tested rather than assumed, and a plan for what your IT needs next year.",
    //       },
    //       {
    //         text: "The result is fewer incidents, not just faster fixes. Your team stops managing IT and gets back to running the business, whether that is one office or twenty sites across the UAE.",
    //       },
    //       {
    //         text: "As a managed IT service provider in Dubai since 2013, GS IT runs this model for SMEs and enterprises across finance, healthcare, hospitality, retail and logistics.",
    //       },
    //     ],
    //   },
    // },
    // "Familiar Challenges?" (Figma). The list fills row by row, so the order alternates left column, right column.
    {
      type: "issues",
      data: {
        heading: "Familiar\nChallenges?",
        highlightLast: 1,
        ctaText: "Solve them with managed <uppercase>IT</uppercase>",
        ctaHref: "#get-started",
        issues: [
          {
            icon: "CalendarClock",
            text: "Weekend server incidents leading to weekday downtime.",
          },
          {
            icon: "DatabaseBackup",
            text: "Unmanaged backup protocols risking years of critical data.",
          },
          {
            icon: "ChartNoAxesCombined",
            text: "Rising in-house IT expenses without any visible progress.",
          },
          {
            icon: "CircleDollarSign",
            text: "Constantly fluctuating IT costs that disrupt monthly cash flow.",
          },
          {
            icon: "CalendarSync",
            text: "No coverage during UAE holidays and after-hours windows.",
          },
          {
            icon: "Timer",
            text: "Slow response times causing prolonged delays in operations.",
          },
        ],
      },
    },
    {
      type: "comparison",
      id: "amc-vs-managed",
      data: {
        header: {
          tag: "IT AMC vs managed IT",
          heading: "Same Partner,\nA Higher Level of Care",
          highlightLast: 5,
          subhead:
            "Both are GS IT contracts with written SLAs. The difference is ownership: an AMC supports your IT, managed IT runs it for you.",
        },
        columns: ["Area", "GS IT 360° IT AMC", "GS IT Managed IT"],
        badge: "Full Ownership",
        highlight: { title: "GS IT Managed IT", sub: "" },
        ariaLabel: "GS IT 360° IT AMC compared with GS IT Managed IT",
        rows: [
          [
            "model",
            "Operating model",
            "Support and maintenance within an agreed scope",
            "Day-to-day operation of your IT, owned end to end",
          ],
          [
            "monitoring",
            "Monitoring",
            "Standard or proactive monitoring, by plan",
            "24/7 monitoring with alerting and early intervention",
          ],
          [
            "patching",
            "Patching",
            "Patch and update coordination",
            "Scheduled after-hours patching, tracked and reported",
          ],
          [
            "security",
            "Cybersecurity",
            "Security devices supported and maintained",
            "Firewall, endpoint and email run as one defense layer, with scope set by plan and SOC on Enterprise",
          ],
          [
            "backup",
            "Backup & recovery",
            "Backup checks",
            "Daily verification, scheduled restore tests and a documented DR plan",
          ],
          [
            "m365",
            "Microsoft 365 & Azure",
            "User and platform support",
            "Tenants administered, secured and license-optimized",
          ],
          [
            "identity",
            "Identity & access",
            "Account support on request",
            "Joiner, mover and leaver access handled to policy",
          ],
          [
            "strategy",
            "IT strategy",
            "Dedicated account manager",
            "vCIO reviews, IT roadmap and budget planning",
          ],
          [
            "reporting",
            "Reporting",
            "Monthly service summary",
            "Monthly performance, security and compliance reporting",
          ],
          [
            "fit",
            "Best fit",
            "Stable environments that need dependable support",
            "Growing, multi-site or regulated businesses that want IT fully run for them",
          ],
        ].map(([id, coverageArea, amc, managed]) => ({
          id,
          coverageArea,
          typicalITAMC: { status: "count", text: amc },
          gsIt360: { status: "covered", text: managed, links: ROW_LINKS[id] },
        })),
      },
    },
    {
      type: "tagCards",
      id: "whats-included",
      head: {
        tag: "What's included",
        heading: "One Contract,\nEvery Layer Covered",
        highlightLast: 3,
        subhead:
          "One agreement, one point of contact and one team accountable for four service domains, all run proactively.",
      },
      items: DOMAINS.flatMap((d) =>
        d.items.map(([title, description]) => ({
          tag: d.tag,
          title,
          description,
          links: CARD_LINKS[title],
          titleLinks: CARD_TITLE_LINKS[title],
        })),
      ),
      cta: {
        title: "Need support beyond this list?",
        text: "If it involves your technology, we can scope it into the same contract.",
        button: {
          text: "Ask an IT expert",
          href: "/contact-it-services-dubai",
        },
      },
    },
    {
      type: "team",
      id: "team",
      head: {
        tag: "Your team",
        heading: "A Full IT Department\nUnder One Contract",
        highlightLast: 3,
        subhead:
          "Hiring this range of skills in-house is slow and costly. Managed IT gives you named specialists in each discipline for one monthly fee.",
      },
      // Icons are Lucide names close to the handoff's inline SVGs
      teams: [
        {
          id: "infrastructure",
          title: "Infrastructure Engineer",
          description:
            "Servers, storage and hypervisors kept at consistent performance, to a 99.5% uptime objective.",
          icon: "Server",
        },
        {
          id: "security",
          title: "Cybersecurity Analyst",
          description:
            "Security tools monitored and threats investigated quickly to limit their impact.",
          icon: "ShieldCheck",
        },
        {
          id: "network",
          title: "Network Engineer",
          description:
            "Switching, routing and wireless maintained for stable, secure connectivity across sites.",
          icon: "Network",
        },
        {
          id: "cloud",
          title: "Cloud & M365 Specialist",
          description:
            "Azure environments and Microsoft 365 licenses run securely and efficiently.",
          icon: "Cloud",
        },
        {
          id: "backup",
          title: "Backup & DR Specialist",
          description:
            "Owns backup policy, restore tests and the DR plan.",
          icon: "History",
        },
        {
          id: "vcio",
          title: "vCIO",
          description:
            "Regular IT reviews, roadmap and budget planning aligned with your business goals.",
          icon: "Compass",
        },
        {
          id: "helpdesk",
          title: "Helpdesk Engineer",
          description:
            "Everyday issues fixed remotely, with on-site support arranged when needed.",
          icon: "Headset",
        },
        {
          id: "delivery",
          title: "Service Delivery Lead",
          description:
            "Owns your SLA, escalations and monthly reporting as your single point of contact.",
          icon: "UserCheck",
        },
      ],
      accreditation: {
        title: "Certifications & Partner Accreditations",
        subtitle:
          "Engineer certifications and GS IT partner accreditations across the cloud, security and networking platforms we manage for you.",
      },
    },
    {
      type: "checklists",
      id: "right-fit",
      head: {
        tag: "The right fit",
        heading: "Is Managed IT\nRight for Your Business?",
        highlightLast: 4,
        subhead:
          "Managed IT suits businesses whose IT has grown past what a support contract alone can carry.",
      },
      fit: {
        itemHeading: "h3",
        business: {
          title: "Who It's For",
          items: [
            {
              title: "Growing SMEs & enterprises",
              description: "Coverage that scales with users and sites",
            },
            {
              title: "Multi-location UAE businesses",
              description: "One support standard across every office",
            },
            {
              title: "Regulated sectors",
              description:
                "Finance, healthcare and others that need audit evidence",
            },
            {
              title: "Teams without IT leadership",
              description: "A vCIO without a senior hire",
            },
          ],
        },
        challenges: {
          title: "Signs You Need More Than Support",
          items: [
            {
              title: "Monday backlogs from weekend issues",
              description: "Alerts outside office hours go unanswered",
            },
            {
              title: "Security handled device by device",
              description: "No single view of your risk",
            },
            {
              title: "Backups with no restore test",
              description: "Recovery time stays unknown until something fails",
            },
            {
              title: "Budgets without a roadmap",
              description: "Spending follows problems as they appear",
            },
          ],
        },
        note: {
          title: "How We Scope It",
          description:
            "Every contract starts with a free IT assessment of your network, servers, endpoints and risks. We size the service to your users, devices, sites and compliance needs and agree on the SLA in writing before work begins. You get one fixed monthly fee and a documented scope, so any change needs your approval first.",
        },
      },
    },
    {
      type: "tiers",
      id: "plans",
      data: {
        header: {
          tag: "Managed IT plans",
          heading: "Three Plans\nScoped to Your Business",
          highlightLast: 4,
          subhead:
            "Every plan includes 24/7 monitoring, a written SLA and monthly reporting. Your fixed monthly fee is set after a free IT assessment.",
        },
        labels: { metric: "", approach: "" },
        alignBottom: true, // "Fixed monthly fee" on one line across the three cards
        priorityLevels: [
          {
            id: "essentials",
            priorityLabel: "Managed IT",
            title: "Essentials",
            description: "Small teams, up to 20 users",
            features: [
              { label: "24/7 remote monitoring", value: "Included" },
              { label: "Helpdesk support", value: "8/5" },
              { label: "Patch management", value: "Monthly" },
              { label: "Backup monitoring", value: "Included" },
              { label: "On-site visits", value: "1 / month" },
              { label: "Monthly IT report", value: "Included" },
            ],
            onsiteSupportTime: "",
            resolutionApproachTitle: "Fixed monthly fee",
            resolutionApproachDesc: "Scoped after a free IT assessment",
          },
          {
            id: "professional",
            priorityLabel: "Managed IT",
            title: "Professional",
            description: "Growing teams, 21 to 60 users",
            features: [
              { label: "24/7 remote monitoring", value: "Included" },
              { label: "Helpdesk support", value: "24/5" },
              { label: "Patch management", value: "Weekly" },
              { label: "Dedicated IT engineer", value: "Included" },
              { label: "On-site visits", value: "2 / month" },
              { label: "Endpoint & email security", value: "Included" },
              { label: "IT asset inventory", value: "Included" },
              { label: "vCIO review", value: "Quarterly" },
            ],
            onsiteSupportTime: "",
            resolutionApproachTitle: "Fixed monthly fee",
            resolutionApproachDesc: "Scoped after a free IT assessment",
          },
          {
            id: "enterprise",
            priorityLabel: "Full managed stack",
            title: "Enterprise",
            description: "Complex or multi-site, 61+ users",
            features: [
              { label: "24/7 monitoring + SOC", value: "Included" },
              { label: "Helpdesk support", value: "24/7" },
              { label: "Patch management", value: "Automated" },
              { label: "Dedicated engineer + team lead", value: "Included" },
              { label: "On-site visits", value: "Unlimited" },
              { label: "Full cybersecurity stack", value: "Included" },
              { label: "vCIO review + roadmap", value: "Monthly" },
              { label: "DR portal + tested recovery", value: "Included" },
            ],
            onsiteSupportTime: "",
            resolutionApproachTitle: "Fixed monthly fee",
            resolutionApproachDesc: "Scoped after a free IT assessment",
          },
        ],
        disclaimer: "",
      },
      box: {
        title: "What shapes your monthly fee",
        text: "We quote against your real environment, using your plan as a starting point. The assessment is free and comes with a documented scope.",
        checks: [
          "Number of users and devices",
          "On-site vs remote support ratio",
          "Number of office locations",
          "SLA coverage tier",
          "Industry compliance needs",
          "Microsoft 365 and Azure scope",
        ],
        button: { text: "Get your quote", href: "#get-started" },
      },
    },
    {
      type: "tiers",
      id: "sla",
      data: {
        header: {
          tag: "Our commitment",
          heading: "Clear Targets\nWritten Into Your SLA",
          highlightLast: 4,
          subhead:
            "Response and resolution targets are written into your contract.",
        },
        topBanner: {
          time: "0–10 min",
          description:
            "Remote response on every priority. Your ticket is acknowledged and troubleshooting begins.",
        },
        labels: {
          metric: "Remote resolution target",
          approach: "On-site resolution target",
        },
        priorityLevels: [
          {
            id: "high-priority",
            priorityLabel: "P1 · Critical",
            title: "Total outage",
            description:
              "Network, server or core service down, with all users affected.",
            features: [{ label: "Coverage", value: "24/7 (by plan)" }],
            onsiteSupportTime: "2 hours",
            resolutionApproachTitle: "4 hours",
            resolutionApproachDesc: "",
            // resolutionApproachDesc: "Next morning for after-hours calls",
          },
          {
            id: "medium-priority",
            priorityLabel: "P2 · High",
            title: "Major disruption",
            description:
              "Key systems or several users affected, disrupting normal operations.",
            features: [{ label: "Coverage", value: "Business hours" }],
            onsiteSupportTime: "4 hours",
            resolutionApproachTitle: "Same business day",
            resolutionApproachDesc: "If reported before 2:00 PM",
          },
          {
            id: "low-priority",
            priorityLabel: "P3 · Medium",
            title: "Single user or device",
            description:
              "An issue limited to one user or device, with no wider impact.",
            features: [{ label: "Coverage", value: "Business hours" }],
            onsiteSupportTime: "8 hours",
            resolutionApproachTitle: "Next business day",
            resolutionApproachDesc: "",
          },
          {
            id: "p4-low",
            priorityLabel: "P4 · Low",
            title: "Routine request",
            description: "Guidance, a minor fix or a non-critical task.",
            features: [{ label: "Coverage", value: "Business hours" }],
            onsiteSupportTime: "3 business days",
            resolutionApproachTitle: "Scheduled visit",
            resolutionApproachDesc: "",
          },
        ],
        disclaimer: "",
        escalationLevels: [
          {
            id: "level-1",
            level: "Level 01",
            role: "First contact",
            title: "Your Assigned Engineer",
            titleLinks: [
              {
                text: "Assigned Engineer",
                href: "/resident-onsite-engineers-dubai",
              },
            ],
            description:
              "Diagnoses and resolves, reachable through every SLA-defined channel.",
          },
          {
            id: "level-2",
            level: "Level 02",
            role: "Escalation",
            title: "IT Team Lead",
            description:
              "A senior engineer takes over if an issue stays open or an SLA deadline nears.",
          },
          {
            id: "level-3",
            level: "Level 03",
            role: "Management",
            title: "Department Head",
            description:
              "GS IT management steps in on critical, complex or persistent issues.",
          },
        ],
      },
    },
    {
      type: "reviews",
      id: "reviews",
      head: {
        tag: "Client reviews",
        heading: "Trusted by\n1,500+ UAE Businesses",
        highlightLast: 3,
        subhead: "",
      },
    },
    {
      type: "ctaBar",
      id: "discovery-call",
      cta: {
        kicker: "FREE IT ASSESSMENT",
        title: "Find out what your IT is missing",
        text: "Talk to our specialists. We review your environment and show you what full management would change, before you commit to anything.",
        button: {
          text: "Book your IT assessment",
          href: "/contact-it-services-dubai",
        },
      },
    },
    {
      type: "iconGrid",
      id: "industries",
      head: {
        tag: "Industries we serve",
        heading: "Managed IT Services\nBuilt for UAE Sectors",
        highlightLast: 4,
        subhead:
          "Each industry has its own compliance and operational demands. Managed IT is scoped to both, and scales without constant restructuring.",
        variant: "stack",
      },
      // Lucide icon markup (the handoff's industry cards carry no icons)
      items: [
        {
          icon: '<rect width="20" height="12" x="2" y="6" rx="2"></rect> <circle cx="12" cy="12" r="2"></circle> <path d="M6 12h.01M18 12h.01"></path>',
          title: "Financial Services",
          text: "Secure, compliance-ready infrastructure and audit evidence.",
        },
        {
          icon: '<path d="M11 2v2"></path> <path d="M5 2v2"></path> <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"></path> <path d="M8 15a6 6 0 0 0 12 0v-3"></path> <circle cx="20" cy="10" r="2"></circle>',
          title: "Healthcare",
          text: "Protected patient data and dependable uptime.",
        },
        {
          icon: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path> <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path> <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path> <path d="M10 6h4"></path> <path d="M10 10h4"></path> <path d="M10 14h4"></path> <path d="M10 18h4"></path>',
          title: "Construction & Real Estate",
          text: "Site-to-office connectivity and secure project data.",
        },
        {
          icon: '<path d="M2 4v16"></path> <path d="M2 8h18a2 2 0 0 1 2 2v10"></path> <path d="M2 17h20"></path> <path d="M6 8v9"></path>',
          title: "Hospitality",
          text: "PMS, POS and guest Wi-Fi kept running.",
        },
        {
          icon: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path> <path d="M22 10v6"></path> <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>',
          title: "Education",
          text: "Device management and campus networks.",
        },
        {
          icon: '<circle cx="8" cy="21" r="1"></circle> <circle cx="19" cy="21" r="1"></circle> <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>',
          title: "Retail",
          text: "POS support and multi-branch networks.",
        },
        {
          icon: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path> <path d="M17 18h1"></path> <path d="M12 18h1"></path> <path d="M7 18h1"></path>',
          title: "Manufacturing & Logistics",
          text: "ERP, warehouse networks and industrial IoT.",
        },
      ],
      last: {
        title: "Your Industry",
        text: "1,500+ UAE clients across many sectors. Let's talk.",
        href: "/contact-it-services-dubai",
      },
    },
    {
      type: "steps",
      id: "getting-started",
      head: {
        tag: "Getting started",
        heading: "Fully Managed\nin Six Steps",
        highlightLast: 3,
        subhead:
          "With each step scheduled to limit disruption, most clients are fully managed within two to three weeks of sign-off.",
        variant: "stackRule",
      },
      items: [
        {
          title: "Initial assessment",
          text: "Engineers audit your network, servers, endpoints and risks, on-site or remote.",
        },
        {
          title: "Scoped proposal",
          text: "A fixed monthly fee scoped to your devices, users and risk exposure.",
        },
        {
          title: "SLA agreement",
          text: "Response times, escalation paths and coverage hours defined and signed off.",
        },
        {
          title: "Deployment",
          text: "Monitoring agents, backups and access controls deployed after hours.",
        },
        {
          title: "Stabilization",
          text: "Known issues and open tickets cleared before steady-state service.",
        },
        {
          title: "Ongoing governance",
          text: "Monthly reports and vCIO reviews keep IT aligned with business goals.",
        },
      ],
      box: {
        title: "Already on a GS IT AMC?",
        text: "Upgrading is simple. Your engineers, documentation and SLA history carry over, and we add the managed layers on top. Coming from another provider? We plan the switch around your current contract's end date.",
        checks: [
          "Free assessment before you commit",
          "Same point of contact for AMC clients",
          "Go-live aligned to your current contract",
          "We collect handover documents for you",
        ],
      },
    },
    {
      type: "related",
      id: "related",
      head: {
        tag: "Related services",
        heading: "Explore\nRelated Services",
        highlightLast: 2,
        subhead:
          "Compare support options or go deeper into the security, infrastructure and cloud services that connect with managed IT.",
      },
      items: [
        {
          icon: '<path d="M12 12h.01"></path> <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"></path> <path d="M22 13a18.15 18.15 0 0 1-20 0"></path> <rect height="14" rx="2" width="20" x="2" y="6"></rect>',
          title: "IT AMC Services",
          href: "/it-amc-dubai",
        },
        {
          icon: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path> <path d="m9 12 2 2 4-4"></path>',
          title: "Cybersecurity Solutions",
          href: "/cyber-security-solutions-dubai",
        },
        {
          icon: '<rect height="8" rx="2" ry="2" width="20" x="2" y="2"></rect> <rect height="8" rx="2" ry="2" width="20" x="2" y="14"></rect> <line x1="6" x2="6.01" y1="6" y2="6"></line> <line x1="6" x2="6.01" y1="18" y2="18"></line>',
          title: "IT Infrastructure",
          href: "/it-infrastructure",
        },
        {
          icon: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path>',
          title: "Cloud & AI Solutions",
          href: "/cloud-and-ai-solutions",
        },
      ],
    },
    {
      type: "faq",
      id: "faq",
      head: {
        tag: "FAQs",
        heading: "Frequently Asked Questions",
        highlightLast: 0,
        subhead: "",
      },
      items: FAQS,
    },
    {
      type: "callback",
      id: "get-started",
      plain: true,
      tag: "Get started",
      heading: "Book Your Free\nIT Assessment",
      highlightLast: 2,
      text: "Share a few details about your business. A GS IT specialist will call you to arrange the assessment and scope your managed IT proposal.",
      button: { text: "Request my quote", href: "#cb-name" },
      points: [
        "Free assessment, no commitment",
        "Documented scope and SLA",
        "One fixed monthly fee",
        "Reply within one business day",
      ],
      contactButtons: true,
      form: {
        title: "Request a managed IT quote",
        subtitle: "We reply within one business day.",
        submitText: "Request my quote",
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
            required: true,
            autoComplete: "organization",
            half: true,
          },
          {
            name: "phone",
            label: "Phone",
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
            name: "users",
            label: "Number of users",
            type: "select",
            required: true,
            half: true,
            placeholder: "Select",
            options: ["1 to 20", "21 to 60", "61+"],
          },
          {
            name: "current_support",
            label: "Current IT support",
            type: "select",
            half: true,
            placeholder: "Select",
            options: [
              "GS IT AMC client",
              "Another provider",
              "In-house IT",
              "No formal support",
            ],
          },
          {
            name: "requirement",
            label: "About your IT (optional)",
            type: "textarea",
            rows: 3,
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
      url: `${SITE}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/logo.svg`,
        width: 136,
        height: 41,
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
        addressCountry: "AE",
      },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      sameAs: [
        "https://twitter.com/gsituae",
        "https://www.facebook.com/gsituae/",
        "https://www.linkedin.com/company/gsituae/",
        "https://www.instagram.com/gsituae/",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}${PATH}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "IT Services",
          item: `${SITE}/it-services-dubai`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Managed IT Services",
          item: `${SITE}${PATH}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}${PATH}#service`,
      name: "Managed IT Services in Dubai",
      serviceType: "Managed IT services",
      description: DESCRIPTION,
      url: `${SITE}${PATH}`,
      image: `${SITE}${IMG}/managed-it-services-dubai-og.jpg`,
      provider: { "@id": `${SITE}/#organization` },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}${PATH}#faq`,
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};
