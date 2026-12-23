import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/imap-migration`;

export const page: MicrosoftPageData = {
  slug: "imap-migration",
  seo: {
    title: "IMAP Email Migration to Microsoft 365 in Dubai | GS IT",
    description:
      "IMAP email migration in Dubai from cPanel, Zoho, Zimbra or hosted mail to Exchange Online. GS IT moves mail, calendars and contacts, then switches.",
    ogTitle: "IMAP Email Migration to Exchange Online in Dubai",
    ogDescription:
      "Moving from cPanel, Zoho, Zimbra or other hosted mail? GS IT copies your mailboxes in the background, moves calendars and contacts, and switches your domain outside working hours.",
    // Share image: app/(user)/imap-migration/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/microsoft-migration-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt:
      "IT engineer moving files and folders between two monitors during a migration",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/imap-migration/page.tsx.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // primaryImageOfPage and the Service image are set from the banner in page.tsx.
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
      "@id": `${URL}#webpage`,
      url: URL,
      name: "IMAP Email Migration to Microsoft 365 in Dubai | GS IT",
      description:
        "IMAP email migration in Dubai from cPanel, Zoho, Zimbra or hosted mail to Exchange Online. GS IT moves mail, calendars and contacts, then switches.",
      inLanguage: "en-US",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "IMAP Email Migration to Microsoft 365 in Dubai",
      serviceType: "IMAP email migration to Microsoft 365",
      url: URL,
      description:
        "GS IT moves email from cPanel, Zoho, Zimbra and other IMAP mail servers to Exchange Online in Microsoft 365, moves the calendars and contacts that IMAP cannot carry, and switches your domain's mail outside working hours.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Businesses moving hosted or IMAP email to Microsoft 365",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      isPartOf: { "@id": `${URL}#webpage` },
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
          name: "IMAP",
          item: "https://www.gs-it.ae/imap-migration",
        },
      ],
    },
  ],
  heroPhoto: true, // full-width photo banner
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    crumbs: [
      { label: "Microsoft", href: "/microsoft-partner-dubai" },
      { label: "Microsoft 365", href: "/microsoft-365" },
      { label: "Migration", href: "/microsoft-365-migration-service" },
      { label: "IMAP" },
    ],
    tag: "from hosted mail to Exchange Online",
    heading: "IMAP email migration to Microsoft 365 ",
    highlightLast: 6,
    description:
      "Many UAE companies still run email on a hosting provider's mail server, cPanel or Zoho. GS IT moves that email to Exchange Online in Microsoft 365 (formerly Office 365), moves the calendars and contacts that IMAP cannot carry, and switches your domain's mail outside working hours.",
    backgroundImage: "/assets/images/microsoft/microsoft-migration-banner.webp",
    backgroundImageAlt:
      "IT engineer moving files and folders between two monitors during a migration",
    mobbanner: "/assets/images/microsoft/Frame 2085665445.jpg",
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
      { value: "Any IMAP", desc: "cPanel, Zoho, Zimbra and more" },
      { value: "500,000", desc: "items per mailbox, Microsoft's limit" },
      { value: "Overnight", desc: "mail switch outside working hours" },
    ],
  },
  sections: [
    {
      type: "products",
      id: "options",
      data: {
        tag: "What moves",
        heading: "What IMAP moves,\nand what we move separately",
        highlightLast: 4,
        subhead:
          "IMAP carries email only. A complete move also needs calendars, contacts and your domain's mail flow, so we plan all three together.",
        data: [
          {
            id: "email",
            icon: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path>',
            kicker: "Moved by IMAP",
            title: "Email and folders",
            lead: "Every mail folder moves into the user's new Exchange Online mailbox.",
            points: [
              "Inbox and all other mail folders",
              "Newest mail first, then older mail",
              "Up to 500,000 items per mailbox",
              "Messages up to 35 MB",
            ],
            licence: {
              label: "Method",
              text: "Microsoft's native IMAP migration.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Email+and+folders&src=Product%3A+Email+and+folders",
            },
          },
          {
            id: "calendars-contacts",
            icon: '<rect x="4" y="5" width="16" height="15" rx="2"></rect><path d="M4 10h16M9 3v4M15 3v4"></path>',
            kicker: "Moved separately",
            title: "Calendars and contacts",
            lead: "IMAP cannot carry calendars, contacts or tasks, so they move in a separate step.",
            points: [
              "Exported from the old mail system",
              "Imported into Outlook for each user",
              "Checked with users after the switch",
            ],
            licence: {
              label: "Approach",
              text: "Method agreed during the assessment.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Calendars+and+contacts&src=Product%3A+Calendars+and+contacts",
            },
          },
          {
            id: "mail-flow",
            icon: '<circle cx="12" cy="5" r="2.5"></circle><circle cx="5" cy="19" r="2.5"></circle><circle cx="19" cy="19" r="2.5"></circle><path d="M12 7.5v4M12 11.5L5 16.5M12 11.5l7 5"></path>',
            kicker: "Switched at the end",
            title: "Domain and mail flow",
            lead: "Your domain's mail is pointed at Microsoft 365 once the data is in place.",
            points: [
              "MX records moved outside working hours",
              "SPF, DKIM and DMARC set up for Microsoft 365",
              "Outlook and phones connected to the new mailboxes",
            ],
            licence: { label: "Timing", text: "Done in a planned window." },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Domain+and+mail+flow&src=Product%3A+Domain+and+mail+flow",
            },
          },
        ],
      },
    },
    {
      type: "options",
      data: {
        tag: "Is IMAP right for you",
        heading: "Pick the method\nby your current mail system",
        highlightLast: 5,
        subhead:
          "IMAP is the right tool for hosted mail. For Google and Exchange there are better paths that also move calendars and contacts.",
        data: [],
        table: {
          columns: ["Moving from", "Best method"],
          rows: [
            { cells: ["cPanel or Plesk hosting mail", "IMAP migration"] },
            {
              cells: [
                "Zoho Mail or Zimbra",
                "IMAP migration, with calendars and contacts moved separately",
              ],
            },
            { cells: ["Other IMAP mail servers", "IMAP migration"] },
            {
              cells: [
                "Google Workspace or Gmail",
                "Google Workspace migration, which also moves calendars and contacts",
              ],
            },
            {
              cells: [
                "Exchange Server on-premises",
                "Exchange Online migration",
              ],
            },
            { cells: ["Old PST archive files", "PST import"] },
          ],
          note: "We confirm the method after checking your mail system during the assessment.",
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
        heading: "Mail copied first,\nthen a quiet switch",
        highlightLast: 4,
        subhead:
          "The mail copies across while your team keeps working. The switch itself happens outside working hours.",
        data: [
          {
            title: "Inventory",
            text: "Mailboxes, sizes, folders and your hosting details.",
          },
          {
            title: "Prepare",
            text: "Microsoft 365 users, licenses and mailboxes created first.",
          },
          {
            title: "Sync",
            text: "Mail copied in the background, with repeat syncs for new mail.",
          },
          {
            title: "Switch",
            text: "MX records moved outside working hours, then a final sync.",
          },
          {
            title: "Finish",
            text: "Calendars and contacts imported, Outlook and phones set up.",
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
          "A few practical points decide how smooth an IMAP move feels. We sort them out before the switch.",
        data: [
          {
            icon: '<circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4 4-6 8-6s7 2 8 6"></path>',
            title: "Mailbox access",
            description:
              "IMAP signs in to each old mailbox, so we need its password or an admin login.",
          },
          {
            icon: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path>',
            title: "Large items",
            description:
              "Messages over 35 MB are reported and moved another way.",
          },
          {
            icon: '<rect x="3" y="4" width="14" height="10" rx="1.5"></rect><path d="M7 18h6"></path><rect x="17" y="9" width="5" height="11" rx="1.2"></rect>',
            title: "Outlook and phones",
            description:
              "Each user's Outlook and mobile mail are connected to the new mailbox.",
          },
          {
            icon: '<rect x="4" y="4" width="16" height="7" rx="1.5"></rect><rect x="4" y="13" width="16" height="7" rx="1.5"></rect><path d="M8 7.5h.01M8 16.5h.01"></path>',
            title: "Old hosting",
            description:
              "Keep the old mail service until the final sync is checked, then cancel it.",
          },
        ],
      },
    },
    {
      type: "services",
      columns: 3,
      data: {
        tag: "Related",
        heading: "Other ways\nto move email",
        highlightLast: 3,
        subhead:
          "If your mail is on Google or Exchange, these pages cover the better path.",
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
            link: { text: "Learn more", href: "/migrate-to-exchange" },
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
        ],
      },
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "IMAP email migration to Microsoft 365\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "What does IMAP migration move?",
        answer:
          "IMAP migration moves email in the inbox and other mail folders. It does not move calendars, contacts or tasks, so we export and import those separately as part of the same project.",
      },
      {
        question: "Which mail systems can you migrate with IMAP?",
        answer:
          "Any mail system that supports IMAP, including cPanel and Plesk hosting mail, Zoho Mail, Zimbra and mail from internet service providers. Gmail supports IMAP too, but Google Workspace has a better path that also moves calendars and contacts.",
        links: [
          { text: "Google Workspace", href: "/gsuite-microsoft365-migration" },
        ],
      },
      {
        question: "Are there limits on IMAP migration?",
        answer:
          "Microsoft's IMAP migration moves up to 500,000 items per mailbox, newest first, and messages up to 35 MB. Larger items are reported, and we move them another way.",
      },
      {
        question: "Will we lose email during the switch?",
        answer:
          "No. Mail is copied in the background first. We move the MX records outside working hours and run a final sync, which picks up anything that arrived during the switch.",
      },
      {
        question: "Do you need every user's password?",
        answer:
          "IMAP migration signs in to each old mailbox, so it needs either each mailbox's password or an admin login, depending on the mail server. We collect them securely and recommend resetting them after the move.",
      },
      {
        question: "Is our email secure during the migration?",
        answer:
          "Yes. Mail is copied over encrypted connections wherever the old mail server supports them, and we collect mailbox passwords securely and recommend resetting them after the move. The old mail service stays in place until the final sync is checked, so nothing is removed before you have confirmed it.",
      },
    ],
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your IMAP email migration\nwith a migration specialist",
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
        show: ["migrate", "quote"],
        full: true,
        empty: "Select",
        options: [
          "cPanel or Plesk hosting mail",
          "Zoho Mail",
          "Zimbra",
          "Other IMAP mail",
          "Not sure",
        ],
      },
      {
        name: "users",
        label: "Number of users or mailboxes",
        type: "select",
        show: ["migrate", "quote"],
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
        show: ["migrate", "quote"],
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
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder:
      "Current mail provider, number of mailboxes, total size, deadline",
    page: "imap-migration",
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
