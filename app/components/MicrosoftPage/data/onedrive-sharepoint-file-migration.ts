import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

const URL = `${CANONICAL_SITE}/onedrive-sharepoint-file-migration`;
// Schema image: the page's mobile banner (980 × 817, read from the file)
const IMAGE = `${SITE}/assets/images/microsoft/microsoft-migration-mob-banner.jpeg`;

export const page: MicrosoftPageData = {
  slug: "onedrive-sharepoint-file-migration",
  seo: {
    title: "File Server Migration to SharePoint & OneDrive in Dubai | GS IT",
    description: "File server migration in Dubai to SharePoint and OneDrive, from file shares, NAS, Box, Dropbox or Google Drive, with permissions mapped by GS IT.",
    ogTitle: "Move Your File Server to SharePoint and OneDrive in Dubai",
    ogDescription: "Scan, design, pilot, migrate, switch: GS IT moves file shares, NAS and cloud storage into SharePoint and OneDrive with permissions mapped and your team working throughout.",
    // Share image: the page's mobile banner
    image: "/assets/images/microsoft/microsoft-migration-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt: "IT engineer moving files and folders between two monitors during a migration"
  },
  // Schema from the SEO handoff (IDs on the live domain); the FAQPage questions follow the visible FAQ.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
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
      name: "File Server Migration to SharePoint & OneDrive in Dubai | GS IT",
      description: "File server migration in Dubai to SharePoint and OneDrive, from file shares, NAS, Box, Dropbox or Google Drive, with permissions mapped by GS IT.",
      inLanguage: "en-US",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      publisher: businessRef,
      // The page's mobile banner, at its real size
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: IMAGE,
        width: 980,
        height: 817,
        caption: "IT engineer moving files and folders between two monitors during a migration"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "File Server Migration to SharePoint and OneDrive in Dubai",
      serviceType: "File server migration to SharePoint and OneDrive",
      url: URL,
      description: "GS IT moves company files from file servers, NAS devices, Box, Dropbox, Google Drive, Egnyte and SharePoint Server into SharePoint, OneDrive and Teams. We scan and design the structure, map permissions, and move content in waves with delta syncs so your team keeps working.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" }
      ],
      audience: { "@type": "BusinessAudience", audienceType: "Businesses moving file servers and cloud storage to SharePoint and OneDrive" },
      image: IMAGE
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
          name: "Files to SharePoint",
          item: "https://www.gs-it.ae/onedrive-sharepoint-file-migration"
        }
      ]
    }
  ],
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    tag: "File Server to SharePoint and OneDrive",
    heading: "File server migration to SharePoint\nand OneDrive",
    highlightLast: 2,
    description: "GS IT moves company files from file servers, NAS devices and cloud storage into SharePoint, OneDrive and Teams for businesses in Dubai and across the UAE. We design where files should live, map the permissions, and move content in waves so your team keeps working.",
    backgroundImage: "/assets/images/microsoft/microsoft-migration-banner.jpeg",
    backgroundImageAlt: "IT engineer moving files and folders between two monitors during a migration",
    mobbanner: "/assets/images/microsoft/microsoft-migration-mob-banner.jpeg",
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
        value: "6",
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
        subhead: "Microsoft Migration Manager and the SharePoint Migration Tool cover the common sources: file shares, Box, Dropbox, Google Drive, Egnyte and SharePoint Server. We pick the tool for each source.",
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
              label: "Method",
              text: "Moved with Microsoft Migration Manager."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=File+server+or+NAS&src=Product%3A+File+servers+and+NAS"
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
              label: "Method",
              text: "Moved with Microsoft Migration Manager."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Box%2C+Dropbox%2C+Google+Drive+and+Egnyte&src=Product%3A+Box%2C+Dropbox%2C+Google+Drive+and+Egnyte"
            }
          },
          {
            id: "sharepoint-server",
            icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><path d=\"M8 7.5h.01M8 16.5h.01\"></path>",
            kicker: "On-premises",
            title: "SharePoint Server",
            titleHref: "/sharepoint-migration",
            lead: "Sites, lists and libraries move from SharePoint Server to SharePoint Online.",
            points: [
              "SharePoint Server 2013, 2016 and 2019",
              "Sites, lists, libraries and metadata",
              "Classic pages reviewed for modern SharePoint"
            ],
            licence: {
              label: "Method",
              text: "Moved with the SharePoint Migration Tool."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=SharePoint+Server&src=Product%3A+SharePoint+Server"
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
              label: "Included",
              text: "In every file migration."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=migrate&model=Information+architecture&src=Product%3A+Information+architecture"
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
        subhead: "SharePoint is not a file server. A few limits shape how files should be organized.",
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
            title: "Files that cannot move",
            description: "Some items are skipped or cannot be exported, such as shortcut files in cloud migrations and Dropbox Paper files. Our scan lists them before the move and we agree how to handle each one."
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
        answer: "Yes, for most of them. NTFS and cloud sharing permissions are mapped to Microsoft 365 users and groups. SharePoint permissions work differently from file server permissions, so complex cases such as explicit deny rules are reviewed with you. We also take the chance to simplify access, setting it at site or library level where possible."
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
      },
      {
        question: "How long does a file server migration take?",
        answer: "It depends on how much data you have, how many files and how fast your connection is. Small migrations can finish in days, while larger ones run in waves over several weeks. After the scan, your plan sets out the timeline and the cut-over date."
      },
      {
        question: "Are there files that cannot be migrated?",
        answer: "A few. Files with paths over 400 characters need shortening first, shortcut files are skipped in Box, Dropbox, Google Drive and Egnyte migrations, and Dropbox Paper files cannot be exported. Our scan lists these before the move, so nothing is lost silently."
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
