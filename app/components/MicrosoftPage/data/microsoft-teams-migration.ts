import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/microsoft-teams-migration`;
const DESCRIPTION =
  "Microsoft Teams migration in Dubai: teams, channels, chats and files moved to a new tenant, or Slack moved into Teams. Planned by GS IT.";

const ALT = "IT engineer moving files and folders between two monitors during a migration";
const TICK_TEAMS = "<circle cx=\"9\" cy=\"8\" r=\"3.2\"></circle><circle cx=\"17\" cy=\"9.5\" r=\"2.5\"></circle><path d=\"M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7\"></path>";
const GRID = "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>";

const faqs = [
  {
    question: "Can Teams chats move from one Microsoft 365 tenant to another?",
    answer: "Yes. Microsoft's cross-tenant migration orchestrator moves one-to-one and group chats and meetings with each user's mailbox and OneDrive. It needs a per-user add-on license and does not move teams and channels, so we use specialist tools for those.",
    links: [{ text: "cross-tenant migration orchestrator", href: "/tenant-to-tenant-migration-services" }]
  },
  {
    question: "Can Slack be moved to Microsoft Teams?",
    answer: "Microsoft offers a free Slack to Teams migration tool that moves public and private channels with their messages, files and membership. Slack direct messages need a third-party tool. If you are moving from Slack, tell us about your workspace and we will advise on the options."
  },
  {
    question: "Do channel files move with the channel?",
    answer: "Yes. Channel files are stored in the team's SharePoint site, so they move with the channel and keep their folder structure."
  },
  {
    question: "Will users lose access during a Teams migration?",
    answer: "No. Teams, channels and files are copied ahead of time. Users switch in planned batches, and the old tenant can stay read-only for a period so people can look up older conversations."
  },
  {
    question: "How long does a Teams migration take?",
    answer: "It depends on the number of users and teams, and on how much chat history moves. A small company can switch in a few days. Larger moves run in batches over several weeks, with each batch planned in advance."
  },
  {
    question: "What is Microsoft Teams migration?",
    answer: "Microsoft Teams migration moves teams, channels, files, chats and settings from one Microsoft 365 tenant to another, or moves a platform such as Slack into Teams. It is usually needed after a merger, acquisition or company split, and it normally combines Microsoft's tools with specialist tools."
  },
  {
    question: "Can Microsoft Teams be migrated manually?",
    answer: "Only for a very small setup. Recreating teams, adding members and copying files by hand is slow and error-prone, and conversation history is usually lost. Migration tools keep channel structure, members and files, so we recommend them for anything beyond a handful of teams."
  }
];

export const page: MicrosoftPageData = {
  slug: "microsoft-teams-migration",
  seo: {
    title: "Microsoft Teams Migration Services in Dubai, UAE | GS IT",
    description: DESCRIPTION,
    ogTitle: "Move Microsoft Teams to a New Tenant with GS IT in Dubai",
    ogDescription:
      "Channels, chats and files move with the right tool for each. Content is copied ahead, users switch in batches. Ask GS IT for a plan.",
    // Share image: app/(user)/microsoft-teams-migration/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/microsoft-migration-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt: ALT,
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/microsoft-teams-migration/page.tsx.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // The Service image and primaryImageOfPage are set from the banner in page.tsx.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Microsoft Teams Migration in Dubai",
      serviceType: [
        "Microsoft Teams migration",
        "Teams and channels migration between Microsoft 365 tenants",
        "Teams chat and meeting migration",
        "Slack to Teams migration",
      ],
      description: DESCRIPTION,
      url: URL,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "What we move in Microsoft Teams",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Teams and channels migration",
              description:
                "Teams, channels and their content move between Microsoft 365 tenants.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Chats and meetings migration",
              description:
                "Each user's chats and meetings move along with their mailbox and OneDrive.",
            },
          },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Microsoft Teams Migration Services in Dubai, UAE | GS IT",
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${CANONICAL_SITE}/#website`,
        url: `${CANONICAL_SITE}/`,
        name: "GS IT",
        publisher: businessRef,
      },
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Microsoft",
          item: "https://www.gs-it.ae/microsoft-partner-dubai",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Microsoft 365",
          item: "https://www.gs-it.ae/microsoft-365",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Migration",
          item: "https://www.gs-it.ae/microsoft-365-migration-service",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Microsoft Teams",
          item: "https://www.gs-it.ae/microsoft-teams-migration",
        },
      ],
    },
  ],
  heroPhoto: true, // full-width photo banner
  heroDark: true, // dark hero from 768px up; phones keep the light hero
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    tag: "Microsoft Teams Migration",
    heading: "Microsoft Teams migration\nfor teams, channels, chats and files",
    highlightLast: 5,
    description:
      "A merger, acquisition or company split often means moving Microsoft Teams from one Microsoft 365 tenant to another. GS IT moves teams, channels, files and chat history for businesses in Dubai and across the UAE, using Microsoft's tools where they fit and specialist tools where they do not.",
    backgroundImage: "/assets/images/microsoft/microsoft-teams-migration.jpg",
    backgroundImageAlt: ALT,
    mobbanner: "/assets/images/microsoft/microsoft-teams-migration-mobile.webp",
    buttons: [
      {
        text: "See what moves",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#options",
      },
      {
        text: "Plan a migration",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=migrate&src=Hero%3A+Plan+a+migration",
      },
    ],
    points: [
      { value: "Tenant to tenant", desc: "after mergers and splits" },
      { value: "Chats", desc: "moved with each user" },
      { value: "Channels", desc: "with members and files" },
    ],
  },
  sections: [
    {
      type: "products",
      id: "options",
      data: {
        tag: "What we move",
        heading: "Every part of Teams,\nwith the right tool",
        highlightLast: 4,
        subhead:
          "No single tool moves everything in Teams. We combine Microsoft's tools and specialist tools so nothing important is left behind.",
        data: [
          {
            id: "teams-channels",
            icon: TICK_TEAMS,
            kicker: "Specialist tools",
            title: "Teams and channels",
            lead: "Teams, channels and their content move between Microsoft 365 tenants.",
            points: [
              "Teams with standard and private channels",
              "Channel posts and files",
              "Members and owners",
              "Tabs, Planner and apps reviewed",
            ],
            licence: {
              label: "Licensing",
              text: "Moved with specialist migration tools chosen for your project.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Another+Microsoft+365+tenant&src=Product%3A+Teams+and+channels",
            },
          },
          {
            id: "chats",
            icon: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path>',
            kicker: "Microsoft native",
            title: "Chats and meetings",
            lead: "Each user's chats and meetings move along with their mailbox and OneDrive.",
            points: [
              "One-to-one and group chats",
              "Teams meetings",
              "Moved per user, in batches",
              "Uses Microsoft's cross-tenant migration orchestrator",
            ],
            licence: {
              label: "Licensing",
              text: "Needs a per-user cross-tenant migration add-on license.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Another+Microsoft+365+tenant&src=Product%3A+Chats+and+meetings",
            },
          },
        ],
      },
    },
    {
      type: "options",
      data: {
        tag: "Native or specialist",
        heading: "What Microsoft's tools move,\nand what needs more",
        highlightLast: 3,
        subhead:
          "Microsoft's own tools now cover more of a Teams move than before. The gaps decide which specialist tools a project needs.",
        data: [],
        table: {
          columns: ["What moves", "Microsoft's tools", "Specialist tools"],
          rows: [
            { cells: ["Mailboxes and OneDrive", "Included", "Included"] },
            {
              cells: [
                "One-to-one and group chats",
                "Included, with the orchestrator",
                "Included",
              ],
            },
            {
              cells: [
                "Teams and channels between tenants",
                "Not included",
                "Included",
              ],
            },
            {
              cells: [
                "Slack channels",
                "Included, with the Slack to Teams tool",
                "Included",
              ],
            },
            {
              cells: [
                "Slack direct messages",
                "Not included",
                "Included with some tools",
              ],
            },
          ],
          note: "Microsoft's migration tools change often. We confirm the current options for your tenant during the assessment.",
        },
        buttons: [
          {
            text: "Get a quote for your users",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=quote&src=Table%3A+Get+a+quote",
          },
        ],
      },
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "Staged ahead,\nswitched in batches",
        highlightLast: 3,
        subhead:
          "Most content is copied before anyone switches, so the move feels like a normal working day.",
        data: [
          {
            title: "Inventory",
            text: "Teams, channels, owners, sizes and the apps in use.",
          },
          {
            title: "Map",
            text: "Users, teams and owners matched to the target tenant.",
          },
          {
            title: "Pre-stage",
            text: "Teams, channels and files copied ahead of the switch.",
          },
          {
            title: "Switch",
            text: "Users moved in batches, with chats moving alongside.",
          },
          {
            title: "Support",
            text: "Teams on desktop and mobile set up, with help on the first days.",
          },
        ],
      },
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Good to know",
        heading: "What to expect\nafter the move",
        highlightLast: 3,
        subhead:
          "A few things work differently in a new tenant. We plan for them so users are not surprised.",
        data: [
          {
            icon: '<circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path>',
            title: "Old chats for reference",
            description:
              "The old tenant can stay read-only for a period, if you need it.",
          },
          {
            icon: '<rect x="4" y="5" width="16" height="15" rx="2"></rect><path d="M4 10h16M9 3v4M15 3v4"></path>',
            title: "Meeting links",
            description:
              "Meeting links change in the new tenant, so recurring meetings are updated.",
          },
          {
            icon: '<circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4 4-6 8-6s7 2 8 6"></path>',
            title: "Guests",
            description:
              "External guests are invited again to the teams they need.",
          },
          {
            icon: GRID,
            title: "Apps and bots",
            description:
              "Apps and bots are reviewed and reconnected in the new tenant.",
          },
        ],
      },
    },
    {
      type: "services",
      columns: 3,
      data: {
        tag: "Related",
        heading: "Teams usually moves\nwith the rest of the tenant",
        highlightLast: 5,
        subhead:
          "A Teams move is usually part of a wider tenant-to-tenant migration.",
        data: [
          {
            icon: '<path d="M4 7h13l-3-3M20 17H7l3 3"></path>',
            title: "Tenant-to-tenant migration",
            description:
              "Mailboxes, OneDrive, Teams and domains between Microsoft 365 tenants.",
            link: {
              text: "Learn more",
              href: "/tenant-to-tenant-migration-services",
            },
          },
          {
            icon: GRID,
            title: "All Microsoft 365 migrations",
            description:
              "Every migration type, the process and what we need from you.",
            link: {
              text: "Learn more",
              href: "/microsoft-365-migration-service",
            },
          },
          {
            icon: '<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"></path>',
            title: "SharePoint migration",
            description:
              "Sites, lists and libraries from SharePoint Server to SharePoint Online.",
            link: { text: "Learn more", href: "/sharepoint-migration" },
          },
        ],
      },
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "Microsoft Teams migration\nquestions answered",
    highlightLast: 2,
    faqData: faqs,
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Microsoft Teams migration\nwith a migration specialist",
    highlightLast: 4,
    steps: [
      "Tell us what you are moving and how much.",
      "We assess it and recommend the method and timeline.",
      "You get a plan with scope, timeline and quote.",
    ],
    glance: {
      strong: "Microsoft Solutions Partner in Dubai",
      text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. See every migration type on our Microsoft 365 migration page.`,
      links: [
        {
          text: "Microsoft 365 migration page",
          href: "/microsoft-365-migration-service",
        },
      ],
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "migrate",
        label: "Plan a migration",
        title: "Plan your migration",
        pickName: "Plan a migration",
        doneName: "plan a migration",
        modelField: "source",
      },
      {
        value: "quote",
        label: "Quote",
        title: "Request a migration quote",
        pickName: "Quote",
        doneName: "quote",
        modelField: "source",
      },
    ],
    fields: [
      {
        name: "source",
        label: "Moving from",
        type: "select",
        show: ["migrate", "quote", "review"],
        full: true,
        empty: "Select",
        options: ["Another Microsoft 365 tenant", "Not sure"],
      },
      {
        name: "users",
        label: "Number of users or mailboxes",
        type: "select",
        show: ["migrate", "quote", "review"],
        empty: "Select",
        options: [
          "Up to 25",
          "26 to 100",
          "101 to 300",
          "301 to 1,000",
          "Over 1,000",
        ],
      },
      {
        name: "data_volume",
        label: "Approximate data volume",
        type: "select",
        show: ["migrate", "quote", "review"],
        empty: "Select",
        options: [
          "Under 100 GB",
          "100 GB to 1 TB",
          "1 TB to 5 TB",
          "Over 5 TB",
          "Not sure",
        ],
      },
      {
        name: "target_date",
        label: "Target completion date",
        type: "month",
        show: ["migrate", "quote"],
        calendar: true, // the site's month picker; months before the current one can't be picked
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder:
      "Number of users and teams, where you are moving from, deadline",
    page: "microsoft-teams-migration",
    formKey: "service_tabbed_enquiry",
    endpoint: "/api/lets-talk",
    submitText: "Send request",
    sendingText: "Sending…",
    smallText:
      "A GS IT Microsoft specialist will review your request and reply with next steps.",
    errorText:
      "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thank you. Your request is in.",
    engineer: "Microsoft specialist",
    againText: "Send another request",
  },
  footNote:
    "Microsoft, Microsoft 365, Azure, Microsoft Defender, Microsoft Entra, Microsoft Intune, Microsoft Purview, Microsoft Sentinel, Copilot, Teams, Windows and Windows 365 are trademarks of the Microsoft group of companies.",
};
