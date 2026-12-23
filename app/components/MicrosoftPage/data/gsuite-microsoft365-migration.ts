import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

const URL = `${CANONICAL_SITE}/gsuite-microsoft365-migration`;
// Schema image: the page's mobile banner (980 × 817, read from the file)
const IMAGE = `${SITE}/assets/images/microsoft/microsoft-migration-mob-banner.jpeg`;
const offer = (name: string, description: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description }
});

export const page: MicrosoftPageData = {
  slug: "gsuite-microsoft365-migration",
  seo: {
    title: "Google Workspace to Microsoft 365 Migration Dubai | GS IT",
    description: "Google Workspace (G Suite) to Microsoft 365 migration in Dubai: Gmail, calendars, contacts and Google Drive, moved by GS IT outside working hours.",
    ogTitle: "Move from Google Workspace to Microsoft 365 with GS IT in Dubai",
    ogDescription: "Gmail, calendars, contacts and Drive copied in the background while Google stays live, then switched after hours by GS IT, with support on day one.",
    // Share image: the page's mobile banner
    image: "/assets/images/microsoft/microsoft-migration-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt: "IT engineer moving files and folders between two monitors during a migration"
  },
  // Schema from the SEO handoff (IDs on the live domain); the FAQPage questions follow the visible FAQ.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // The handoff has no WebSite block; its WebPage refers to #website, so the WebSite block from /onedrive-sharepoint-file-migration is added.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      inLanguage: "en-US",
      publisher: businessRef
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Google Workspace to Microsoft 365 Migration Dubai | GS IT",
      description: "Google Workspace (G Suite) to Microsoft 365 migration in Dubai: Gmail, calendars, contacts and Google Drive, moved by GS IT outside working hours.",
      inLanguage: "en-US",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      // The page's mobile banner, at its real size
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${URL}#primaryimage`,
        url: IMAGE,
        contentUrl: IMAGE,
        width: 980,
        height: 817,
        caption: "IT engineer moving files and folders between two monitors during a migration"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Google Workspace to Microsoft 365 Migration in Dubai",
      serviceType: "Google Workspace to Microsoft 365 migration",
      url: URL,
      description: "Google Workspace (G Suite) to Microsoft 365 migration in Dubai: Gmail, calendars, contacts and Google Drive, moved by GS IT outside working hours.",
      image: IMAGE,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" }
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "What moves from Google Workspace to Microsoft 365",
        itemListElement: [
          offer("Gmail to Outlook", "Email, labels and attachments move to Exchange Online mailboxes."),
          offer("Google Drive to OneDrive", "Each user's Drive moves to their OneDrive."),
          offer("Shared drives to SharePoint", "Shared drives become SharePoint sites or Teams, so teams keep one place for their files."),
          offer("What we rebuild instead", "Google Groups, shared and resource calendars and out-of-office settings are set up as their Microsoft 365 equivalents.")
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage"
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
          name: "Google Workspace",
          item: "https://www.gs-it.ae/gsuite-microsoft365-migration"
        }
      ]
    }
  ],
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  heroOverlay: true, // white fade on the left, behind the copy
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
        label: "Google Workspace"
      }
    ],
    tag: "G Suite to M365 Migration",
    heading: "Google Workspace to Microsoft 365 migration Gmail, calendars and Drive",
    highlightLast: 5,
    description: "GS IT moves businesses in Dubai and across the UAE from Google Workspace (formerly G Suite) to Microsoft 365 (formerly Office 365). Gmail, calendars, contacts and Google Drive move with Microsoft's own migration tools, Google files convert to Word, Excel and PowerPoint, and the final switch happens outside working hours.",
    backgroundImage: "/assets/images/microsoft/microsoft-migration-banner.jpeg",
    backgroundImageAlt: "IT engineer moving files and folders between two monitors during a migration",
    mobbanner: "/assets/images/microsoft/microsoft-migration-mob-banner.jpeg",
    buttons: [
      {
        text: "See what moves",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#moves"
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
        value: "Gmail and Drive",
        desc: "moved with Microsoft tools"
      },
      {
        value: "Docs to Office",
        desc: "format conversion included"
      },
      {
        value: "Out of hours",
        desc: "final switch"
      }
    ]
  },
  sections: [
    {
      type: "products",
      id: "moves",
      data: {
        tag: "What moves",
        heading: "Everything your team\nworks with every day",
        highlightLast: 4,
        subhead: "Mail and calendars move to Exchange Online. Drive files move to OneDrive and SharePoint, with their sharing and version history where Google allows it.",
        data: [
          {
            id: "gmail",
            icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect><path d=\"M3 7l9 6 9-6\"></path>",
            kicker: "Mail",
            title: "Gmail to Outlook",
            lead: "Email, labels and attachments move to Exchange Online mailboxes.",
            points: [
              "Mail and attachments",
              "Labels become Outlook folders",
              "Calendars and meeting history",
              "Contacts"
            ],
            licence: {
              label: "Method",
              text: "Moved with the Google Workspace migration in Microsoft 365."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Google+Workspace&src=Product%3A+Gmail+to+Outlook"
            }
          },
          {
            id: "drive",
            icon: "<path d=\"M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z\"></path>",
            kicker: "Files",
            title: "Google Drive to OneDrive",
            lead: "Each user's Drive moves to their OneDrive.",
            points: [
              "Files and folder structure",
              "Google Docs, Sheets and Slides converted to Office formats",
              "Sharing permissions mapped to Microsoft 365 users",
              "Version history where available"
            ],
            licence: {
              label: "Method",
              text: "Moved with Microsoft Migration Manager."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Google+Workspace&src=Product%3A+Google+Drive+to+OneDrive"
            }
          },
          {
            id: "shared-drives",
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            kicker: "Team files",
            title: "Shared drives to SharePoint",
            lead: "Shared drives become SharePoint sites or Teams, so teams keep one place for their files.",
            points: [
              "Shared drive content and structure",
              "Member permissions",
              "Mapped to SharePoint libraries or Teams channels"
            ],
            licence: {
              label: "Method",
              text: "Moved with Microsoft Migration Manager."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Google+Workspace&src=Product%3A+Shared+drives+to+SharePoint"
            }
          },
          {
            id: "not-moved",
            icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\"></rect><path d=\"M8 12.5l2.5 2.5L16 9.5\"></path>",
            kicker: "Rebuilt",
            title: "What we rebuild instead",
            lead: "A few Google features have no direct copy. We set up the Microsoft 365 equivalent.",
            points: [
              "Google Groups as Microsoft 365 groups or distribution lists",
              "Shared and resource calendars as shared mailboxes or room mailboxes",
              "Out-of-office and signature settings",
              "Google Chat history kept in Google, or exported, as you choose"
            ],
            licence: {
              label: "Scope",
              text: "Agreed during the assessment."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Google+Workspace&src=Product%3A+What+we+rebuild+instead"
            }
          }
        ]
      }
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "Planned in weeks,\nswitched out of hours",
        highlightLast: 4,
        subhead: "The heavy lifting happens before the switch, so the cutover window stays short.",
        data: [
          {
            title: "Assess",
            text: "Users, mailbox sizes, Drive volume, shared drives and external sharing."
          },
          {
            title: "Prepare",
            text: "Microsoft 365 tenant, domain, licences and user accounts set up."
          },
          {
            title: "Pre-sync",
            text: "Mail and Drive copied in the background while Google stays live."
          },
          {
            title: "Switch",
            text: "MX record changed outside working hours, then a final sync."
          },
          {
            title: "Support",
            text: "Outlook, OneDrive and Teams set up for users, with help on day one."
          }
        ]
      }
    },
    {
      type: "bento",
      data: {
        tag: "During the move",
        heading: "Your team keeps working\nin Google until the switch",
        highlightLast: 5,
        subhead: "Nobody needs to stop work while data copies. Google stays live until the agreed cutover.",
        data: [
          {
            variant: "light",
            big: "No pause",
            title: "Google stays live",
            dim: "Background copy",
            dimAsText: true,
            text: [
              "Users keep working in Gmail and Drive while the first copy runs."
            ]
          },
          {
            variant: "light",
            title: "Nothing missed at the switch",
            dim: "Final sync",
            dimAsText: true,
            text: [
              "After the MX change, a final sync picks up mail and files that changed during the move."
            ]
          },
          {
            variant: "dark",
            title: "Office formats from day one",
            dim: "File conversion",
            dimAsText: true,
            text: [
              "Google Docs, Sheets and Slides open as Word, Excel and PowerPoint files after the move.",
              "Users work in the apps they will keep."
            ]
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Related",
        heading: "Other migrations\nand next steps",
        highlightLast: 3,
        subhead: "Moving from Google is often part of a wider change. These pages cover the rest.",
        data: [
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
            icon: "<ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"></ellipse><path d=\"M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"></path>",
            title: "File server to SharePoint and OneDrive",
            description: "File shares, Box, Dropbox and Google Drive to SharePoint and OneDrive.",
            link: {
              text: "Learn more",
              href: "/onedrive-sharepoint-file-migration"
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
          },
          {
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            title: "Microsoft 365 plans",
            description: "Choose the right plan for each user.",
            link: {
              text: "Learn more",
              href: "/microsoft-365"
            }
          }
        ]
      }
    }
  ],
  faq: {
    tag: "FAQs",
    heading: "Google Workspace to Microsoft 365 migration\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "What data moves from Google Workspace to Microsoft 365?",
        answer: "Gmail messages and labels, calendars, contacts, Google Drive files and shared drives, including sharing permissions. Google Docs, Sheets and Slides convert to Word, Excel and PowerPoint. Google Groups and resource calendars are rebuilt as their Microsoft 365 equivalents.",
        links: [{ text: "Google Drive files and shared drives", href: "/onedrive-sharepoint-file-migration" }]
      },
      {
        question: "Do Google Docs convert to Word and Excel?",
        answer: "Yes. Microsoft's migration tool converts Google Docs, Sheets and Slides to Word, Excel and PowerPoint during the move. Complex formulas, scripts and add-ons may need checking afterwards, so we test key files in the pilot."
      },
      {
        question: "Will we lose emails during the switch?",
        answer: "No. Mail keeps arriving in Gmail until the MX record changes. A final sync then copies anything that arrived during the switch, so nothing is left behind."
      },
      {
        question: "How long does a Google Workspace migration take?",
        answer: "It depends on user count and data volume, especially Google Drive. A small office can switch within days. Larger moves run in waves. We give you a timeline after the assessment."
      },
      {
        question: "Is this the same as a G Suite migration?",
        answer: "Yes. Google renamed G Suite to Google Workspace in 2020. The migration is the same: Gmail, Calendar, Contacts and Drive to Microsoft 365."
      },
      {
        question: "Do we need Google administrator access for the migration?",
        answer: "Yes. A Google Workspace administrator must approve access to your Gmail and Drive data, and we need administrator access to your Microsoft 365 tenant. We walk your administrator through the approval steps during the assessment."
      },
      {
        question: "Will there be downtime when we move from Google Workspace?",
        answer: "Very little. Users keep working in Gmail and Drive while data copies in the background. Only the MX record change happens in the agreed out-of-hours window, followed by a final sync."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your move from Google Workspace\nwith a migration specialist",
    highlightLast: 4,
    steps: [
      "Tell us what you are moving and how much.",
      "We assess it and recommend the method and timeline.",
      "You get a plan with scope, timeline and quote."
    ],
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
          "review"
        ],
        full: true,
        empty: "Select",
        options: [
          "Google Workspace",
          "Google Workspace and other systems",
          "Not sure"
        ]
      },
      {
        name: "users",
        label: "Number of users or mailboxes",
        type: "select",
        show: [
          "migrate",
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
          "migrate"
        ]
      }
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "User count, Drive size, shared drives, deadline",
    page: "gsuite-microsoft365-migration",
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
