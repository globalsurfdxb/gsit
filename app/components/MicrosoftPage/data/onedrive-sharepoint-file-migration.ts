import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";

export const page: MicrosoftPageData = {
  slug: "onedrive-sharepoint-file-migration",
  seo: {
    title: "File Server Migration to SharePoint and OneDrive | GS IT",
    description: "File server migration in Dubai to SharePoint and OneDrive, from file shares, NAS, Box, Dropbox or Google Drive, with permissions mapped by GS IT.",
    ogTitle: "File Server Migration to SharePoint and OneDrive | GS IT",
    ogDescription: "File server migration in Dubai to SharePoint and OneDrive, from file shares, NAS, Box, Dropbox or Google Drive, with permissions mapped by GS IT.",
    image: "/assets/images/microsoft/microsoft-365-copilot-app.webp"
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "File server migration to SharePoint and OneDrive",
      serviceType: "File server migration to SharePoint and OneDrive",
      description: "File server migration in Dubai to SharePoint and OneDrive, from file shares, NAS, Box, Dropbox or Google Drive, with permissions mapped by GS IT.",
      url: "https://www.gs-it.ae/onedrive-sharepoint-file-migration",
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
          name: "Should files go to SharePoint or OneDrive?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shared company and team files go to SharePoint sites or Teams. Personal working files, such as home drives, go to each user's OneDrive. We agree the split with you during design."
          }
        },
        {
          "@type": "Question",
          name: "Will folder permissions be kept?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. NTFS and cloud sharing permissions are mapped to Microsoft 365 users and groups. We also take the chance to simplify them, setting access at site or library level where possible."
          }
        },
        {
          "@type": "Question",
          name: "Can users keep working during the migration?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The first copy runs in the background, and delta syncs pick up later changes. Only at the final switch do the old shares become read-only."
          }
        },
        {
          "@type": "Question",
          name: "What happens to very long file paths?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SharePoint limits full paths to 400 characters. Our scan finds paths that are too long, and we shorten or restructure them before the move."
          }
        },
        {
          "@type": "Question",
          name: "Can you migrate from Box, Dropbox or Google Drive?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Microsoft Migration Manager moves content from Box, Dropbox, Google Drive and Egnyte into SharePoint and OneDrive, along with file share content."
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
          name: "Files to SharePoint",
          item: "https://www.gs-it.ae/onedrive-sharepoint-file-migration"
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
        label: "Files to SharePoint"
      }
    ],
    tag: "Microsoft partner in Dubai",
    heading: "File server migration to SharePoint\nand OneDrive",
    highlightLast: 2,
    description: "GS IT moves company files from file servers, NAS devices and cloud storage into SharePoint, OneDrive and Teams. We design where files should live, map the permissions, and move content in waves so your team keeps working.",
    backgroundImage: "/assets/images/microsoft/onedrive-sharepoint-file-migration-hero.svg",
    backgroundImageAlt: "File server or cloud to SharePoint and OneDrive: File shares, Home drives, Box, Dropbox, Google Drive, Permissions",
    mobbanner: "/assets/images/microsoft/onedrive-sharepoint-file-migration-hero.svg",
    buttons: [
      {
        text: "See supported sources",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#sources"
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
        value: "5",
        desc: "source types supported"
      },
      {
        value: "250 GB",
        desc: "maximum file size"
      },
      {
        value: "Delta sync",
        desc: "for changes during the move"
      }
    ]
  },
  sections: [
    {
      type: "products",
      id: "sources",
      data: {
        tag: "Supported sources",
        heading: "From any common\nfile storage",
        highlightLast: 2,
        subhead: "Microsoft Migration Manager and the SharePoint Migration Tool cover the common sources: file shares, Box, Dropbox and Google Drive. We pick the tool for each source.",
        data: [
          {
            id: "file-shares",
            icon: "<path d=\"M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z\"></path>",
            kicker: "On-premises",
            title: "File servers and NAS",
            lead: "Network shares move to SharePoint sites, Teams and OneDrive.",
            points: [
              "Windows file servers and NAS devices with SMB 2.0 or later",
              "Department shares to SharePoint sites or Teams",
              "Home drives to each user's OneDrive",
              "NTFS permissions mapped to Microsoft 365 users and groups"
            ],
            licence: {
              label: "Licensing",
              text: "Moved with Microsoft Migration Manager."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=File+servers+and+NAS&src=Product%3A+File+servers+and+NAS"
            }
          },
          {
            id: "cloud-storage",
            icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z\"></path>",
            kicker: "Cloud",
            title: "Box, Dropbox, Google Drive and Egnyte",
            lead: "Cloud storage accounts move into Microsoft 365 with their sharing.",
            points: [
              "Box notes converted to Word documents",
              "Google files converted to Office formats",
              "Version history where the source provides it",
              "Shared folders mapped to SharePoint"
            ],
            licence: {
              label: "Licensing",
              text: "Moved with Microsoft Migration Manager."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Box%2C+Dropbox%2C+Google+Drive+and+Egnyte&src=Product%3A+Box%2C+Dropbox%2C+Google+Drive+and+Egnyte"
            }
          },
          {
            id: "sharepoint-server",
            icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><path d=\"M8 7.5h.01M8 16.5h.01\"></path>",
            kicker: "On-premises",
            title: "SharePoint Server",
            lead: "Sites, lists and libraries move from SharePoint Server to SharePoint Online.",
            points: [
              "SharePoint Server 2013, 2016 and 2019",
              "Sites, lists, libraries and metadata",
              "Classic pages reviewed for modern SharePoint"
            ],
            licence: {
              label: "Licensing",
              text: "Moved with the SharePoint Migration Tool."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=SharePoint+Server&src=Product%3A+SharePoint+Server"
            }
          },
          {
            id: "structure",
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            kicker: "Design",
            title: "Information architecture",
            lead: "We decide where each folder should live before anything moves.",
            points: [
              "Sites and Teams per department or project",
              "Libraries and metadata in place of deep folder trees",
              "Long paths shortened to fit SharePoint limits",
              "Sharing settings agreed with your team"
            ],
            licence: {
              label: "Licensing",
              text: "Part of every file migration."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Information+architecture&src=Product%3A+Information+architecture"
            }
          }
        ]
      }
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "Scanned, designed,\nthen moved in waves",
        highlightLast: 4,
        subhead: "File migrations go wrong when a folder tree is copied as it is. We fix structure and permissions on the way.",
        data: [
          {
            title: "Scan",
            text: "File counts, sizes, long paths, blocked file types and permissions."
          },
          {
            title: "Design",
            text: "Target sites, Teams, libraries and permissions agreed with you."
          },
          {
            title: "Pilot",
            text: "One department moved first to test structure and access."
          },
          {
            title: "Migrate",
            text: "Content moved in waves, with delta syncs to catch changes."
          },
          {
            title: "Switch",
            text: "Old shares set to read-only, users moved to SharePoint and OneDrive."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Good to know",
        heading: "SharePoint limits\nwe plan around",
        highlightLast: 3,
        subhead: "SharePoint is not a file server. A few limits shape how files should be organised.",
        data: [
          {
            icon: "<path d=\"M7 3h7l5 5v13H7z\"></path><path d=\"M14 3v5h5M10 13h6M10 17h6\"></path>",
            title: "400-character paths",
            description: "Full paths in SharePoint are limited to 400 characters. Deep folder trees are flattened."
          },
          {
            icon: "<ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"></ellipse><path d=\"M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"></path>",
            title: "250 GB per file",
            description: "Files up to 250 GB are supported. Larger files stay on other storage."
          },
          {
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            title: "Permissions by group",
            description: "Permissions are set on sites and libraries, not on thousands of folders."
          },
          {
            icon: "<path d=\"M4 12a8 8 0 1 0 2.3-5.6L4 8.7\"></path><path d=\"M4 4v4.7h4.7\"></path><path d=\"M12 8v4l3 2\"></path>",
            title: "Delta sync",
            description: "Changes made during the move are picked up by incremental syncs."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 3,
      data: {
        tag: "Related",
        heading: "After the files move,\nmake SharePoint work for you",
        highlightLast: 5,
        subhead: "Moving files is half the job. The other half is a SharePoint your team finds easy.",
        data: [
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
            icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect><path d=\"M3 7l9 6 9-6\"></path>",
            title: "Google Workspace migration",
            description: "Gmail, calendars, contacts and Google Drive to Microsoft 365.",
            link: {
              text: "Learn more",
              href: "/gsuite-microsoft365-migration"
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
          }
        ]
      }
    }
  ],
  faq: {
    tag: "FAQs",
    heading: "File server migration to SharePoint and OneDrive\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Should files go to SharePoint or OneDrive?",
        answer: "Shared company and team files go to SharePoint sites or Teams. Personal working files, such as home drives, go to each user's OneDrive. We agree the split with you during design."
      },
      {
        question: "Will folder permissions be kept?",
        answer: "Yes. NTFS and cloud sharing permissions are mapped to Microsoft 365 users and groups. We also take the chance to simplify them, setting access at site or library level where possible."
      },
      {
        question: "Can users keep working during the migration?",
        answer: "Yes. The first copy runs in the background, and delta syncs pick up later changes. Only at the final switch do the old shares become read-only."
      },
      {
        question: "What happens to very long file paths?",
        answer: "SharePoint limits full paths to 400 characters. Our scan finds paths that are too long, and we shorten or restructure them before the move."
      },
      {
        question: "Can you migrate from Box, Dropbox or Google Drive?",
        answer: "Yes. Microsoft Migration Manager moves content from Box, Dropbox, Google Drive and Egnyte into SharePoint and OneDrive, along with file share content."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your file migration\nwith a migration specialist",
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
          "File server or NAS",
          "Box",
          "Dropbox",
          "Google Drive",
          "Egnyte",
          "SharePoint Server",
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
    messagePlaceholder: "Data size, number of shares, users, deadline",
    page: "onedrive-sharepoint-file-migration",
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
