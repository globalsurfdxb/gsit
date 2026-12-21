import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";

export const page: MicrosoftPageData = {
  slug: "sharepoint-migration",
  seo: {
    title: "SharePoint Migration to SharePoint Online in Dubai | GS IT",
    description: "SharePoint Server 2013, 2016 and 2019 migration in Dubai to SharePoint Online. Sites, lists, libraries and permissions moved and checked by GS IT.",
    ogTitle: "SharePoint Migration to SharePoint Online in Dubai | GS IT",
    ogDescription: "SharePoint Server 2013, 2016 and 2019 migration in Dubai to SharePoint Online. Sites, lists, libraries and permissions moved and checked by GS IT.",
    // Share image: the page's mobile banner
    image: "/assets/images/microsoft/microsoft-migration-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt: "IT engineer moving files and folders between two monitors during a migration"
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "SharePoint migration to SharePoint Online",
      serviceType: "SharePoint migration to SharePoint Online",
      description: "SharePoint Server 2013, 2016 and 2019 migration in Dubai to SharePoint Online. Sites, lists, libraries and permissions moved and checked by GS IT.",
      url: "https://www.gs-it.ae/sharepoint-migration",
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
          name: "Is SharePoint Server 2016 or 2019 still supported?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Both reached the end of extended support on 14 July 2026, so they no longer get security updates. The supported options are SharePoint Online in Microsoft 365 or SharePoint Server Subscription Edition."
          }
        },
        {
          "@type": "Question",
          name: "Which SharePoint versions can you migrate?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We migrate SharePoint Server 2010, 2013, 2016 and 2019, including SharePoint Foundation 2010 and 2013, with Microsoft's SharePoint Migration Tool. Older versions such as SharePoint 2007 need a specialist tool, which we assess first."
          }
        },
        {
          "@type": "Question",
          name: "What happens to our workflows and InfoPath forms?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SharePoint Designer 2010 and 2013 workflows can be moved to Power Automate, and complex ones need rebuilding. InfoPath forms need rebuilding in Power Apps or Microsoft Forms. We list each one in the assessment and agree the approach with you."
          }
        },
        {
          "@type": "Question",
          name: "Do users lose access during a SharePoint migration?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Content is copied in the background while people keep working. A final pass picks up recent changes, then users switch to SharePoint Online and the old server becomes read-only."
          }
        },
        {
          "@type": "Question",
          name: "Can SharePoint content move into Microsoft Teams?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Microsoft's migration tool can move content to SharePoint Online, OneDrive or Teams. Each team has its own SharePoint site, so libraries can land straight in a team's Files tab."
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
          name: "SharePoint",
          item: "https://www.gs-it.ae/sharepoint-migration"
        }
      ]
    }
  ],
  heroPhoto: true, // full-width photo banner
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    tag: "SharePoint Migration",
    heading: "SharePoint migration to SharePoint Online\nfrom SharePoint Server, planned and checked",
    highlightLast: 6,
    description: "SharePoint Server 2016 and 2019 reached the end of Microsoft support on 14 July 2026, so they no longer get security updates. GS IT moves sites, lists, libraries and permissions from SharePoint Server in Dubai and across the UAE to SharePoint Online in Microsoft 365, rebuilds what cannot move as it is, and checks everything before users switch.",
    backgroundImage: "/assets/images/microsoft/microsoft-migration-banner.jpeg",
    backgroundImageAlt: "IT engineer moving files and folders between two monitors during a migration",
    mobbanner: "/assets/images/microsoft/microsoft-migration-mob-banner.jpeg",
    buttons: [
      {
        text: "See what moves",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#options",
        hideUrl: true
      },
      {
        text: "Plan a migration",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=migrate&src=Hero%3A+Plan+a+migration",
        hideUrl: true
      }
    ],
    points: [
      {
        value: "2010 to 2019",
        desc: "SharePoint Server versions"
      },
      {
        value: "July 2026",
        desc: "end of support for 2016 and 2019"
      },
      {
        value: "Permissions",
        desc: "mapped and checked"
      }
    ]
  },
  sections: [
    {
      type: "products",
      id: "options",
      data: {
        tag: "What moves",
        heading: "Most content moves,\nsome is rebuilt",
        highlightLast: 3,
        subhead: "Standard sites, lists and libraries move with Microsoft's tools. Workflows, forms and custom code need a plan of their own.",
        data: [
          {
            id: "content",
            icon: "<path d=\"M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z\"></path>",
            kicker: "Moves as it is",
            title: "Sites and content",
            lead: "Out-of-the-box sites and their content move to SharePoint Online.",
            points: [
              "Sites, lists and document libraries",
              "Metadata and permissions",
              "Navigation and standard web parts",
              "SharePoint Server 2010, 2013, 2016 and 2019"
            ],
            licence: {
              label: "Licensing",
              text: "Moved with the SharePoint Migration Tool or a specialist tool."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Sites+and+content&src=Product%3A+Sites+and+content"
            }
          },
          {
            id: "workflows",
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            kicker: "Planned separately",
            title: "Workflows and forms",
            lead: "Older automation needs its own plan: moved to Power Automate where possible, or rebuilt.",
            points: [
              "SharePoint Designer 2010 and 2013 workflows can move to Power Automate",
              "InfoPath forms need rebuilding in Power Apps or Microsoft Forms",
              "Custom server code is reviewed in the assessment"
            ],
            licence: {
              label: "Licensing",
              text: "Scope and approach agreed during the assessment."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Workflows+and+forms&src=Product%3A+Workflows+and+forms"
            }
          },
          {
            id: "modern",
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            kicker: "Modernised",
            title: "Classic to modern",
            lead: "Sites are brought up to date so they work well in Microsoft 365 and Teams.",
            points: [
              "Classic pages reviewed for modern SharePoint",
              "Hub sites and navigation set up",
              "Search tested before go-live"
            ],
            licence: {
              label: "Licensing",
              text: "Agreed with you site by site."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Classic+to+modern&src=Product%3A+Classic+to+modern"
            }
          }
        ]
      }
    },
    {
      type: "options",
      data: {
        tag: "Online or on-premises",
        heading: "SharePoint Online,\nor a newer server",
        highlightLast: 4,
        subhead: "Moving off SharePoint Server 2016 or 2019 leaves two supported options. SharePoint Online is usually the simpler one to run, because Microsoft runs the servers.",
        data: [],
        table: {
          columns: [
            "Question",
            "SharePoint Online",
            "SharePoint Server Subscription Edition"
          ],
          rows: [
            { cells: ["Microsoft support", "Always current, run by Microsoft", "Supported, with regular updates you install"] },
            { cells: ["Servers to run", "None", "Your own SharePoint farm"] },
            { cells: ["Licensing", "Included in Microsoft 365 plans", "Subscription licences for the server and users"] },
            { cells: ["Teams and OneDrive", "Built in", "Through a hybrid setup"] },
            { cells: ["Custom server code", "Not supported, so it is rebuilt", "Supported"] }
          ],
          note: "Some organisations must keep certain data on their own servers. We help you decide site by site."
        },
        buttons: [
          {
            text: "Get a quote for your users",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=quote&src=Table%3A+Get+a+quote"
          }
        ]
      }
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "One site first,\nthen the rest in batches",
        highlightLast: 5,
        subhead: "A pilot site shows what moves cleanly and what needs work, before the bulk of the content moves.",
        data: [
          { title: "Assess", text: "The farm scanned: sites, sizes, workflows and customisations." },
          { title: "Plan", text: "What moves, what is rebuilt and what is archived, with users mapped." },
          { title: "Pilot", text: "One site moved and checked with its owners." },
          { title: "Migrate", text: "Sites moved in batches, with repeat passes for changed files." },
          { title: "Switch", text: "Users moved over, the old farm set to read-only, then retired." }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Good to know",
        heading: "What to plan for\nbefore the move",
        highlightLast: 3,
        subhead: "These points decide how long a SharePoint migration takes. We find them in the assessment, not halfway through.",
        data: [
          {
            icon: "<circle cx=\"12\" cy=\"5\" r=\"2.5\"></circle><circle cx=\"5\" cy=\"19\" r=\"2.5\"></circle><circle cx=\"19\" cy=\"19\" r=\"2.5\"></circle><path d=\"M12 7.5v4M12 11.5L5 16.5M12 11.5l7 5\"></path>",
            title: "Old links",
            description: "Links to old server addresses are updated or redirected."
          },
          {
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            title: "Permissions",
            description: "Messy permissions are tidied before the move, not copied as they are."
          },
          {
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            title: "Custom code",
            description: "Farm solutions cannot run in SharePoint Online, so they are replaced."
          },
          {
            icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><path d=\"M8 7.5h.01M8 16.5h.01\"></path>",
            title: "Server retirement",
            description: "Once content is checked, the old farm can be switched off."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 3,
      data: {
        tag: "Related",
        heading: "After the move,\nmake SharePoint work for you",
        highlightLast: 5,
        subhead: "Moving the content is half the job. These services cover file shares and how SharePoint is set up afterwards.",
        data: [
          {
            icon: "<ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"></ellipse><path d=\"M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"></path>",
            title: "File server to SharePoint and OneDrive",
            description: "File shares, Box, Dropbox and Google Drive to SharePoint and OneDrive.",
            link: { text: "Learn more", href: "/onedrive-sharepoint-file-migration" }
          },
          {
            icon: "<path d=\"M7 3h7l5 5v13H7z\"></path><path d=\"M14 3v5h5M10 13h6M10 17h6\"></path>",
            title: "SharePoint consulting",
            description: "Intranets, document management and governance after the move.",
            link: { text: "Learn more", href: "/microsoft-sharepoint-consultancy" }
          },
          {
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            title: "All Microsoft 365 migrations",
            description: "Every migration type, the process and what we need from you.",
            link: { text: "Learn more", href: "/microsoft-365-migration-service" }
          }
        ]
      }
    }
  ],
  faq: {
    tag: "FAQs",
    heading: "SharePoint migration to SharePoint Online\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is SharePoint Server 2016 or 2019 still supported?",
        answer: "No. Both reached the end of extended support on 14 July 2026, so they no longer get security updates. The supported options are SharePoint Online in Microsoft 365 or SharePoint Server Subscription Edition."
      },
      {
        question: "Which SharePoint versions can you migrate?",
        answer: "We migrate SharePoint Server 2010, 2013, 2016 and 2019, including SharePoint Foundation 2010 and 2013, with Microsoft's SharePoint Migration Tool. Older versions such as SharePoint 2007 need a specialist tool, which we assess first."
      },
      {
        question: "What happens to our workflows and InfoPath forms?",
        answer: "SharePoint Designer 2010 and 2013 workflows can be moved to Power Automate, and complex ones need rebuilding. InfoPath forms need rebuilding in Power Apps or Microsoft Forms. We list each one in the assessment and agree the approach with you."
      },
      {
        question: "Do users lose access during a SharePoint migration?",
        answer: "No. Content is copied in the background while people keep working. A final pass picks up recent changes, then users switch to SharePoint Online and the old server becomes read-only."
      },
      {
        question: "Can SharePoint content move into Microsoft Teams?",
        answer: "Yes. Microsoft's migration tool can move content to SharePoint Online, OneDrive or Teams. Each team has its own SharePoint site, so libraries can land straight in a team's Files tab."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your SharePoint migration\nwith a migration specialist",
    highlightLast: 4,
    steps: [
      "Tell us what you are moving and how much.",
      "We assess it and recommend the method and timeline.",
      "You get a plan with scope, timeline and quote."
    ],
    glance: {
      strong: "Microsoft Solutions Partner in Dubai",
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
      }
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
          "SharePoint Server 2019",
          "SharePoint Server 2016",
          "SharePoint Server 2013",
          "SharePoint 2010 or older",
          "Not sure"
        ]
      },
      {
        name: "users",
        label: "Number of users or mailboxes",
        type: "select",
        show: ["migrate", "quote"],
        empty: "Select",
        options: ["Up to 25", "26 to 100", "101 to 300", "301 to 1,000", "Over 1,000"]
      },
      {
        name: "data_volume",
        label: "Approximate data volume",
        type: "select",
        show: ["migrate", "quote"],
        empty: "Select",
        options: ["Under 100 GB", "100 GB to 1 TB", "1 TB to 5 TB", "Over 5 TB", "Not sure"]
      },
      {
        name: "target_date",
        label: "Target completion date",
        type: "month",
        show: ["migrate", "quote"]
      }
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "SharePoint version, number of sites, total size, custom workflows",
    page: "sharepoint-migration",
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
