import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

const URL = `${CANONICAL_SITE}/microsoft-365-migration-service`;
const offer = (name: string, description: string, path: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description, url: `${CANONICAL_SITE}${path}` }
});

export const page: MicrosoftPageData = {
  slug: "microsoft-365-migration-service",
  seo: {
    title: "Microsoft 365 Migration Services in Dubai, UAE | GS IT",
    description:
      "Microsoft 365 migration in Dubai from Google Workspace, Exchange, file servers or another tenant. Planned, tested, switched and supported by GS IT.",
    ogTitle: "Plan Your Microsoft 365 Migration with GS IT in Dubai",
    ogDescription:
      "Google Workspace, Exchange, file servers or another tenant: GS IT copies your data in the background, switches after hours and supports users on day one.",
    // Share image: the page's mobile banner
    image: "/assets/images/microsoft/microsoft-teams-migration-mobile.webp",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt:
      "IT engineer moving files and folders between two monitors during a migration",
  },
  // Schema from the SEO handoff, printed by app/(user)/microsoft-365-migration-service/page.tsx (IDs on the live domain).
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Microsoft 365 Migration Services in Dubai, UAE | GS IT",
      description:
        "Microsoft 365 migration in Dubai from Google Workspace, Exchange, file servers or another tenant. Planned, tested, switched and supported by GS IT.",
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
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/microsoft/microsoft-365-migration-service-hero.svg`,
        caption:
          "Your current system to Microsoft 365: Email, Calendars, Contacts, Files, Permissions, Teams",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Microsoft 365 Migration Services in Dubai",
      serviceType: "Microsoft 365 migration",
      url: URL,
      description:
        "GS IT moves businesses onto Microsoft 365 from Google Workspace, on-premises Exchange, file servers and other Microsoft 365 tenants. We copy your data in the background, switch over outside working hours, and stay on to support your users after the move.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType:
          "Businesses moving email, files and tenants to Microsoft 365",
      },
      image: `${SITE}/assets/images/microsoft/microsoft-365-migration-service-hero.svg`,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Choose Your Migration by Where You Are Moving From",
        itemListElement: [
          offer(
            "Google Workspace migration",
            "Gmail, calendars, contacts and Google Drive to Microsoft 365.",
            "/gsuite-microsoft365-migration",
          ),
          offer(
            "Exchange Online migration",
            "On-premises Exchange Server mailboxes to Exchange Online.",
            "/migrate-to-exchange",
          ),
          offer(
            "Public folder migration",
            "Exchange public folders to Exchange Online or Microsoft 365 Groups.",
            "/office-365-public-folder-migration",
          ),
          offer(
            "File server to SharePoint and OneDrive",
            "File shares, Box, Dropbox and Google Drive to SharePoint and OneDrive.",
            "/onedrive-sharepoint-file-migration",
          ),
          offer(
            "Tenant-to-tenant migration",
            "Mailboxes, OneDrive, Teams and domains between Microsoft 365 tenants.",
            "/tenant-to-tenant-migration-services",
          ),
          offer(
            "Servers to Azure",
            "Servers and applications moved to Microsoft Azure.",
            "/cloud-migration",
          ),
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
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
          name: "Microsoft 365 Migration Services",
          item: URL,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
    },
  ],
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    tag: "Microsoft Migration Services",
    heading:
      "Microsoft 365 migration in Dubai\nfor mail, files and whole tenants",
    highlightLast: 5,
    description:
      "GS IT moves businesses onto Microsoft 365 (formerly Office 365) from Google Workspace, on-premises Exchange, file servers and other Microsoft 365 tenants. We copy your data in the background, switch over outside working hours, and stay on to support your users after the move.",
    backgroundImage:
      "/assets/images/microsoft/microsoft-365-migration-service.jpg",
    backgroundImageAlt:
      "IT engineer moving files and folders between two monitors during a migration",
    mobbanner: "/assets/images/microsoft/microsoft-365-migration-mobile.webp",
    buttons: [
      {
        text: "See migration types",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#types",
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
        value: "6",
        desc: "Migration types covered",
      },
      {
        value: "5 steps",
        desc: "From assessment to day-one support",
      },
      {
        value: `${portfolioData.years}+ years`,
        desc: "delivering IT in the UAE",
      },
    ],
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "Why plan it with GS IT",
        heading: "A migration your team\nbarely notices",
        highlightLast: 2,
        subhead:
          "The risk in a migration is rarely the data copy. It is the Monday morning when Outlook will not open. We plan for that day from the start.",
        data: [
          {
            variant: "light",
            big: "Pre-sync",
            title: "Data copied before the switch",
            dim: "Background synchronization",
            text: [
              "Mail and files copy in the background for days or weeks, so the final switch only moves what changed since.",
            ],
          },
          {
            variant: "light",
            title: "Microsoft tools first",
            dim: "Native migration paths",
            text: [
              "We use Microsoft's own migration tools where they fit, and specialist third-party tools only where they do not, such as Teams channel content between tenants.",
            ],
          },
          {
            variant: "dark",
            title: "Support on day one",
            dim: "After the switch",
            text: [
              "Our team helps users with Outlook, OneDrive and Teams on the first working days.",
              "Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
            ],
          },
        ],
      },
    },
    {
      type: "services",
      id: "types",
      columns: 3,
      data: {
        tag: "Migration types",
        heading: "Choose your migration\nby where you are moving from",
        highlightLast: 6,
        subhead:
          "Each type has its own method, tools and risks, from cutover, staged and hybrid Exchange moves to IMAP mail migration. Pick the one that matches your current system.",
        data: [
          {
            icon: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path>',
            title: "Google Workspace migration",
            description:
              "Gmail, calendars, contacts and Google Drive to Microsoft 365.",
            link: {
              text: "Learn more",
              href: "/gsuite-microsoft365-migration",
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
            icon: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"></path>',
            title: "Public folder migration",
            description:
              "Exchange public folders to Exchange Online or Microsoft 365 Groups.",
            link: {
              text: "Learn more",
              href: "/office-365-public-folder-migration",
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
            icon: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path>',
            title: "IMAP migration",
            description:
              "Email from cPanel, Zoho, Zimbra and other hosted mail to Exchange Online.",
            link: {
              text: "Learn more",
              href: "/imap-migration",
            },
          },
          {
            icon: '<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"></path>',
            title: "SharePoint migration",
            description:
              "Sites, lists and libraries from SharePoint Server to SharePoint Online.",
            link: {
              text: "Learn more",
              href: "/sharepoint-migration",
            },
          },
          {
            icon: '<circle cx="9" cy="8" r="3.2"></circle><circle cx="17" cy="9.5" r="2.5"></circle><path d="M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7"></path>',
            title: "Microsoft Teams migration",
            description:
              "Teams, channels, chats and files between Microsoft 365 tenants.",
            link: {
              text: "Learn more",
              href: "/microsoft-teams-migration",
            },
          },
          {
            icon: '<rect x="4" y="4" width="16" height="7" rx="1.5"></rect><rect x="4" y="13" width="16" height="7" rx="1.5"></rect><path d="M8 7.5h.01M8 16.5h.01"></path>',
            title: "Servers to Azure",
            description: "Servers and applications moved to Microsoft Azure.",

            link: {
              text: "Learn more",
              href: "/cloud-migration",
            },
          },
        ],
      },
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "One process,\nwhatever the source",
        highlightLast: 3,
        subhead:
          "Every migration follows the same five steps. The tools change with the source system, the discipline does not.",
        data: [
          {
            title: "Assess",
            text: "Users, mailboxes, data volume, sharing and the systems that depend on them.",
          },
          {
            title: "Plan",
            text: "Method, tools, timeline, cutover window and a rollback plan.",
          },
          {
            title: "Prepare",
            text: "Tenant, domains, licenses, users and security set up before data moves.",
          },
          {
            title: "Migrate",
            text: "Data synced in the background, then a final switch outside working hours.",
          },
          {
            title: "Support",
            text: "Outlook, OneDrive and Teams set up for users, with help on the first days.",
          },
        ],
      },
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Before we start",
        heading: "What we need\nfrom your side",
        highlightLast: 3,
        subhead:
          "A few things speed up every migration. We help you gather them during the assessment.",
        data: [
          {
            icon: '<circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4 4-6 8-6s7 2 8 6"></path>',
            title: "Admin access",
            description:
              "Admin rights on the source system and the Microsoft 365 tenant.",
          },
          {
            icon: '<circle cx="9" cy="8" r="3.2"></circle><circle cx="17" cy="9.5" r="2.5"></circle><path d="M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7"></path>',
            title: "User list",
            description:
              "Who moves, in which order, and any shared or resource mailboxes.",
          },
          {
            icon: '<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"></path>',
            title: "Domain and DNS access",
            description:
              "Access to change MX and other records at your domain registrar.",
          },
          {
            icon: '<rect x="4" y="5" width="16" height="15" rx="2"></rect><path d="M4 10h16M9 3v4M15 3v4"></path>',
            title: "A cutover date",
            description:
              "An evening or weekend when the final switch suits your business.",
          },
        ],
      },
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Related",
        heading: "After the move,\nkeep it running well",
        highlightLast: 4,
        subhead:
          "Migration is the first step. These services cover what comes next.",
        data: [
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
          {
            icon: '<rect x="4" y="4" width="7" height="7" rx="1.5"></rect><rect x="13" y="4" width="7" height="7" rx="1.5"></rect><rect x="4" y="13" width="7" height="7" rx="1.5"></rect><rect x="13" y="13" width="7" height="7" rx="1.5"></rect>',
            title: "Microsoft 365 plans",
            description: "Choose the right plan for each user before you move.",
            link: {
              text: "Learn more",
              href: "/microsoft-365",
            },
          },
          {
            icon: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"></path>',
            title: "Microsoft security",
            description:
              "Switch on MFA, Defender and Intune on the new tenant.",
            link: {
              text: "Learn more",
              href: "/microsoft-365-security",
            },
          },
          {
            icon: '<rect x="4" y="4" width="16" height="7" rx="1.5"></rect><rect x="4" y="13" width="16" height="7" rx="1.5"></rect><path d="M8 7.5h.01M8 16.5h.01"></path>',
            title: "Cloud migration to Azure",
            description: "Move servers and applications to Azure.",
            link: {
              text: "Learn more",
              href: "/cloud-migration",
            },
          },
        ],
      },
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "Microsoft 365 migration\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Which Microsoft 365 migration do we need?",
        answer:
          "It depends on where your data is now. Gmail and Google Drive need a Google Workspace migration. On-premises Exchange needs an Exchange Online migration. Files on a server or in Box or Dropbox need a file migration. Moving between two Microsoft 365 tenants needs a tenant-to-tenant migration.",
        links: [
          {
            text: "Google Workspace migration",
            href: "/gsuite-microsoft365-migration",
          },
          { text: "Exchange Online migration", href: "/migrate-to-exchange" },
          {
            text: "need a file migration",
            href: "/onedrive-sharepoint-file-migration",
          },
          {
            text: "needs a tenant-to-tenant migration",
            href: "/tenant-to-tenant-migration-services",
          },
        ],
      },
      {
        question: "How long does a Microsoft 365 migration take?",
        answer:
          "It depends on the number of users, the data volume and the source system. A small office can move within days. Larger migrations run in waves over several weeks. We give you a timeline after the assessment.",
      },
      {
        question: "Will users lose email during the switch?",
        answer:
          "They should not. Mail keeps arriving in the old system until the MX record changes, then a final sync copies anything that arrived in between. We plan the switch for a quiet window, outside working hours.",
      },
      {
        question: "Do we need Microsoft 365 licenses before the migration?",
        answer:
          "Yes. Users need Microsoft 365 licenses on the new tenant before their data moves in. Tenant-to-tenant moves that use Microsoft's native cross-tenant migration also need the Cross-Tenant User Data Migration add-on for each user. We include the licenses in the plan.",
        links: [
          { text: "Users need Microsoft 365 licenses", href: "/microsoft-365" },
        ],
      },
      {
        question: "Do you help users after the migration?",
        answer:
          "Yes. We set up Outlook, OneDrive and Teams on user devices, answer questions in the first days and run short training sessions. Ongoing support is available on a GS IT AMC or managed service plan.",
        links: [
          {
            text: "a GS IT AMC or managed service plan",
            href: "/it-amc-dubai",
          },
        ],
      },
      {
        question: "How do you keep our data secure during the migration?",
        answer:
          "Data moves over encrypted connections, using Microsoft's own migration tools or vetted third-party tools, under admin accounts protected by multi-factor authentication. We set up security on the new tenant before any data moves in, and remove the migration accounts and permissions once the move is complete.",
      },
    ],
  },
  enquiry: {
    tag: "Get started",
    heading:
      "Plan your Microsoft 365 migration {{with a migration specialist}}",
    highlightLast: 4,
    steps: [
      "Tell us what you are moving and how much.",
      "We assess it and recommend the method and timeline.",
      "You get a plan with scope, timeline and quote.",
    ],
    glance: {
      strong: "Microsoft partner in Dubai",
      text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. See every migration type in the Choose Your Migration section above.`,
      links: [
        {
          text: "Choose Your Migration section",
          href: "#types",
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
        show: ["migrate", "quote", "review"],
        full: true,
        empty: "Select",
        options: [
          "Google Workspace",
          "Exchange Server on-premises",
          "Exchange public folders",
          "File server or NAS",
          "Box, Dropbox or Egnyte",
          "SharePoint Server",
          "Another Microsoft 365 tenant",
          "IMAP or other email",
          "Not sure",
        ],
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
    messagePlaceholder: "Mailbox count, data size, current system, deadline",
    page: "microsoft-365-migration-service",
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
