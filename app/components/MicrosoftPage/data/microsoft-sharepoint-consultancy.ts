import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

const URL = `${CANONICAL_SITE}/microsoft-sharepoint-consultancy`;
const offer = (name: string, description: string, path?: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description, ...(path ? { url: `${CANONICAL_SITE}${path}` } : {}) }
});

export const page: MicrosoftPageData = {
  slug: "microsoft-sharepoint-consultancy",
  seo: {
    title: "SharePoint Consulting Services in Dubai, UAE | GS IT",
    description: "SharePoint consulting in Dubai: intranets, document management, migration, permissions and Copilot readiness, designed and supported by GS IT.",
    ogTitle: "SharePoint Intranets, Document Management and Governance in Dubai",
    ogDescription: "Get more from the SharePoint you already pay for: an intranet people open, document libraries they can search and permissions ready for Copilot.",
    // Share image: the page's mobile banner
    image: "/assets/images/microsoft/microsoft-365-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt: "Three colleagues working together on Microsoft 365 at a laptop and monitor"
  },
  // Schema from the SEO handoff, printed by app/(user)/microsoft-sharepoint-consultancy/page.tsx (IDs on the live domain).
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "SharePoint Consulting Services in Dubai, UAE | GS IT",
      description: "SharePoint consulting in Dubai: intranets, document management, migration, permissions and Copilot readiness, designed and supported by GS IT.",
      inLanguage: "en-US",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${CANONICAL_SITE}/#website`,
        url: `${CANONICAL_SITE}/`,
        name: "GS IT",
        publisher: businessRef
      },
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      publisher: businessRef,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/microsoft/microsoft-sharepoint-consultancy-hero.svg`,
        caption: "SharePoint: Intranet, Libraries, Teams sites, Permissions, Automation, Search"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "SharePoint Consulting in Dubai",
      serviceType: "Microsoft SharePoint consulting",
      category: "Microsoft 365 services",
      url: URL,
      description: "GS IT designs SharePoint around how your teams work: an intranet people open, document libraries they can search, and permissions you can explain to an auditor.",
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" }
      ],
      audience: { "@type": "BusinessAudience", audienceType: "Businesses using Microsoft 365" },
      image: `${SITE}/assets/images/microsoft/microsoft-sharepoint-consultancy-hero.svg`,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "From a New Intranet to a Governance Review",
        itemListElement: [
          offer("Intranet design", "A modern intranet on SharePoint communication sites."),
          offer("Document management", "Libraries organized for finding, sharing and keeping documents."),
          offer("Teams and project sites", "A site structure that keeps teams and projects from sprawling."),
          offer("SharePoint migration", "Content moved from file servers, cloud storage or SharePoint Server.", "/onedrive-sharepoint-file-migration"),
          offer("Permissions and governance", "A review of who can see what, and rules to keep it that way."),
          offer("Lists, forms and workflows", "Everyday processes moved off email and spreadsheets.")
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Microsoft SharePoint Consultancy", item: URL }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage"
    }
  ],
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    tag: "Microsoft SharePoint Consultancy",
    heading: "SharePoint consulting in Dubai\nfor intranets, documents and governance",
    highlightLast: 4,
    description: "If you use Microsoft 365, you already pay for SharePoint. In many companies it is still little more than a shared drive. GS IT designs SharePoint around how your teams work: an intranet people open, document libraries they can search, and permissions you can explain to an auditor.",
    backgroundImage: "/assets/images/microsoft/microsoft-365-banner.jpeg",
    backgroundImageAlt: "Three colleagues working together on Microsoft 365 at a laptop and monitor",
    mobbanner: "/assets/images/microsoft/microsoft-365-mob-banner.jpeg",
    buttons: [
      {
        text: "See our services",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#services"
      },
      {
        text: "Talk to a consultant",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=review&src=Hero%3A+Talk+to+a+consultant"
      }
    ],
    points: [
      {
        value: "Included",
        desc: "in Microsoft 365 business plans"
      },
      {
        value: "6",
        desc: "SharePoint services we deliver"
      },
      {
        value: `${portfolioData.years}+ years`,
        desc: "delivering IT in the UAE"
      }
    ]
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "Why SharePoint",
        heading: "The platform you own,\nset up properly",
        highlightLast: 3,
        subhead: "SharePoint sits behind Teams, OneDrive and Copilot. When it is organized well, everything built on it works better.",
        data: [
          {
            variant: "light",
            big: "One source",
            title: "One version of every document",
            dim: "Libraries and co-authoring",
            dimAsText: true,
            text: [
              "Teams edit the same file in place, with version history, so email attachments and \"final_v3\" copies stop."
            ]
          },
          {
            variant: "light",
            title: "An intranet people open",
            dim: "Communication sites",
            dimAsText: true,
            text: [
              "News, policies, forms and links in one place, on desktop and in the Teams app."
            ]
          },
          {
            variant: "dark",
            title: "Ready for Copilot",
            dim: "Permissions and oversharing",
            dimAsText: true,
            text: [
              "Copilot answers from whatever each user can open.",
              "Tidy SharePoint permissions before rollout keep sensitive files out of answers."
            ]
          }
        ]
      }
    },
    {
      type: "products",
      id: "services",
      data: {
        tag: "Our services",
        heading: "From a new intranet\nto a governance review",
        highlightLast: 4,
        subhead: "Pick one service or combine them. Each starts with a short discovery session.",
        data: [
          {
            id: "intranet",
            icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z\"></path>",
            kicker: "Intranet",
            title: "Intranet design",
            lead: "A modern intranet on SharePoint communication sites.",
            points: [
              "Home page with news, events and quick links",
              "Department and policy sites",
              "Available in the Teams app through Viva Connections",
              "Branded to your company"
            ],
            licence: {
              label: "Licensing",
              text: "Built on your existing Microsoft 365 licenses."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Intranet&src=Product%3A+Intranet+design"
            }
          },
          {
            id: "document-management",
            icon: "<path d=\"M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z\"></path>",
            kicker: "Documents",
            title: "Document management",
            lead: "Libraries organized for finding, sharing and keeping documents.",
            points: [
              "Libraries with metadata in place of deep folder trees",
              "Version history and check-out where needed",
              "Retention and sensitivity labels with Microsoft Purview",
              "Search tuned to your content"
            ],
            licence: {
              label: "Licensing",
              text: "Advanced labeling may need Microsoft 365 E5 or an add-on."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Document+management&src=Product%3A+Document+management"
            }
          },
          {
            id: "teams-sites",
            icon: "<circle cx=\"9\" cy=\"8\" r=\"3.2\"></circle><circle cx=\"17\" cy=\"9.5\" r=\"2.5\"></circle><path d=\"M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7\"></path>",
            kicker: "Collaboration",
            title: "Teams and project sites",
            lead: "A site structure that keeps teams and projects from sprawling.",
            points: [
              "Templates for departments and projects",
              "Naming and lifecycle rules",
              "Guest access rules for clients and partners"
            ],
            licence: {
              label: "Licensing",
              text: "Included in Microsoft 365."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Teams+and+project+sites&src=Product%3A+Teams+and+project+sites"
            }
          },
          {
            id: "migration",
            icon: "<path d=\"M4 7h13l-3-3M20 17H7l3 3\"></path>",
            kicker: "Migration",
            title: "SharePoint migration",
            lead: "Content moved from file servers, cloud storage or SharePoint Server.",
            points: [
              "File servers and NAS",
              "Box, Dropbox and Google Drive",
              "SharePoint Server 2013, 2016 and 2019"
            ],
            licence: {
              label: "Licensing",
              text: "See our file migration service."
            },
            link: {
              text: "Learn more",
              href: "/onedrive-sharepoint-file-migration"
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=SharePoint+migration&src=Product%3A+SharePoint+migration"
            }
          },
          {
            id: "governance",
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            kicker: "Governance",
            title: "Permissions and governance",
            lead: "A review of who can see what, and rules to keep it that way.",
            points: [
              "Sharing and external access settings",
              "Permission clean-up for sensitive sites",
              "Owner responsibilities and access reviews",
              "Copilot oversharing checks with Microsoft Purview"
            ],
            licence: {
              label: "Licensing",
              text: "Some reports need advanced Microsoft licenses."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Permissions+and+governance&src=Product%3A+Permissions+and+governance"
            }
          },
          {
            id: "automation",
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            kicker: "Automation",
            title: "Lists, forms and workflows",
            lead: "Everyday processes moved off email and spreadsheets.",
            points: [
              "Microsoft Lists for trackers and registers",
              "Approvals with Power Automate",
              "Forms connected to lists and libraries"
            ],
            licence: {
              label: "Licensing",
              text: "Standard connectors included in Microsoft 365."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Lists%2C+forms+and+workflows&src=Product%3A+Lists%2C+forms+and+workflows"
            }
          }
        ]
      }
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "Designed with your teams,\nnot just for them",
        highlightLast: 4,
        subhead: "A SharePoint nobody uses is wasted. We build it around how your people already work.",
        data: [
          {
            title: "Discover",
            text: "Workshops with key teams on how they share and find information."
          },
          {
            title: "Design",
            text: "Site structure, libraries, permissions and navigation."
          },
          {
            title: "Build",
            text: "Sites, templates, pages and automation set up and tested."
          },
          {
            title: "Migrate",
            text: "Existing content moved and organised in the new structure."
          },
          {
            title: "Adopt",
            text: "Training for users and site owners, plus support after launch."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Related",
        heading: "SharePoint works\nwith the rest of Microsoft 365",
        highlightLast: 6,
        subhead: "These services often go together with a SharePoint project.",
        data: [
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
            title: "Microsoft Purview",
            description: "Labels, DLP and retention for SharePoint content.",
            link: {
              text: "Learn more",
              href: "/microsoft-purview"
            }
          },
          {
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            title: "Microsoft 365 Copilot",
            description: "AI that works from your SharePoint content.",
            link: {
              text: "Learn more",
              href: "/microsoft-copilot"
            }
          }
        ]
      }
    }
  ],
  faq: {
    tag: "FAQs",
    heading: "SharePoint consulting\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Do we need to buy SharePoint separately?",
        answer: "Usually not. SharePoint Online is included in Microsoft 365 Business Basic, Standard and Premium, and in the enterprise plans. Companies that must stay on-premises can use SharePoint Server Subscription Edition.",
        links: [{ text: "Microsoft 365 Business Basic, Standard and Premium", href: "/microsoft-365-pricing-plans" }]
      },
      {
        question: "What is the difference between SharePoint, OneDrive and Teams?",
        answer: "OneDrive holds each person's own files. SharePoint holds shared team and company content. Teams is where people chat and meet, and each team stores its files in a SharePoint site behind the scenes."
      },
      {
        question: "Can SharePoint replace our file server?",
        answer: "In many cases, yes. Shared folders move to SharePoint sites and Teams, and personal folders to OneDrive. Very large files and some line-of-business application data may need to stay on a server."
      },
      {
        question: "How do we stop Copilot showing sensitive files?",
        answer: "Copilot only shows content a user can already open, so the fix is permissions. We review sharing on sensitive sites, remove broad access, and apply sensitivity labels with Microsoft Purview before Copilot rolls out."
      },
      {
        question: "Do we need developers to build an intranet?",
        answer: "No. Modern SharePoint intranets are built with standard pages, web parts and themes. Custom development is only needed for unusual integrations."
      },
      {
        question: "How long does a SharePoint project take?",
        answer: "It depends on how many sites you need, how much content has to move and how many teams take part. After the discovery workshops, we give you a plan with scope, timeline and quote."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your SharePoint project with a SharePoint consultant",
    highlightLast: 5,
    steps: [
      "Tell us what you want SharePoint to do and how many people will use it.",
      "We review your current setup and recommend the approach and timeline.",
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
        value: "review",
        label: "Consultation",
        title: "Book a SharePoint consultation",
        pickName: "Consultation",
        doneName: "consultation",
        modelField: "service"
      },
      {
        value: "quote",
        label: "Quote",
        title: "Request a SharePoint quote",
        pickName: "Quote",
        doneName: "quote",
        modelField: "service"
      },
      {
        value: "migrate",
        label: "Migration",
        title: "Plan a SharePoint migration",
        pickName: "Migration",
        doneName: "migration",
        modelField: "service"
      }
    ],
    fields: [
      {
        name: "service",
        label: "Service",
        type: "select",
        show: [
          "review",
          "quote",
          "migrate"
        ],
        full: true,
        empty: "Select",
        options: [
          "Intranet",
          "Document management",
          "Teams and project sites",
          "SharePoint migration",
          "Permissions and governance",
          "Lists, forms and workflows",
          "Not sure"
        ]
      },
      {
        name: "users",
        label: "Number of users",
        type: "select",
        show: [
          "review",
          "quote",
          "migrate"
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
        name: "current_setup",
        label: "Where files are today",
        type: "select",
        show: [
          "review",
          "quote",
          "migrate"
        ],
        empty: "Select",
        options: [
          "SharePoint Online",
          "File server or NAS",
          "SharePoint Server",
          "Another cloud service",
          "Not sure"
        ]
      }
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "What you want SharePoint to do, users, current setup",
    page: "microsoft-sharepoint-consultancy",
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
