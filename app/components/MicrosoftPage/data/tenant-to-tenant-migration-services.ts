import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/tenant-to-tenant-migration-services`;

export const page: MicrosoftPageData = {
  slug: "tenant-to-tenant-migration-services",
  seo: {
    title: "Microsoft 365 Tenant-to-Tenant Migration in Dubai | GS IT",
    description:
      "Microsoft 365 (Office 365) tenant-to-tenant migration in Dubai for mergers, acquisitions and divestitures: mailboxes, OneDrive, domains and devices, by GS IT.",
    ogTitle: "Merging or Splitting Microsoft 365 Tenants? Plan the Move with GS IT",
    ogDescription:
      "Mailboxes and OneDrive pre-staged in the background, specialist tools for Teams and SharePoint, and one planned cutover window for your domain. Based in Dubai.",
    // Share image: app/(user)/tenant-to-tenant-migration-services/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/microsoft-migration-monitor-mobile.webp",
    imageWidth: 1000,
    imageHeight: 807,
    imageType: "image/webp",
    imageAlt:
      "Monitor showing Microsoft 365 data moving between two tenants, with Teams, OneDrive, SharePoint and Outlook icons",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/tenant-to-tenant-migration-services/page.tsx.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // primaryImageOfPage and the Service image are set from the banner in page.tsx.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Microsoft 365 Tenant-to-Tenant Migration in Dubai | GS IT",
      description:
        "Microsoft 365 (Office 365) tenant-to-tenant migration in Dubai for mergers, acquisitions and divestitures: mailboxes, OneDrive, domains and devices, by GS IT.",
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
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Microsoft 365 Tenant-to-Tenant Migration in Dubai",
      serviceType: "Microsoft 365 tenant-to-tenant migration",
      url: URL,
      description:
        "GS IT plans and runs Microsoft 365 tenant-to-tenant migrations in Dubai for mergers, acquisitions and divestitures: mailboxes, OneDrive, Teams, SharePoint sites, domains and devices. Data is pre-staged in the background and the domain is switched in one planned window outside working hours.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Companies merging, splitting or rebranding Microsoft 365 tenants",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Every Workload, with the Right Tool",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mailboxes",
              description:
                "Email, calendars, contacts and tasks moved between tenants, pre-staged in the background before the switch.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "OneDrive",
              description: "Each user's OneDrive moved to their new account.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Teams and SharePoint sites",
              description:
                "Team sites, channels and shared libraries moved with specialist third-party migration tools.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Domains and identities",
              description:
                "Email domains and user accounts moved to the target tenant, with user, group and permission mapping.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Devices and apps",
              description:
                "Laptops and phones re-enrolled in the target tenant, with Outlook, OneDrive and Teams reconnected.",
            },
          },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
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
          name: "Tenant to tenant",
          item: "https://www.gs-it.ae/tenant-to-tenant-migration-services",
        },
      ],
    },
  ],
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    tag: "Tenant to tenant migration",
    heading:
      "Tenant-to-tenant migration in Dubai for mergers, acquisitions and divestitures",
    highlightLast: 5,
    description:
      "When companies merge, split or rebrand, their Microsoft 365 (formerly Office 365) tenants have to follow. GS IT moves mailboxes, OneDrive, Teams, SharePoint and domains between tenants, keeps the switch short, and reconnects users and devices afterwards.",
    backgroundImage: "/assets/images/microsoft/microsoft-migration-banner.jpg",
    backgroundImageAlt:
      "Monitor showing Microsoft 365 data moving between two tenants, with Teams, OneDrive, SharePoint and Outlook icons",
    mobbanner:
      "/assets/images/microsoft/microsoft-migration-monitor-mobile.webp",
    buttons: [
      {
        text: "See what moves",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#moves",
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
      {
        value: "3",
        desc: "Tenant move scenarios covered",
      },
      {
        value: "1 license",
        desc: "per user for Microsoft's native tools",
      },
      {
        value: "Out of hours",
        desc: "domain cutover",
      },
    ],
  },
  sections: [
    {
      type: "products",
      id: "moves",
      data: {
        tag: "What moves",
        heading: "Every workload,\nwith the right tool",
        highlightLast: 4,
        subhead:
          "Microsoft's native tools move mailboxes and OneDrive. Shared Teams and SharePoint content needs specialist tools. We plan each workload separately.",
        data: [
          {
            id: "mailboxes",
            icon: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path>',
            kicker: "Mail",
            title: "Mailboxes",
            lead: "Email, calendars, contacts and tasks move between tenants.",
            points: [
              "Microsoft cross-tenant mailbox migration",
              "Pre-staged in the background before the switch",
              "Shared and resource mailboxes included",
            ],
            licence: {
              label: "Licensing",
              text: "Needs Microsoft's Cross-Tenant User Data Migration add-on, one per user.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Mailboxes&src=Product%3A+Mailboxes",
            },
          },
          {
            id: "onedrive",
            icon: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"></path>',
            kicker: "Files",
            title: "OneDrive",
            lead: "Each user's OneDrive moves to their new account.",
            points: [
              "Microsoft cross-tenant OneDrive migration",
              "Files and sharing within the user's OneDrive",
              "Covered by the same per-user add-on",
            ],
            licence: {
              label: "Licensing",
              text: "Same add-on as mailboxes.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=OneDrive&src=Product%3A+OneDrive",
            },
          },
          {
            id: "teams-sharepoint",
            icon: '<circle cx="9" cy="8" r="3.2"></circle><circle cx="17" cy="9.5" r="2.5"></circle><path d="M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7"></path>',
            kicker: "Collaboration",
            title: "Teams and SharePoint sites",
            lead: "Team sites, channels and shared libraries, which Microsoft's native tool does not move.",
            points: [
              "SharePoint sites and libraries",
              "Teams, channels and their files",
              "Chat history where the tool supports it",
              "Planned with specialist third-party migration tools",
            ],
            licence: {
              label: "Licensing",
              text: "Tool licensing depends on scope.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Teams+and+SharePoint+sites&src=Product%3A+Teams+and+SharePoint+sites",
            },
          },
          {
            id: "domains",
            icon: '<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"></path>',
            kicker: "Identity",
            title: "Domains and identities",
            lead: "Email domains and user accounts move to the target tenant.",
            points: [
              "Domain removed from the source and added to the target",
              "Planned cutover window for the domain move",
              "User, group and permission mapping",
            ],
            licence: {
              label: "Licensing",
              text: "Part of every tenant migration.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Domains+and+identities&src=Product%3A+Domains+and+identities",
            },
          },
          {
            id: "devices",
            icon: '<rect x="3" y="4" width="14" height="10" rx="1.5"></rect><path d="M7 18h6"></path><rect x="17" y="9" width="5" height="11" rx="1.2"></rect>',
            kicker: "Endpoints",
            title: "Devices and apps",
            lead: "Laptops and phones reconnected to the new tenant.",
            points: [
              "Devices re-enrolled in the target Intune",
              "Outlook, OneDrive and Teams reconnected",
              "App and security policies rebuilt",
            ],
            licence: {
              label: "Licensing",
              text: "Planned with your IT team.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Devices+and+apps&src=Product%3A+Devices+and+apps",
            },
          },
        ],
      },
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "Pre-staged,\nthen switched in one window",
        highlightLast: 5,
        subhead:
          "The bulk of the data moves before the switch. The cutover window covers the domain move and a final sync. Smaller tenants can move in a single event; larger ones move in phases.",
        data: [
          {
            title: "Discover",
            text: "Both tenants: users, mailboxes, OneDrive, Teams, sites, domains and devices.",
          },
          {
            title: "Design",
            text: "Identity mapping, domain plan, tools and the cutover window.",
          },
          {
            title: "Pre-stage",
            text: "Mailboxes and files copied in the background.",
          },
          {
            title: "Cut over",
            text: "Domain moved and final sync run outside working hours.",
          },
          {
            title: "Reconnect",
            text: "Outlook, OneDrive, Teams and devices reconnected for every user.",
          },
        ],
      },
    },
    {
      type: "ways",
      data: {
        tag: "Scenarios",
        heading: "Three reasons\ntenants move",
        highlightLast: 2,
        subhead: "Each scenario changes what moves and in which direction.",
        data: [
          {
            kicker: "Merger or acquisition",
            title: "Two tenants become one",
            text: "The acquired company moves into the parent's tenant.",
            points: ["Users and data consolidated", "One domain or both kept"],
          },
          {
            kicker: "Divestiture",
            title: "One tenant splits",
            text: "Part of the business moves to its own new tenant.",
            points: [
              "Selected users and data move out",
              "Shared content divided",
            ],
          },
          {
            dark: true,
            kicker: "Rebrand or restructure",
            title: "A fresh tenant",
            text: "The business moves to a new tenant with a new name or domain.",
            points: [
              "Clean start on a new tenant",
              "Old domain kept for mail forwarding",
            ],
          },
        ],
      },
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Related",
        heading: "Other migrations\nand next steps",
        highlightLast: 3,
        subhead:
          "Tenant moves often come with security and plan changes on the new tenant.",
        data: [
          {
            icon: '<rect x="4" y="4" width="7" height="7" rx="1.5"></rect><rect x="13" y="4" width="7" height="7" rx="1.5"></rect><rect x="4" y="13" width="7" height="7" rx="1.5"></rect><rect x="13" y="13" width="7" height="7" rx="1.5"></rect>',
            title: "All Microsoft 365 migrations",
            description:
              "Every migration type, the process and what we need from you.",
            link: {
              text: "Learn more",
              href: "/microsoft-365-migration-service",
            },
          },
          {
            icon: '<rect x="4" y="4" width="16" height="7" rx="1.5"></rect><rect x="4" y="13" width="16" height="7" rx="1.5"></rect><path d="M8 7.5h.01M8 16.5h.01"></path>',
            title: "Exchange Online migration",
            description:
              "On-premises Exchange Server mailboxes to Exchange Online.",
            link: {
              text: "Learn more",
              href: "/migrate-to-exchange",
            },
          },
          {
            icon: '<ellipse cx="12" cy="6" rx="8" ry="3"></ellipse><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"></path>',
            title: "File server to SharePoint and OneDrive",
            description:
              "File shares, Box, Dropbox and Google Drive to SharePoint and OneDrive.",
            link: {
              text: "Learn more",
              href: "/onedrive-sharepoint-file-migration",
            },
          },
          {
            icon: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"></path>',
            title: "Microsoft security",
            description: "Secure the target tenant before users arrive.",
            link: {
              text: "Learn more",
              href: "/microsoft-365-security",
            },
          },
        ],
      },
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "Microsoft 365 tenant-to-tenant migration\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question:
          "What do we need for a Microsoft 365 tenant-to-tenant migration?",
        answer:
          "Admin access to both tenants, Microsoft 365 licenses in the target tenant, and Microsoft's Cross-Tenant User Data Migration add-on for each user whose mailbox or OneDrive moves. Shared Teams and SharePoint content needs a third-party tool.",
        links: [
          {
            text: "Microsoft 365 licenses",
            href: "/microsoft-365-pricing-plans",
          },
        ],
      },
      {
        question:
          "Can Microsoft's native tools move Teams and SharePoint sites?",
        answer:
          "Not shared ones. Microsoft's cross-tenant tools move mailboxes and OneDrive, and a newer orchestrator adds Teams chats and meetings. Shared Teams, channels and SharePoint sites stay in the source tenant, so we move them with specialist tools. See Microsoft Teams migration.",
        links: [
          {
            text: "Microsoft Teams migration",
            href: "/microsoft-teams-migration",
          },
        ],
      },
      {
        question: "How does the domain move work?",
        answer:
          "An email domain can only belong to one tenant at a time. It is removed from the source tenant and added to the target during a planned cutover window, outside working hours. Mail sent during the switch can be delayed, so we plan the window outside working hours and check mail flow as soon as the domain is live in the target tenant.",
      },
      {
        question: "How long does a tenant-to-tenant migration take?",
        answer:
          "Planning takes most of the time. Data pre-stages in the background over days or weeks, depending on volume. The cutover itself usually fits into one evening or weekend.",
      },
      {
        question: "Will users need to set up their devices again?",
        answer:
          "Usually, yes. Devices are re-enrolled in the target tenant, and Outlook, OneDrive and Teams sign in to the new accounts. We prepare guides and support users on the first day.",
      },
      {
        question:
          "Can our users keep working during a tenant-to-tenant migration?",
        answer:
          "Yes. Mailboxes and files are copied in the background while people keep working in the source tenant. Users are only affected during the planned cutover window, which runs outside working hours, and we guide them through signing in to their new accounts afterwards.",
      },
    ],
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your tenant migration\nwith a migration specialist",
    highlightLast: 4,
    steps: [
      "Tell us what you are moving and how much.",
      "We assess it and recommend the method and timeline.",
      "You get a plan with scope, timeline and quote.",
    ],
    glance: {
      strong: "Microsoft partner in Dubai",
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
        value: "review",
        label: "Assessment",
        title: "Request a migration assessment",
        pickName: "Assessment",
        doneName: "assessment",
        modelField: "source",
      },
    ],
    fields: [
      {
        name: "source",
        label: "Moving from",
        type: "select",
        show: ["migrate", "review"],
        full: true,
        empty: "Select",
        options: [
          "Another Microsoft 365 tenant",
          "Several tenants",
          "Not sure",
        ],
      },
      {
        name: "users",
        label: "Number of users or mailboxes",
        type: "select",
        show: ["migrate", "review"],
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
        show: ["migrate", "review"],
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
        show: ["migrate"],
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Merger, split or rebrand, user count, deadline",
    page: "tenant-to-tenant-migration-services",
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
