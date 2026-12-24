import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/office-365-public-folder-migration`;
const TITLE = "Office 365 Public Folder Migration in Dubai | GS IT";
const DESCRIPTION =
  "Office 365 public folder migration in Dubai. GS IT moves Exchange public folders to Exchange Online or Microsoft 365 Groups and keeps permissions.";
const OG_DESCRIPTION =
  "Keep public folders in Exchange Online or move teams to Microsoft 365 Groups. GS IT cleans up first, keeps permissions and plans the final switch outside working hours.";

export const page: MicrosoftPageData = {
  slug: "office-365-public-folder-migration",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    ogTitle: "Move Your Public Folders to Microsoft 365 with GS IT",
    ogDescription: OG_DESCRIPTION,
    // Share image: app/(user)/office-365-public-folder-migration/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/microsoft-365-apps-mobile.webp",
    imageAlt:
      "Microsoft 365 app icons for Outlook, Teams, OneDrive, Word, Excel and PowerPoint around the Microsoft 365 logo",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/office-365-public-folder-migration/page.tsx.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // The Service image and primaryImageOfPage are set from the banner in page.tsx.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Public Folder Migration to Microsoft 365 in Dubai",
      serviceType: "Public folder migration to Microsoft 365",
      category: "Microsoft 365 migration",
      url: URL,
      description:
        "Exchange public folder migration in Dubai to Exchange Online public folders or Microsoft 365 Groups. GS IT cleans up the folder tree first, keeps permissions and plans the final switch outside working hours.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType: "UAE businesses moving public folders from on-premises Exchange to Microsoft 365",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Public Folder Migration Options",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Exchange Online public folders",
              description:
                "The folder tree, content and permissions move as they are, from Exchange 2013, 2016, 2019 or legacy Exchange 2010.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Microsoft 365 Groups",
              description: "Team folders become groups with a shared inbox, calendar and file library.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Archive and retire",
              description: "Folders nobody uses are exported and kept for reference, not migrated.",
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
      name: TITLE,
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
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      inLanguage: "en-US",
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
          name: "Public folders",
          item: "https://www.gs-it.ae/office-365-public-folder-migration",
        },
      ],
    },
  ],
  // heroOverlayHideFrom:1500,
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    tag: "Public Folder Migration",
    heading: "Public folder migration \nto Exchange Online",
    highlightLast: 5,
    description:
      "Public folders often hold years of shared mail, calendars and contacts, and they are usually the last thing keeping an old Exchange server running. GS IT moves them to Exchange Online public folders or to Microsoft 365 Groups, keeps their permissions, and plans the final switch outside working hours.",
    backgroundImage:
      "/assets/images/microsoft/office-365-public-folder-migration.jpg",
    backgroundImageAlt:
      "Microsoft 365 app icons for Outlook, Teams, OneDrive, Word, Excel and PowerPoint around the Microsoft 365 logo",
    mobbanner: "/assets/images/microsoft/microsoft-365-apps-mobile.webp",
    buttons: [
      {
        text: "See the options",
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
      {
        value: "2 targets",
        desc: "public folders or Microsoft 365 Groups",
      },
      {
        value: "Permissions",
        desc: "kept through the move",
      },
      {
        value: "Planned",
        desc: "final switch outside working hours",
      },
    ],
  },
  sections: [
    {
      type: "products",
      id: "options",
      data: {
        tag: "Your options",
        heading: "Keep public folders,\nor move to Groups",
        highlightLast: 4,
        subhead:
          "Moving public folders to Office 365 (now Microsoft 365)? Exchange Online still supports public folders. For some teams, Microsoft 365 Groups are a better home. We help you choose folder by folder.",
        data: [
          {
            id: "to-public-folders",
            icon: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"></path>',
            kicker: "Like for like",
            title: "Exchange Online public folders",
            lead: "The folder tree, content and permissions move as they are.",
            points: [
              "Batch migration with Microsoft's migration scripts",
              "Modern public folders from Exchange 2013, 2016 and 2019",
              "Legacy public folders from Exchange 2010",
              "Large folders split across public folder mailboxes automatically",
            ],
            licence: {
              label: "Best for",
              text: "Users who rely on the existing folder structure.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Exchange+Online+public+folders&src=Product%3A+Exchange+Online+public+folders",
            },
          },
          {
            id: "to-groups",
            icon: '<circle cx="9" cy="8" r="3.2"></circle><circle cx="17" cy="9.5" r="2.5"></circle><path d="M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7"></path>',
            kicker: "Modernize",
            title: "Microsoft 365 Groups",
            lead: "Team folders become groups with a shared inbox, calendar and file library.",
            points: [
              "Shared mail and calendar for each team",
              "Works in Outlook, Teams and on mobile",
              "Members managed by group owners",
              "Fits folders used by one team",
            ],
            licence: {
              label: "Best for",
              text: "Teams that share a mailbox and calendar.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Microsoft+365+Groups&src=Product%3A+Microsoft+365+Groups",
            },
          },
          {
            id: "archive",
            icon: '<path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.7"></path><path d="M4 4v4.7h4.7"></path><path d="M12 8v4l3 2"></path>',
            kicker: "Retire",
            title: "Archive and retire",
            lead: "Folders nobody uses are exported and kept for reference, not migrated.",
            points: [
              "Usage report to find inactive folders",
              "Export to an archive for records",
              "Smaller, faster migration",
            ],
            licence: {
              label: "Best for",
              text: "Folders nobody uses, agreed with you during the assessment.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Archive+and+retire&src=Product%3A+Archive+and+retire",
            },
          },
        ],
      },
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "Cleaned up first,\nthen moved",
        highlightLast: 2,
        subhead:
          "Public folder trees often carry folders nobody has opened in years. Cleaning up first makes the move smaller and faster.",
        data: [
          {
            title: "Inventory",
            text: "Folder sizes, item counts, permissions and mail-enabled folders.",
          },
          {
            title: "Clean up",
            text: "Inactive folders archived and the target for each folder agreed.",
          },
          {
            title: "Map",
            text: "Folders mapped to public folder mailboxes or Microsoft 365 Groups.",
          },
          {
            title: "Sync",
            text: "Content copied in the background while users keep working.",
          },
          {
            title: "Finalize",
            text: "A short lock for the final sync, then users switched and checked.",
          },
        ],
      },
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Good to know",
        heading: "What to expect\non the day",
        highlightLast: 3,
        subhead:
          "Public folder migrations end with a window when the old folders are locked for the final sync. Microsoft advises planning for at least 48 hours, so we schedule it for a weekend or another quiet period.",
        data: [
          {
            icon: '<rect x="4" y="5" width="16" height="15" rx="2"></rect><path d="M4 10h16M9 3v4M15 3v4"></path>',
            title: "A planned lock",
            description:
              "Users cannot open public folders during the final sync, which we schedule outside working hours.",
          },
          {
            icon: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"></path><path d="M9 12l2 2 4-4"></path>',
            title: "Permissions kept",
            description:
              "Folder permissions move with the content and are checked afterwards.",
          },
          {
            icon: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path>',
            title: "Mail-enabled folders",
            description:
              "Mail sent to mail-enabled folders is held during the final sync, then delivered once the folders are live in Exchange Online.",
          },
          {
            icon: '<rect x="4" y="4" width="16" height="7" rx="1.5"></rect><rect x="4" y="13" width="16" height="7" rx="1.5"></rect><path d="M8 7.5h.01M8 16.5h.01"></path>',
            title: "Server retirement",
            description:
              "Once folders move, the old Exchange server can be retired.",
          },
        ],
      },
    },
    {
      type: "services",
      columns: 3,
      data: {
        tag: "Related",
        heading: "Public folders are usually part of\na wider Exchange move",
        highlightLast: 3,
        subhead:
          "Public folder projects are usually part of a wider Exchange move.",
        data: [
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
            icon: '<path d="M7 3h7l5 5v13H7z"></path><path d="M14 3v5h5M10 13h6M10 17h6"></path>',
            title: "SharePoint consulting",
            description:
              "Intranets, document management and governance after the move.",
            link: {
              text: "Learn more",
              href: "/microsoft-sharepoint-consultancy",
            },
          },
        ],
      },
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "Public folder migration to Microsoft 365\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Does Exchange Online still support public folders?",
        answer:
          "Yes. Exchange Online supports public folders, including mail-enabled folders. Your folder tree, content and permissions can move as they are.",
      },
      {
        question:
          "Should we move public folders to Microsoft 365 Groups instead?",
        answer:
          "For folders used by one team as a shared inbox or calendar, Groups are often better: they work in Outlook, Teams and on mobile. For large shared archives used across the company, public folders are simpler to keep.",
      },
      {
        question: "Is there downtime during a public folder migration?",
        answer:
          "There is a window at the end, when public folders are locked for the final sync and users cannot open them. Microsoft advises planning for at least 48 hours, so we schedule it for a weekend or another quiet period. Mailboxes are not affected.",
      },
      {
        question: "Can you migrate public folders from Exchange 2010?",
        answer:
          "Yes. Exchange 2010 uses legacy public folders, which follow a different Microsoft procedure from Exchange 2013 and later. We assess the source version first and use the right method.",
      },
      {
        question: "Are public folder permissions kept?",
        answer:
          "Yes. Permissions move with the folders. We compare them before and after the migration and fix any user who cannot be matched.",
      },
      {
        question: "How long does a public folder migration take?",
        answer:
          "It depends on the amount of data, the number of folders and the migration method. The background sync runs while users keep working, and large folder trees can take days. The final sync, when public folders are locked, needs at least 48 hours according to Microsoft, so we schedule it for a weekend or another quiet period. You get a timeline after the assessment.",
      },
      {
        question: "Which tools do you use for public folder migration?",
        answer:
          "We use Microsoft's own public folder migration scripts and batch migration in Exchange Online. They map folders to public folder mailboxes, copy the content in the background and finalize the move. Folders going to Microsoft 365 Groups use Microsoft's migration method for Groups.",
      },
    ],
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your public folder migration\nwith a migration specialist",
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
          "Exchange 2019",
          "Exchange 2016",
          "Exchange 2013",
          "Exchange 2010",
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
    messagePlaceholder: "Exchange version, folder count and size, deadline",
    page: "office-365-public-folder-migration",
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
