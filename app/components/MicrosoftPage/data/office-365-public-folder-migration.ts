import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";

export const page: MicrosoftPageData = {
  slug: "office-365-public-folder-migration",
  seo: {
    title: "Public Folder Migration to Microsoft 365 in Dubai | GS IT",
    description: "Exchange public folder migration in Dubai to Exchange Online public folders or Microsoft 365 Groups, with permissions kept. Planned by GS IT.",
    ogTitle: "Public Folder Migration to Microsoft 365 in Dubai | GS IT",
    ogDescription: "Exchange public folder migration in Dubai to Exchange Online public folders or Microsoft 365 Groups, with permissions kept. Planned by GS IT.",
    image: "/assets/images/microsoft/microsoft-365-copilot-app.webp"
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Public folder migration to Microsoft 365",
      serviceType: "Public folder migration to Microsoft 365",
      description: "Exchange public folder migration in Dubai to Exchange Online public folders or Microsoft 365 Groups, with permissions kept. Planned by GS IT.",
      url: "https://www.gs-it.ae/office-365-public-folder-migration",
      areaServed: {
        "@type": "Country",
        name: "United Arab Emirates"
      },
      provider: {
        "@type": "Organization",
        name: "GS IT",
        url: "https://www.gs-it.ae/"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Exchange Online still support public folders?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Exchange Online supports public folders, including mail-enabled folders. Your folder tree, content and permissions can move as they are."
          }
        },
        {
          "@type": "Question",
          name: "Should we move public folders to Microsoft 365 Groups instead?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For folders used by one team as a shared inbox or calendar, Groups are often better: they work in Outlook, Teams and on mobile. For large shared archives used across the company, public folders are simpler to keep."
          }
        },
        {
          "@type": "Question",
          name: "Is there downtime during a public folder migration?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "There is a short window at the end, when public folders are locked for the final sync. We plan it outside working hours. Mailboxes are not affected."
          }
        },
        {
          "@type": "Question",
          name: "Can you migrate public folders from Exchange 2010?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Exchange 2010 uses legacy public folders, which follow a different Microsoft procedure from Exchange 2013 and later. We assess the source version first and use the right method."
          }
        },
        {
          "@type": "Question",
          name: "Are public folder permissions kept?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Permissions move with the folders. We compare them before and after the migration and fix any user who cannot be matched."
          }
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Microsoft",
          item: "https://www.gs-it.ae/microsoft-partner-dubai"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Microsoft 365",
          item: "https://www.gs-it.ae/microsoft-365"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Migration",
          item: "https://www.gs-it.ae/microsoft-365-migration-service"
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Public folders",
          item: "https://www.gs-it.ae/office-365-public-folder-migration"
        }
      ]
    }
  ],
  hero: {
    crumbs: [
      {
        label: "Microsoft",
        href: "/microsoft-partner-dubai"
      },
      {
        label: "Microsoft 365",
        href: "/microsoft-365"
      },
      {
        label: "Migration",
        href: "/microsoft-365-migration-service"
      },
      {
        label: "Public folders"
      }
    ],
    tag: "Microsoft partner in Dubai",
    heading: "Public folder migration to Microsoft 365\nfrom Exchange to Exchange Online",
    highlightLast: 5,
    description: "Public folders often hold years of shared mail, calendars and contacts, and they are usually the last thing keeping an old Exchange server running. GS IT moves them to Exchange Online public folders or to Microsoft 365 Groups, keeps their permissions, and keeps the final switch short.",
    backgroundImage: "/assets/images/microsoft/office-365-public-folder-migration-hero.svg",
    backgroundImageAlt: "Exchange public folders to Exchange Online: Shared mail, Calendars, Contacts, Folder tree, Permissions, Mail-enabled",
    mobbanner: "/assets/images/microsoft/office-365-public-folder-migration-hero.svg",
    buttons: [
      {
        text: "See the options",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#options"
      },
      {
        text: "Plan a migration",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=migrate&src=Hero%3A+Plan+a+migration"
      }
    ],
    points: [
      {
        value: "2 targets",
        desc: "public folders or Microsoft 365 Groups"
      },
      {
        value: "Permissions",
        desc: "kept through the move"
      },
      {
        value: "Short",
        desc: "final switch window"
      }
    ]
  },
  sections: [
    {
      type: "products",
      id: "options",
      data: {
        tag: "Your options",
        heading: "Keep public folders,\nor move to Groups",
        highlightLast: 4,
        subhead: "Exchange Online still supports public folders. For some teams, Microsoft 365 Groups are a better home. We help you choose folder by folder.",
        data: [
          {
            id: "to-public-folders",
            icon: "<path d=\"M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z\"></path>",
            kicker: "Like for like",
            title: "Exchange Online public folders",
            lead: "The folder tree, content and permissions move as they are.",
            points: [
              "Batch migration with Microsoft's migration scripts",
              "Modern public folders from Exchange 2013, 2016 and 2019",
              "Legacy public folders from Exchange 2010",
              "Large folders split across public folder mailboxes automatically"
            ],
            licence: {
              label: "Licensing",
              text: "Best when users rely on the existing folder structure."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Exchange+Online+public+folders&src=Product%3A+Exchange+Online+public+folders"
            }
          },
          {
            id: "to-groups",
            icon: "<circle cx=\"9\" cy=\"8\" r=\"3.2\"></circle><circle cx=\"17\" cy=\"9.5\" r=\"2.5\"></circle><path d=\"M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7\"></path>",
            kicker: "Modernise",
            title: "Microsoft 365 Groups",
            lead: "Team folders become groups with a shared inbox, calendar and file library.",
            points: [
              "Shared mail and calendar for each team",
              "Works in Outlook, Teams and on mobile",
              "Members managed by group owners",
              "Fits folders used by one team"
            ],
            licence: {
              label: "Licensing",
              text: "Best for team mailboxes and calendars."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+Groups&src=Product%3A+Microsoft+365+Groups"
            }
          },
          {
            id: "archive",
            icon: "<path d=\"M4 12a8 8 0 1 0 2.3-5.6L4 8.7\"></path><path d=\"M4 4v4.7h4.7\"></path><path d=\"M12 8v4l3 2\"></path>",
            kicker: "Retire",
            title: "Archive and retire",
            lead: "Folders nobody uses are exported and kept for reference, not migrated.",
            points: [
              "Usage report to find inactive folders",
              "Export to an archive for records",
              "Smaller, faster migration"
            ],
            licence: {
              label: "Licensing",
              text: "Agreed with you during the assessment."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Archive+and+retire&src=Product%3A+Archive+and+retire"
            }
          }
        ]
      }
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "Cleaned up first,\nthen moved",
        highlightLast: 2,
        subhead: "Public folder trees often carry folders nobody has opened in years. Cleaning up first makes the move smaller and faster.",
        data: [
          {
            title: "Inventory",
            text: "Folder sizes, item counts, permissions and mail-enabled folders."
          },
          {
            title: "Clean up",
            text: "Inactive folders archived and the target for each folder agreed."
          },
          {
            title: "Map",
            text: "Folders mapped to public folder mailboxes or Microsoft 365 Groups."
          },
          {
            title: "Sync",
            text: "Content copied in the background while users keep working."
          },
          {
            title: "Finalise",
            text: "A short lock for the final sync, then users switched and checked."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Good to know",
        heading: "What to expect\non the day",
        highlightLast: 3,
        subhead: "Public folder migrations end with a short window when the old folders are locked for the final sync. We plan it for a quiet time.",
        data: [
          {
            icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"></rect><path d=\"M4 10h16M9 3v4M15 3v4\"></path>",
            title: "A short lock",
            description: "Public folders are read-only during the final sync, usually outside working hours."
          },
          {
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            title: "Permissions kept",
            description: "Folder permissions move with the content and are checked afterwards."
          },
          {
            icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect><path d=\"M3 7l9 6 9-6\"></path>",
            title: "Mail-enabled folders",
            description: "Addresses that receive mail keep working in Exchange Online."
          },
          {
            icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><path d=\"M8 7.5h.01M8 16.5h.01\"></path>",
            title: "Server retirement",
            description: "Once folders move, the old Exchange server can be retired."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 3,
      data: {
        tag: "Related",
        heading: "Public folders usually\nmove with mailboxes",
        highlightLast: 3,
        subhead: "Public folder projects are usually part of a wider Exchange move.",
        data: [
          {
            icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><path d=\"M8 7.5h.01M8 16.5h.01\"></path>",
            title: "Exchange Online migration",
            description: "On-premises Exchange Server mailboxes to Exchange Online.",
            link: {
              text: "Learn more",
              href: "/migrate-to-exchange"
            }
          },
          {
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            title: "All Microsoft 365 migrations",
            description: "Every migration type, the process and what we need from you.",
            link: {
              text: "Learn more",
              href: "/microsoft-365-migration-service"
            }
          },
          {
            icon: "<path d=\"M7 3h7l5 5v13H7z\"></path><path d=\"M14 3v5h5M10 13h6M10 17h6\"></path>",
            title: "SharePoint consulting",
            description: "Intranets, document management and governance after the move.",
            link: {
              text: "Learn more",
              href: "/microsoft-sharepoint-consultancy"
            }
          }
        ]
      }
    }
  ],
  faq: {
    tag: "FAQs",
    heading: "Public folder migration to Microsoft 365\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Does Exchange Online still support public folders?",
        answer: "Yes. Exchange Online supports public folders, including mail-enabled folders. Your folder tree, content and permissions can move as they are."
      },
      {
        question: "Should we move public folders to Microsoft 365 Groups instead?",
        answer: "For folders used by one team as a shared inbox or calendar, Groups are often better: they work in Outlook, Teams and on mobile. For large shared archives used across the company, public folders are simpler to keep."
      },
      {
        question: "Is there downtime during a public folder migration?",
        answer: "There is a short window at the end, when public folders are locked for the final sync. We plan it outside working hours. Mailboxes are not affected."
      },
      {
        question: "Can you migrate public folders from Exchange 2010?",
        answer: "Yes. Exchange 2010 uses legacy public folders, which follow a different Microsoft procedure from Exchange 2013 and later. We assess the source version first and use the right method."
      },
      {
        question: "Are public folder permissions kept?",
        answer: "Yes. Permissions move with the folders. We compare them before and after the migration and fix any user who cannot be matched."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your public folder migration\nwith a migration specialist",
    highlightLast: 4,
    steps: [
      "Tell us what you are moving and how much.",
      "We assess it and recommend the method and timeline.",
      "You get a plan with scope, timeline and quote."
    ],
    note: "Clicked a button elsewhere on this page? The form is already filled in with what you picked.",
    glance: {
      strong: "Microsoft partner in Dubai",
      text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. See every migration type on our Microsoft 365 migration page.`,
      links: [
        {
          text: "Microsoft 365 migration page",
          href: "/microsoft-365-migration-service"
        }
      ]
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "migrate",
        label: "Plan a migration",
        title: "Plan your migration",
        pickName: "Plan a migration",
        doneName: "plan a migration",
        modelField: "source"
      },
      {
        value: "quote",
        label: "Quote",
        title: "Request a migration quote",
        pickName: "Quote",
        doneName: "quote",
        modelField: "source"
      },
      {
        value: "review",
        label: "Assessment",
        title: "Request a migration assessment",
        pickName: "Assessment",
        doneName: "assessment",
        modelField: "source"
      }
    ],
    fields: [
      {
        name: "source",
        label: "Moving from",
        type: "select",
        show: [
          "migrate",
          "quote",
          "review"
        ],
        full: true,
        empty: "Select",
        options: [
          "Exchange 2019",
          "Exchange 2016",
          "Exchange 2013",
          "Exchange 2010",
          "Not sure"
        ]
      },
      {
        name: "users",
        label: "Number of users or mailboxes",
        type: "select",
        show: [
          "migrate",
          "quote",
          "review"
        ],
        empty: "Select",
        options: [
          "Up to 25",
          "26 to 100",
          "101 to 300",
          "301 to 1,000",
          "Over 1,000"
        ]
      },
      {
        name: "data_volume",
        label: "Approximate data volume",
        type: "select",
        show: [
          "migrate",
          "quote",
          "review"
        ],
        empty: "Select",
        options: [
          "Under 100 GB",
          "100 GB to 1 TB",
          "1 TB to 5 TB",
          "Over 5 TB",
          "Not sure"
        ]
      },
      {
        name: "target_date",
        label: "Target completion date",
        type: "month",
        show: [
          "migrate",
          "quote"
        ]
      }
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Exchange version, folder count and size, deadline",
    page: "office-365-public-folder-migration",
    formKey: "service_tabbed_enquiry",
    endpoint: "/api/lets-talk",
    submitText: "Send request",
    sendingText: "Sending…",
    smallText: "A GS IT Microsoft specialist will review your request and reply with next steps.",
    errorText: "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thank you. Your request is in.",
    engineer: "Microsoft specialist",
    againText: "Send another request"
  },
  footNote: "Microsoft, Microsoft 365, Azure, Microsoft Defender, Microsoft Entra, Microsoft Intune, Microsoft Purview, Microsoft Sentinel, Copilot, Teams, Windows and Windows 365 are trademarks of the Microsoft group of companies."
};
