// Generated word for word from the design handoff (ai-46 ganesh gsit-managed-it-handoff/pages/it-outsourcing-dubai.html).
import type { ManagedItPage } from "@/app/components/ManagedIt/types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";

const IMG = "/assets/images/it-outsourcing-dubai";
const PATH = "/it-outsourcing-dubai";
const TITLE = "IT Outsourcing Services in Dubai | GS IT";
const META_TITLE = "IT Outsourcing Services & Company in Dubai, UAE | GS IT";
const DESCRIPTION =
  "IT outsourcing services in Dubai. GS IT runs your IT end to end or alongside your team: helpdesk, 24/7 monitoring, on-site engineers, security and procurement.";
const HERO_ALT = "Engineer pointing at a screen while a team works at computers in an office";
const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const GRADIENTS = [
  "linear-gradient(179.92deg, rgba(17, 73, 158, 0.1) 0.07%, rgba(255, 255, 255, 0.1) 109.21%)",
  "linear-gradient(179.93deg, rgba(33, 169, 143, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.92%)",
  "linear-gradient(179.93deg, rgba(156, 203, 59, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 116.15%)",
  "linear-gradient(179.93deg, rgba(230, 62, 49, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.4%)",
];

const FAQS = [
  {
    question: "What is IT outsourcing?",
    answer:
      "IT outsourcing means handing some or all of your IT operations to a specialist provider. With GS IT, that can cover helpdesk support, 24/7 monitoring, on-site engineers, maintenance, cybersecurity, cloud administration, procurement and third-party provider management, delivered under one contract.",
    links: [{ text: "cybersecurity", href: "/cyber-security-solutions-dubai" }],
  },
  {
    question: "Does IT outsourcing include software development?",
    answer:
      "No. GS IT’s IT outsourcing covers IT infrastructure, support and operations: devices, networks, servers, cloud, security and the people who run them. Custom software and app development are not part of this service.",
  },
  {
    question: "What is the difference between fully managed and co-managed IT?",
    answer:
      "With fully managed IT, GS IT runs your IT end to end and acts as your IT department. With co-managed IT, your in-house team stays in charge, and GS IT takes the areas you choose, such as the helpdesk, monitoring or specialist work, and covers nights, leave and peaks.",
    links: [{ text: "fully managed IT", href: "/managed-it-services-dubai" }],
  },
  {
    question: "How is IT outsourcing different from an IT AMC?",
    answer:
      "An IT AMC is a maintenance and support contract for your existing setup. IT outsourcing goes further: GS IT takes ownership of running your IT, including users, providers, procurement, security and planning. Many businesses start with an AMC and move to outsourcing as they grow.",
    links: [{ text: "IT AMC", href: "/it-amc-dubai" }],
  },
  {
    question: "Is IT outsourcing cheaper than hiring an in-house team?",
    answer:
      "It often costs less than building a team with the same coverage and range of skills, because salaries, visas, training, tools and cover for leave sit inside one fee. The right answer depends on your size and needs, so your proposal shows the comparison.",
  },
  {
    question: "Can we keep our own IT staff?",
    answer:
      "Yes. Under a co-managed model, your IT staff keep their roles and work alongside GS IT. We take the workload they cannot cover and add the specialist skills they need, without replacing them.",
  },
  {
    question: "How does the transition from our current provider work?",
    answer:
      "We start with an IT assessment, then collect documentation, credentials and contracts from your team or current provider. Monitoring, ticketing and remote support are set up before we take over, and the first weeks focus on stabilizing the service and closing gaps.",
  },
  {
    question: "How long does the transition take?",
    answer:
      "It depends on the number of users, sites and systems, and on how much documentation already exists. The timeline is set out in the transition plan within your proposal.",
  },
  {
    question: "What service levels do you offer?",
    answer:
      "Service levels are agreed in your contract. They cover support hours, response and resolution targets for each priority, monitoring, on-site visits and reporting. 24/7 monitoring is provided depending on your active contract terms.",
    links: [{ text: "24/7 monitoring", href: "/24-7-it-monitoring-noc-dubai" }],
  },
  {
    question: "Do you provide on-site support?",
    answer:
      "Yes. Outsourcing contracts can include scheduled on-site visits or a resident engineer at your office, and engineers can be dispatched on site when a fault needs hands-on work.",
    links: [{ text: "resident engineer", href: "/resident-it-engineer-amc" }],
  },
  {
    question: "Who owns our data, passwords and documentation?",
    answer:
      "Your business does. GS IT maintains documentation and credentials on your behalf, and they are handed over in an orderly way if you ever change provider.",
  },
  {
    question: "Can you support multiple offices in the UAE?",
    answer:
      "Yes. Offices across Dubai and the wider UAE can be covered under one contract, with remote support, NOC monitoring and on-site visits arranged for each location as agreed in your contract.",
  },
  {
    question: "Do you manage our internet and software providers?",
    answer:
      "Yes. GS IT can act as the single point of contact for your ISPs, software providers and hardware suppliers, logging faults, chasing resolutions and tracking renewals on your behalf.",
  },
  {
    question: "How much does IT outsourcing cost in Dubai?",
    answer:
      "Cost depends on the number of users and devices, the sites covered, the services in scope, on-site requirements and service levels. You receive a written proposal with a monthly fee after an IT assessment.",
  },
];

export const itOutsourcingDubai: ManagedItPage = {
  slug: "it-outsourcing-dubai",
  seo: {
    title: META_TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogTitle: TITLE,
    ogDescription: DESCRIPTION,
    image: `${IMG}/it-outsourcing-dubai-og.jpg`,
    imageWidth: 920,
    imageHeight: 765,
    imageAlt: HERO_ALT,
    twitterTitle: TITLE,
    twitterDescription: DESCRIPTION,
  },
  hero: {
    tag: "IT outsourcing",
    heading: "IT Outsourcing\nServices in Dubai",
    highlightLast: 3,
    description:
      "Hand your IT to a team that runs it end to end. GS IT provides the helpdesk, 24/7 monitoring, on-site engineers, security and procurement your business needs, or works alongside your own IT staff.",
    buttons: [
      {
        text: "Get an outsourcing proposal",
        href: "#get-a-quote",
        outline: false,
      },
      { text: "Compare engagement models", href: "#models", outline: true },
    ],
    points: [
      {
        value: `${portfolioData.years}+ Years`,
        desc: "Serving businesses across the UAE",
      },
      { value: "One Partner", desc: "IT, AV, ELV and security" },
      { value: "Own NOC", desc: "24/7 monitoring, per contract terms" },
      { value: "3 Models", desc: "Fully managed, co-managed or project" },
    ],

    image: {
      src: `${IMG}/it-oout-source-hero.jpg`,
      alt: HERO_ALT,
      width: 1856,
      height: 765,
    },
    mobileImage: {
      src: `${IMG}/it-out-source-mbl.webp`,
      alt: HERO_ALT,
      width: 920,
      height: 765,
    },
    tabletImage: `${IMG}/it-oout-source-hero.jpg`,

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
        heading: "Run the Business.\nWe Run the IT.",
        highlightLast: 4,
        paragraphs: [
          {
            text: "Most growing companies reach the same point. One IT person is stretched across support tickets, renewals, security and projects, or IT is handled by whoever is least busy. Hiring a full team is slow and expensive, and still leaves gaps at night, during leave and whenever specialist skills are needed.",
          },
          {
            text: "IT outsourcing gives you a complete IT function without building one. GS IT takes ownership of day-to-day support, monitoring, maintenance, security and third-party providers, with agreed service levels, so your team can focus on the business.",
          },
        ],
        images: [
          {
            src: `${IMG}/engineer-reviewing-client-it-setup.jpg`,
            alt: "GS IT engineer reviewing a client’s IT setup with the client’s office manager",
            width: 1400,
            height: 909,
          },
          {
            src: `${IMG}/engineer-working-it-request-client.webp`,
            alt: "GS IT engineer working through an IT request with a client",
            width: 900,
            height: 506,
          },
        ],
      },
      benefits: {
        head: {
          tag: "",
          heading: "What Outsourcing Your IT Changes for You",
          highlightLast: 3,
          subhead:
            "You get the coverage and depth of a full IT department, with one accountable partner and one predictable fee.",
        },
        cardHeading: "h3",
        cards: [
          {
            icon: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"></path> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"></path>',
            title: "Predictable IT Costs",
            description:
              "One scoped monthly fee instead of salaries, tools and surprises.",
            gradient: GRADIENTS[0],
          },
          {
            icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path> <circle cx="9" cy="7" r="4"></circle> <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path> <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
            title: "A Team, Not One Person",
            description:
              "Helpdesk, network, cloud and security skills on one contract.",
            gradient: GRADIENTS[1],
          },
          {
            icon: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path> <path d="m9 12 2 2 4-4"></path>',
            title: "No Gaps in Cover",
            description:
              "Leave, sickness and nights covered by a team, not one hire.",
            gradient: GRADIENTS[2],
          },
          {
            icon: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline> <polyline points="16 7 22 7 22 13"></polyline>',
            title: "Scales as You Grow",
            description:
              "New users, offices and systems added without new hires.",
            gradient: GRADIENTS[3],
          },
        ],
        outcome: {
          tag: "The Outcome",
          title: "IT that runs without your attention",
          description:
            "Your people get fast help, your systems are watched and maintained, and you deal with one partner who owns the result.",
          badges: [
            "Helpdesk to security",
            "Predictable fee",
            "Planned handover",
          ],
        },
      },
    },
    {
      type: "iconGrid",
      id: "signs",
      head: {
        tag: "Is It Time to Outsource?",
        heading: "Signs It Is Time\nto Outsource Your IT",
        highlightLast: 4,
        subhead:
          "Most businesses outsource IT when one of these becomes a weekly problem.",
        variant: "stack",
      },
      items: [
        {
          icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path> <circle cx="9" cy="7" r="4"></circle> <line x1="17" x2="22" y1="8" y2="13"></line> <line x1="22" x2="17" y1="8" y2="13"></line>',
          title: "Your IT Person Is Stretched",
          text: "Tickets, renewals and projects compete for one person’s time, and something always slips.",
        },
        {
          icon: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path> <path d="M13 5v2"></path> <path d="M13 17v2"></path> <path d="M13 11v2"></path>',
          title: "Support Requests Wait Too Long",
          text: "Staff lose working hours waiting for help with everyday issues.",
        },
        {
          icon: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path> <path d="M12 8v4"></path> <path d="M12 16h.01"></path>',
          title: "Security Falls Behind",
          text: "Patching, backups and access reviews happen only when someone remembers.",
        },
        {
          icon: '<path d="M8 2v4"></path> <path d="M16 2v4"></path> <rect height="18" rx="2" width="18" x="3" y="4"></rect> <path d="M3 10h18"></path> <path d="m14 14-4 4"></path> <path d="m10 14 4 4"></path>',
          title: "Leave Leaves You Exposed",
          text: "When your IT person is away, nobody owns the problem.",
        },
        {
          icon: '<path d="M12 17h.01"></path> <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"></path> <path d="M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3"></path>',
          title: "Nobody Knows What You Have",
          text: "No asset register, missing passwords and undocumented setups.",
        },
        {
          icon: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path> <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path> <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path> <path d="M10 6h4"></path> <path d="M10 10h4"></path> <path d="M10 14h4"></path> <path d="M10 18h4"></path>',
          title: "You Are Opening New Offices",
          text: "Growth adds sites, users and systems faster than you can hire.",
        },
        {
          icon: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"></path> <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path> <path d="M12 17.5v-11"></path>',
          title: "IT Costs Keep Surprising You",
          text: "Emergency call-outs and unplanned purchases break the budget.",
        },
      ],
      last: {
        title: "Not Sure Where to Start?",
        text: "We begin with an IT assessment and tell you plainly what to outsource and what to keep.",
        href: "#get-a-quote",
      },
    },
    {
      type: "tiers",
      id: "models",
      data: {
        header: {
          tag: "Engagement Models",
          heading: "Fully Managed, Co-Managed\nor Project-Based",
          highlightLast: 2,
          subhead:
            "Choose how much of your IT you hand over. Every model includes ticket tracking, escalation to GS IT specialists and a single point of contact.",
        },
        topBanner: {
          icon: '<circle cx="9" cy="7" r="4"></circle><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
          time: "3 models",
          description:
            "Hand over everything, share the work with your team, or outsource a single project | Move between models as you grow",
        },
        labels: { metric: "Scope", approach: "How it runs" },
        priorityLevels: [
          {
            id: "high-priority",
            priorityLabel: "Most complete",
            title: "Fully Managed IT",
            description: "GS IT becomes your IT department.",
            onsiteSupportTime: "Everything",
            resolutionApproachTitle: "End-to-end ownership",
            resolutionApproachDesc:
              "Helpdesk, monitoring, maintenance, security, procurement and third-party providers, all run by GS IT.",
          },
          {
            id: "medium-priority",
            priorityLabel: "Hybrid",
            title: "Co-Managed IT",
            description:
              "Your IT team stays in charge, with extra support where it is needed.",
            onsiteSupportTime: "Shared",
            resolutionApproachTitle: "Extra depth and cover",
            resolutionApproachDesc:
              "We take the helpdesk, monitoring or specialist work you choose, and cover nights, leave and peaks.",
          },
          {
            id: "low-priority",
            priorityLabel: "Defined scope",
            title: "Project-Based Outsourcing",
            titleLinks: [
              { text: "Project-Based Outsourcing", href: "/it-relocation" },
            ],
            description: "For rollouts, migrations, audits and office moves.",
            onsiteSupportTime: "Per project",
            resolutionApproachTitle: "Scoped and delivered",
            resolutionApproachDesc:
              "A fixed scope and plan, handed back with documentation when the work is done.",
          },
        ],
        disclaimer:
          "Scope, service levels and fees are agreed in your proposal, and you can move between models as your needs change. Need engineers placed at your office? See",
        disclaimerLink: {
          text: "Resident & On-Site Engineers",
          href: "/resident-it-engineer-amc",
        },
      },
      cta: {
        title: "Not sure which model fits?",
        text: "We will review your IT, your team and your growth plans, and recommend the right split between GS IT and your own staff.",
        button: { text: "Discuss your requirements", href: "#get-a-quote" },
      },
    },
    {
      type: "tagCards",
      id: "services",
      head: {
        tag: "What’s Included",
        heading: "Your Complete\nOutsourced IT Department",
        highlightLast: 3,
        subhead:
          "Every service an in-house IT team would provide, delivered as outsourced IT support by GS IT specialists and scoped to what your business needs.",
      },
      items: [
        {
          tag: "Helpdesk",
          title: "IT Helpdesk and User Support",
          description:
            "Remote and desk-side help for users, devices and everyday requests.",
        },
        {
          tag: "Monitoring",
          title: "24/7 NOC Monitoring",
          description:
            "Network, servers, cloud and backups watched by GS IT’s own NOC, per your contract terms.",
        },
        {
          tag: "On site",
          title: "On-Site Engineers",
          description:
            "Scheduled visits or a resident engineer for hands-on work.",
        },
        {
          tag: "Maintenance",
          title: "Patching and Maintenance",
          description:
            "Updates, health checks and preventive maintenance on a schedule.",
        },
        {
          tag: "Security",
          title: "Cybersecurity Management",
          description:
            "Firewalls, endpoint protection, email security and access reviews.",
        },
        {
          tag: "Cloud",
          title: "Microsoft 365 and Cloud Admin",
          description:
            "Users, licenses, mailboxes and Azure resources managed for you.",
        },
        {
          tag: "Procurement",
          title: "Hardware and License Procurement",
          description:
            "Laptops, network equipment and licenses sourced, set up and tracked.",
        },
        {
          tag: "Providers",
          title: "ISP and Software Provider Management",
          description:
            "One point of contact for your ISP, software and hardware suppliers.",
        },
        {
          tag: "Compare",
          title: "Prefer an IT AMC?",
          description:
            "For maintenance and support without full outsourcing, see our IT AMC plans. Learn more",
          isDarkTag: true,
          href: "/it-amc-dubai",
        },
      ],
      box: {
        title: "How your contract is scoped",
        text: "Your proposal is built around your business. It sets out:",
        checks: [
          "Users, devices and sites covered",
          "Services in scope, from helpdesk to security",
          "On-site visits or a resident engineer",
          "Service levels for each priority",
          "User onboarding, offboarding and asset register",
          "IT planning and budget support",
          "Monthly fee and contract term",
        ],
      },
      cta: {
        title: "Fully outsourced, or just the gaps",
        text: "Outsource your whole IT function, or only the parts your team cannot cover. Both start with an IT assessment.",
        button: { text: "Book an IT assessment", href: "#get-a-quote" },
      },
    },
    {
      type: "steps",
      id: "how-it-works",
      head: {
        tag: "How It Works",
        heading: "A Planned Handover,\nNot a Leap of Faith",
        highlightLast: 5,
        subhead:
          "The handover is where outsourcing succeeds or fails, so every transition follows the same structured path.",
        variant: "stackRule",
      },
      items: [
        {
          title: "IT Assessment",
          text: "We review your systems, users, providers, risks and what your team handles today.",
        },
        {
          title: "Proposal and Scope",
          text: "You receive a written proposal with services, service levels, fees and a transition plan.",
        },
        {
          title: "Knowledge Transfer",
          text: "We collect documentation, credentials and contracts from your team or current provider.",
        },
        {
          title: "Onboarding and Tooling",
          text: "Monitoring, ticketing and remote support are set up, and your staff learn how to get help.",
        },
        {
          title: "Stabilize and Fix",
          text: "The first weeks focus on open issues, quick wins and closing documentation gaps.",
        },
        {
          title: "Run and Improve",
          text: "Day-to-day service runs to the agreed levels, with reviews and a plan for improvements.",
        },
      ],
      box: {
        title: "Switching From Another Provider?",
        text: "We coordinate the handover with your current IT provider, so documentation, passwords and contracts move across without gaps.",
        button: { text: "Talk to us", href: "#get-a-quote" },
        checks: [
          "Documentation and credentials collected first.",
          "Running services stay up during the handover.",
          "Your data and documentation remain yours.",
          "One partner for IT, AV, ELV and security.",
        ],
      },
    },
    {
      type: "comparison",
      id: "comparison",
      data: {
        header: {
          tag: "The Difference",
          heading: "In-House IT Team\nor IT Outsourcing?",
          highlightLast: 3,
          subhead:
            "A single in-house hire covers office hours and one skill set. Outsourcing gives you a whole team, with cover and depth that are hard to hire.",
        },
        columns: ["ASPECT", "IN-HOUSE IT TEAM", "GS IT Outsourcing"],
        badge: "Outsourced",
        highlight: {
          title: "GS IT Outsourcing",
          sub: "Your IT department, managed",
        },
        ariaLabel: "In-house IT team and IT outsourcing comparison",
        rows: [
          {
            id: "cost",
            coverageArea: "Cost",
            typicalITAMC: {
              status: "count",
              text: "Salaries, visas, training and tools",
            },
            gsIt360: { status: "covered", text: "One scoped monthly fee" },
          },
          {
            id: "skills",
            coverageArea: "Skills",
            typicalITAMC: {
              status: "count",
              text: "Limited to the people you hire",
            },
            gsIt360: {
              status: "covered",
              text: "Network, cloud, security and AV specialists",
            },
          },
          {
            id: "coverage",
            coverageArea: "Coverage",
            typicalITAMC: {
              status: "not-covered",
              text: "Office hours, gaps during leave",
            },
            gsIt360: {
              status: "covered",
              text: "Team cover, with 24/7 monitoring per contract",
            },
          },
          {
            id: "start",
            coverageArea: "Getting started",
            typicalITAMC: {
              status: "count",
              text: "Months to recruit and onboard",
            },
            gsIt360: {
              status: "covered",
              text: "Starts with an assessment and transition plan",
            },
          },
          {
            id: "scaling",
            coverageArea: "Scaling",
            typicalITAMC: {
              status: "count",
              text: "A new hire for every growth step",
            },
            gsIt360: {
              status: "covered",
              text: "Users and sites added to your contract",
            },
          },
          {
            id: "security",
            coverageArea: "Security and patching",
            typicalITAMC: {
              status: "count",
              text: "Depends on available time",
            },
            gsIt360: { status: "covered", text: "Scheduled and tracked" },
          },
          {
            id: "docs",
            coverageArea: "Documentation",
            typicalITAMC: {
              status: "not-covered",
              text: "Often in one person’s head",
            },
            gsIt360: {
              status: "covered",
              text: "Asset register and documentation kept current",
            },
          },
          {
            id: "control",
            coverageArea: "Control",
            typicalITAMC: { status: "count", text: "Full, day to day" },
            gsIt360: {
              status: "covered",
              text: "Agreed service levels and full ticket visibility",
            },
          },
        ],
        footers: {
          left: {
            title: "In-house: maximum control",
            description:
              "Works when you can hire, retain and cover a full team with the skills you need.",
          },
          right: {
            title: "GS IT outsourcing: a full team, one fee",
            description:
              "Best when you need complete IT coverage without building the department yourself.",
          },
        },
      },
      footerHeading: "h3",
    },
    {
      type: "checklists",
      id: "accountability",
      head: {
        tag: "What You Receive",
        heading: "Accountability You Can See",
        highlightLast: 3,
        subhead: "Outsourcing only works when you can see the service working.",
      },
      fit: {
        listHeading: "h3",
        business: {
          title: "Every Day",
          items: [
            {
              title: "A single point of contact",
              description: "Someone who knows your business and your setup",
            },
            {
              title: "Tracked tickets",
              description:
                "Every request logged, prioritized and followed through",
            },
            {
              title: "Escalation to specialists",
              description: "L2 and L3 engineers for complex issues",
            },
          ],
        },
        challenges: {
          title: "In Every Review",
          type: "check",
          items: [
            {
              title: "Service performance",
              description: "Tickets and response against the agreed levels",
            },
            {
              title: "Risks and aging equipment",
              description:
                "Security gaps, end-of-life devices and renewals ahead",
            },
            {
              title: "IT roadmap and budget",
              description: "Recommended next steps, ranked by business impact",
            },
          ],
        },
        note: {
          title: "Your Data and Documentation Stay Yours",
          description:
            "Passwords, documentation and system records belong to your business. If you ever change provider, they are handed over in an orderly way.",
        },
      },
    },
    {
      type: "team",
      id: "why-gs-it",
      head: {
        tag: "Why Choose GS IT",
        heading: "One Partner.\nEvery Layer of Your IT.",
        highlightLast: 5,
        subhead: `As an IT outsourcing company with ${portfolioData.years}+ years in the UAE, GS IT brings the depth of a full IT department to your business, backed by 75+ engineers across IT, AV, ELV and security.`,
      },
      // Icons are Lucide names matching the handoff's inline SVGs
      teams: [
        {
          id: "every-layer",
          title: "IT, AV, ELV and Security",
          description:
            "Every layer under one contract and one point of contact",
          icon: "Layers",
        },
        {
          id: "own-noc",
          title: "Own 24/7 NOC",
          description:
            "Your systems monitored by GS IT engineers, per contract terms",
          icon: "Server",
        },
        {
          id: "contact",
          title: "A Contact Who Knows You",
          description:
            "One person who understands your business and your setup",
          icon: "UserCheck",
        },
        {
          id: "certified",
          title: "Certified Engineers",
          description: "Accredited across the platforms we manage for you",
          icon: "BadgeCheck",
        },
        {
          id: "scales",
          title: "Scales With You",
          description:
            "New users, offices and systems added to the same service",
          icon: "Building",
        },
        {
          id: "handover",
          title: "Structured Handover",
          description:
            "Documentation, credentials and contracts collected before we take over",
          icon: "ClipboardCheck",
        },
      ],
      accreditation: {
        title: "Key accreditation",
        subtitle:
          "Authorized partner and certified across the platforms we maintain for you.",
      },
    },
    {
      type: "reviews",
      id: "reviews",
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
        heading: "Complete Your\nIT Model",
        highlightLast: 2,
        subhead:
          "Services that work alongside IT outsourcing, or on their own.",
      },
      items: [
        {
          icon: '<path d="M12 12h.01"></path> <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"></path> <path d="M22 13a18.15 18.15 0 0 1-20 0"></path> <rect height="14" rx="2" width="20" x="2" y="6"></rect>',
          title: "IT AMC Services",
          href: "/it-amc-dubai",
        },
        {
          icon: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path>',
          title: "24/7 IT Monitoring (NOC)",
          href: "/24-7-it-monitoring-noc-dubai",
        },
        {
          icon: '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"></path> <path d="M21 16v2a4 4 0 0 1-4 4h-5"></path>',
          title: "On-Call and 24/7 IT Support",
          href: "/oncall-it-support-dubai",
        },
        {
          icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path> <circle cx="9" cy="7" r="4"></circle> <polyline points="16 11 18 13 22 9"></polyline>',
          title: "Resident and On-Site Engineers",
          href: "/resident-it-engineer-amc",
        },
        {
          icon: '<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"></path> <circle cx="12" cy="12" r="10"></circle>',
          title: "IT Consulting",
          href: "/it-consulting",
        },
        {
          icon: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path> <path d="M15 18H9"></path> <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path> <circle cx="17" cy="18" r="2"></circle> <circle cx="7" cy="18" r="2"></circle>',
          title: "IT Relocation",
          href: "/it-relocation",
        },
        {
          icon: '<path d="M12 17v4"></path> <path d="m15.2 4.9-.9-.4"></path> <path d="m15.2 7.1-.9.4"></path> <path d="m16.9 3.2-.4-.9"></path> <path d="m16.9 8.8-.4.9"></path> <path d="m19.5 2.3-.4.9"></path> <path d="m19.5 9.7-.4-.9"></path> <path d="m21.7 4.5-.9.4"></path> <path d="m21.7 7.5-.9-.4"></path> <path d="M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"></path> <path d="M8 21h8"></path> <circle cx="18" cy="6" r="3"></circle>',
          title: "Managed IT Services",
          href: "/managed-it-services-dubai",
        },
        {
          icon: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path> <path d="m9 12 2 2 4-4"></path>',
          title: "Cybersecurity Solutions",
          href: "/cyber-security-solutions-dubai",
        },
      ],
    },
    {
      type: "faq",
      id: "faq",
      head: {
        tag: "FAQs",
        heading: "Questions About IT Outsourcing",
        highlightLast: 0,
        subhead: "",
      },
      items: FAQS,
    },
    {
      type: "callback",
      id: "get-a-quote",

      image: `${IMG}/it-out-source-cta.jpg`,
      imageRatio: 765 / 1856,
      mobileImage: `${IMG}/it-out-source-cta-mobile.webp`,
      mobileImageRatio:  765 / 920,
      mobileImageFade: true,

      tag: "Get Started",
      heading: "Hand Over the IT.\nKeep Full Visibility.",
      highlightLast: 3,
      text: "IT assessment · Written proposal with scope, service levels and transition plan · Fully managed, co-managed or project-based",
      // button: { text: "Get an outsourcing proposal", href: "#cb-name" }, // Hidden: the form beside this section is the only action
      form: {
        title: "Request a Call Back",
        titleAs: "p",
        subtitle: "Tell us about your users, sites and current IT setup.",
        submitText: "Request Call Back",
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
            rows: 4,
            placeholder:
              "Number of users and sites, current IT setup (in-house or provider), and what you want to outsource",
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
      description:
        "GS IT (Global Surf IT Infrastructure) is a Dubai-based provider of IT, AV, ELV and security solutions and managed services for businesses across the UAE.",
      url: `${SITE}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE}/#logo`,
        url: `${SITE}/assets/images/logo.svg`,
        contentUrl: `${SITE}/assets/images/logo.svg`,
        width: 200,
        height: 61,
        caption: "GS IT",
      },
      image: { "@id": `${SITE}/#logo` },
      telephone: contactData.phone,
      email: "hello@gs-it.ae",
      address: {
        "@type": "PostalAddress",
        streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
        postOfficeBoxNumber: "13653",
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        addressCountry: "AE",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 25.117789,
        longitude: 55.390675,
      },
      hasMap:
        "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:30",
          closes: "17:30",
        },
      ],
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      sameAs: [
        "https://x.com/gsituae",
        "https://www.facebook.com/gsituae/",
        "https://www.linkedin.com/company/gsituae/",
        "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "GS IT",
      inLanguage: "en-US",
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE}${PATH}#webpage`,
      url: `${SITE}${PATH}`,
      name: META_TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE}/#website` },
      publisher: { "@id": `${SITE}/#organization` },
      about: { "@id": `${SITE}${PATH}#service` },
      mainEntity: { "@id": `${SITE}${PATH}#service` },
      breadcrumb: { "@id": `${SITE}${PATH}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${SITE}${PATH}#primaryimage`,
        url: `${SITE}${IMG}/it-outsourcing-dubai-og.jpg`,
        contentUrl: `${SITE}${IMG}/it-outsourcing-dubai-og.jpg`,
        width: 920,
        height: 765,

        caption: HERO_ALT,
      },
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
          name: "Managed IT Services",
          item: `${SITE}/managed-it-services-dubai`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "IT Outsourcing",
          item: `${SITE}${PATH}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}${PATH}#service`,
      name: "IT Outsourcing Services in Dubai",
      serviceType: [
        "IT outsourcing",
        "Co-managed IT",
        "Outsourced IT department",
        "Project-based IT outsourcing",
      ],
      description:
        "GS IT runs IT end to end or alongside in-house teams for UAE businesses: helpdesk and user support, 24/7 NOC monitoring under the client contract terms, on-site engineers, patching and maintenance, cybersecurity management, Microsoft 365 and cloud administration, procurement and third-party provider management.",
      url: `${SITE}${PATH}`,
      image: { "@id": `${SITE}${PATH}#primaryimage` },
      mainEntityOfPage: { "@id": `${SITE}${PATH}#webpage` },
      provider: { "@id": `${SITE}/#organization` },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Managed IT Services",
          url: `${SITE}/managed-it-services-dubai`,
        },
        {
          "@type": "Service",
          name: "IT AMC Services",
          url: `${SITE}/it-amc-dubai`,
        },
        {
          "@type": "Service",
          name: "24/7 IT Monitoring (NOC)",
          url: `${SITE}/24-7-it-monitoring-noc-dubai`,
        },
        {
          "@type": "Service",
          name: "On-Call and 24/7 IT Support",
          url: `${SITE}/oncall-it-support-dubai`,
        },
        {
          "@type": "Service",
          name: "IT Consulting",
          url: `${SITE}/it-consulting`,
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "IT outsourcing models",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Fully Managed IT" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Co-Managed IT" },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Project-Based Outsourcing",
            },
          },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}${PATH}#faq`,
      isPartOf: { "@id": `${SITE}${PATH}#webpage` },
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};
