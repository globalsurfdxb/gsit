import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/migrate-to-exchange`;

export const page: MicrosoftPageData = {
  slug: "migrate-to-exchange",
  seo: {
    title: "Exchange to Exchange Online Migration in Dubai | GS IT",
    description:
      "Exchange Server to Exchange Online migration in Dubai, using cutover or hybrid methods. Mailboxes, calendars, contacts and archives moved by GS IT.",
    ogTitle: "Exchange Server to Exchange Online Migration | GS IT Dubai",
    ogDescription:
      "Cutover or hybrid migration from on-premises Exchange, with the final switch outside working hours and the old server retired safely by GS IT.",
    // Share image: app/(user)/migrate-to-exchange/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/exchange-mobile-high-quality.webp",
    imageWidth: 4000,
    imageHeight: 3228,
    imageType: "image/webp",
    imageAlt: "Laptop on a desk showing the Microsoft Exchange logo on screen",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/migrate-to-exchange/page.tsx.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // primaryImageOfPage and the Service image are set from the banner in page.tsx.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Exchange to Exchange Online Migration in Dubai | GS IT",
      description:
        "Exchange Server to Exchange Online migration in Dubai, using cutover or hybrid methods. Mailboxes, calendars, contacts and archives moved by GS IT.",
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
      name: "On-premises Exchange to Exchange Online Migration in Dubai",
      serviceType: "Exchange Online migration",
      url: URL,
      description:
        "GS IT moves on-premises Exchange Server mailboxes, calendars, contacts and archives to Exchange Online in Microsoft 365 using cutover or hybrid migration, switches mail outside working hours and retires the old server safely.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType:
          "Businesses moving from on-premises Exchange Server to Exchange Online",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Exchange migration methods",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Cutover migration",
              description:
                "All mailboxes move in one batch, then mail switches over.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Hybrid migration",
              description:
                "Exchange Server and Exchange Online run together while mailboxes move in batches.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Staged migration",
              description:
                "Batches of mailboxes move over time from Exchange 2003 and 2007.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "IMAP and PST migration",
              description:
                "Email from hosted mail systems and archived PST files moved to Exchange Online.",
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
          name: "Exchange Online",
          item: "https://www.gs-it.ae/migrate-to-exchange",
        },
      ],
    },
  ],
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  heroOverlay: true, // white fade on the left, behind the copy
  heroOverlayHideFrom: 1550, // no white fade from 1550px up; the photo's plain wall sits behind the copy
  // Soft fade, in % of the banner width: white up to `solid`, clear from `end`; `from` = screen width in px
  heroOverlayFade: [
    { solid: 35, end: 90 },
    { from: 1024, solid: 30, end: 80 },
  ],
  hero: {
    tag: "Exchange to Exchange Online migration",
    heading: "On-premises Exchange to Exchange Online migration",
    highlightLast: 4,
    description:
      "Exchange Server 2016 and 2019 reached end of support on 14 October 2025, so on-premises mail servers no longer receive security updates. GS IT moves your mailboxes to Exchange Online in Microsoft 365 (formerly Office 365) with the method that fits your size and setup, and retires the old server safely.",
    backgroundImage: "/assets/images/microsoft/microsoft-migration-banner1.jpg",
    backgroundImageAlt:
      "Laptop on a desk showing the Microsoft Exchange logo on screen",
    mobbanner: "/assets/images/microsoft/exchange-mobile-high-quality.webp",
    buttons: [
      {
        text: "Compare methods",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#methods",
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
        value: "4",
        desc: "Migration methods covered",
      },
      {
        value: "100 GB",
        desc: "mailboxes on Business plans",
      },
      {
        value: "Out of hours",
        desc: "final switch",
      },
    ],
  },
  sections: [
    {
      type: "products",
      id: "methods",
      data: {
        tag: "Migration methods",
        heading: "The right method\nfor your size and setup",
        highlightLast: 5,
        subhead:
          "Microsoft supports several ways to move from Exchange Server. The choice depends on your Exchange version, mailbox count and how long both systems need to run side by side.",
        data: [
          {
            id: "cutover",
            icon: '<path d="M4 7h13l-3-3M20 17H7l3 3"></path>',
            kicker: "Small organizations",
            title: "Cutover migration",
            lead: "All mailboxes move in one batch, then mail switches over.",
            points: [
              "Supports up to 2,000 mailboxes",
              "Microsoft recommends it for 150 mailboxes or fewer",
              "Works from Exchange 2003 and later",
              "Outlook profiles are set up again after the switch",
            ],
            licence: {
              label: "Best for",
              text: "A short, single switch.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Cutover+migration&src=Product%3A+Cutover+migration",
            },
          },
          {
            id: "hybrid",
            icon: '<path d="M7 18a4 4 0 0 1-.6-8A5.5 5.5 0 0 1 17 8.5 3.8 3.8 0 0 1 17.5 16"></path><rect x="9" y="14" width="8" height="6" rx="1"></rect>',
            kicker: "Common choice",
            title: "Hybrid migration",
            lead: "Exchange Server and Exchange Online run together while mailboxes move in batches.",
            points: [
              "Requires Exchange 2010 or later",
              "Express, minimal and full hybrid options",
              "Full hybrid keeps shared free/busy and supports public folder migration",
              "Outlook reconnects with no profile rebuild",
            ],
            licence: {
              label: "Best for",
              text: "More than 150 mailboxes or a gradual move.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Hybrid+migration&src=Product%3A+Hybrid+migration",
            },
          },
          {
            id: "staged",
            icon: '<path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.7"></path><path d="M4 4v4.7h4.7"></path><path d="M12 8v4l3 2"></path>',
            kicker: "Legacy",
            title: "Staged migration",
            lead: "Batches of mailboxes move over time from very old Exchange versions.",
            points: [
              "Only for Exchange 2003 and 2007",
              "For more than 2,000 mailboxes",
              "Needs directory synchronization",
            ],
            licence: {
              label: "Note",
              text: "Rarely used today. Legacy servers usually move by cutover.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Staged+migration&src=Product%3A+Staged+migration",
            },
          },
          {
            id: "imap",
            icon: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path>',
            kicker: "Other systems",
            title: "IMAP and PST",
            lead: "For mail systems that are not Exchange or Google.",
            points: [
              "IMAP migration for email from hosted mail servers",
              "PST import for archived mail",
              "Calendars and contacts exported and imported separately",
            ],
            licence: {
              label: "Used for",
              text: "cPanel, Zimbra and other hosted mail.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=IMAP+or+hosted+mail&src=Product%3A+IMAP+and+PST",
            },
          },
        ],
      },
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "From old server\nto safe retirement",
        highlightLast: 3,
        subhead:
          "The migration ends when the old server can be switched off safely, not when the last mailbox moves.",
        data: [
          {
            title: "Assess",
            text: "Exchange version, mailbox sizes, shared mailboxes, connectors and public folders.",
          },
          {
            title: "Prepare",
            text: "Tenant, domains, licenses and directory synchronization set up.",
          },
          {
            title: "Migrate",
            text: "Mailboxes moved by cutover or hybrid batches, with background sync.",
          },
          {
            title: "Switch",
            text: "MX and Autodiscover updated outside working hours, Outlook reconnected.",
          },
          {
            title: "Retire",
            text: "Mail flow checked, then the old server decommissioned or kept for management only.",
          },
        ],
      },
    },
    {
      type: "bento",
      data: {
        tag: "Why move now",
        heading: "An unsupported mail server\nis an open door",
        highlightLast: 4,
        subhead:
          "Exchange servers are a frequent target because they face the internet. Without security updates, every new vulnerability stays open.",
        data: [
          {
            variant: "light",
            big: "No patches",
            title: "End of support has passed",
            dim: "for Exchange 2016 and 2019",
            dimSpaced: true, // the h3 reads as one sentence: "End of support has passed for Exchange 2016 and 2019"
            text: [
              "Microsoft stopped security updates for Exchange 2016 and 2019 on 14 October 2025.",
            ],
          },
          {
            variant: "light",
            title: "No hardware to replace",
            dim: "with Exchange Online",
            dimSpaced: true,
            text: [
              "Mail runs in Microsoft's data centers, with 100 GB mailboxes on Business plans and archiving on Business Premium and above.",
            ],
          },
          {
            variant: "dark",
            title: "Security included",
            dim: "with Defender for Office 365",
            dimSpaced: true,
            text: [
              "Business Premium and Microsoft 365 E3 include Defender for Office 365 Plan 1 against phishing and unsafe links.",
              "One less server for your team to patch.",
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
        heading: "Moving more\nthan mailboxes?",
        highlightLast: 2,
        subhead:
          "Exchange migrations often include public folders and file servers. These pages cover them.",
        data: [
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
            icon: '<rect x="4" y="4" width="7" height="7" rx="1.5"></rect><rect x="13" y="4" width="7" height="7" rx="1.5"></rect><rect x="4" y="13" width="7" height="7" rx="1.5"></rect><rect x="13" y="13" width="7" height="7" rx="1.5"></rect>',
            title: "Microsoft 365 plans",
            description: "Choose the right plan for each mailbox.",
            link: {
              text: "Learn more",
              href: "/microsoft-365",
            },
          },
        ],
      },
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "Exchange Online migration\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Which Exchange migration method do we need?",
        answer:
          "Under 150 mailboxes, a cutover migration is usually fastest. Above that, or when both systems need to run side by side for a while, a hybrid migration is the safer choice. Staged migration applies only to Exchange 2003 and 2007.",
      },
      {
        question: "Is Exchange 2019 still supported?",
        answer:
          "No. Microsoft ended support for Exchange Server 2016 and 2019 on 14 October 2025. They still run, but receive no security updates. Microsoft's on-premises successor is Exchange Server Subscription Edition.",
      },
      {
        question: "Will users need to set up Outlook again?",
        answer:
          "With a hybrid migration, Outlook reconnects to Exchange Online on its own. With a cutover migration, Outlook profiles usually need to be set up again. We handle this for users or give them a short guide.",
      },
      {
        question: "How long does an Exchange Online migration take?",
        answer:
          "It depends on mailbox count, mailbox sizes and your internet bandwidth. Small cutover migrations finish within days. Hybrid migrations move in batches over weeks. We give a timeline after the assessment.",
      },
      {
        question: "Can we keep our Exchange server after the migration?",
        answer:
          "In a hybrid setup, a management server is often kept for managing users synced from Active Directory. Otherwise, once mail flow is confirmed in Exchange Online, the server can be decommissioned.",
      },
      {
        question: "Do we need Microsoft 365 licenses for the migration?",
        answer:
          "Yes. Each mailbox needs a Microsoft 365 or Exchange Online license to work in Exchange Online. We help you choose the right plan for each user and assign the licenses before the switch.",
      },
      {
        question: "Will email stop during the migration?",
        answer:
          "Not for long. In a hybrid migration both systems run together, so mail keeps flowing while mailboxes move in batches. In a cutover migration the final switch happens outside working hours, and mail may be delayed briefly while MX records update.",
      },
    ],
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Exchange Online migration with a migration specialist",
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
          "Exchange 2013 or 2010",
          "Exchange 2007 or older",
          "IMAP or hosted mail",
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
        calendar: true, // the site's month picker; months before the current one can't be picked
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder:
      "Exchange version, mailbox count, public folders, deadline",
    page: "migrate-to-exchange",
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
