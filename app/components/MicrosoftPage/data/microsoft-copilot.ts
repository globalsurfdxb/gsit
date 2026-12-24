import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema from the SEO handoff. The ProfessionalService block is printed by the shared layout (common/BusinessJsonLd.tsx). The
// WebPage / Service image is the share image (mobile banner), added in app/(user)/microsoft-copilot/page.tsx
const URL = "https://www.gs-it.ae/microsoft-copilot";
const areaServed = [
  { "@type": "City", name: "Dubai" },
  { "@type": "Country", name: "United Arab Emirates" }
];
const offer = (name: string, description: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description, brand: { "@type": "Brand", name: "Microsoft" } }
});

export const page: MicrosoftPageData = {
  slug: "microsoft-copilot",
  seo: {
    title: "Microsoft 365 Copilot in Dubai | Licensing & Setup | GS IT",
    description: "GS IT offers Microsoft 365 Copilot in Dubai, including licensing, data readiness, secure deployment and user training to boost productivity. Get a quote.",
    ogTitle: "Microsoft 365 Copilot in Dubai, Set Up Safely | GS IT",
    ogDescription: "Choose the right Copilot license, fix oversharing before rollout and train your team. GS IT runs Microsoft 365 Copilot readiness checks and pilots in Dubai.",
    // Share image: replaced in page.tsx by the mobile banner (its real size, type and the banner alt)
    image: "/assets/images/microsoft/microsoft-copilot-mob-banner.jpeg"
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Microsoft 365 Copilot in Dubai | Setup and Rollout | GS IT",
      description: `Microsoft 365 Copilot in Dubai: licenses, data readiness and rollout for your team. GS IT checks permissions first, then trains users. ${portfolioFormatted.clients}+ UAE clients.`,
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://www.gs-it.ae/#website",
        url: "https://www.gs-it.ae/",
        name: "GS IT",
        publisher: businessRef
      },
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      publisher: businessRef
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Microsoft 365 Copilot Setup and Rollout in Dubai",
      serviceType: "Microsoft 365 Copilot licensing, data readiness and adoption",
      category: "Microsoft 365 services",
      url: URL,
      description: "GS IT helps businesses in Dubai and across the UAE choose the right Copilot license, fix file permissions before Copilot can see them, and train teams so the licenses get used.",
      provider: businessRef,
      areaServed,
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Businesses using Microsoft 365"
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Copilot options",
        itemListElement: [
          offer("Microsoft 365 Copilot Chat", "Secure AI chat for every user with an eligible Microsoft 365 plan, at no extra cost."),
          offer("Copilot for business plans", "Full Copilot for companies on Microsoft 365 Business plans."),
          offer("Microsoft 365 Copilot", "The full Copilot license for organizations on Microsoft 365 E3 or E5."),
          offer("Microsoft 365 E7", "Microsoft 365 E5 with Copilot, Entra Suite and Agent 365 in one license.")
        ]
      },
      isRelatedTo: [
        { "@type": "Service", name: "SharePoint consulting", url: "https://www.gs-it.ae/microsoft-sharepoint-consultancy" },
        { "@type": "Service", name: "Microsoft Purview", url: "https://www.gs-it.ae/microsoft-purview" },
        { "@type": "Service", name: "Microsoft Security Copilot", url: "https://www.gs-it.ae/microsoft-copilot-for-security" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      isPartOf: { "@id": `${URL}#webpage` }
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
          name: "Microsoft 365 Copilot",
          item: "https://www.gs-it.ae/microsoft-copilot"
        }
      ]
    }
  ],
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  heroOverlay: true, // white fade on the left, behind the copy
  heroOverlayHideFrom: 1715, // no fade from 3xl (1715px) up, where the photo leaves room for the copy
  hero: {
    tag: "Microsoft Copilot AI · Dubai & UAE",
    heading: "Microsoft 365 Copilot in Dubai,\nSet Up for Secure Daily Use",
    highlightLast: 6,
    description: "Microsoft 365 Copilot works inside Word, Excel, PowerPoint, Outlook and Teams, using your mail, files and meetings to draft, summarize and analyze. GS IT helps businesses across the UAE choose the right Copilot license, secure sensitive files before rollout, and train teams to use Copilot effectively.",
    backgroundImage: "/assets/images/microsoft/microsoft-copilot-banner.jpeg",
    backgroundImageAlt: "Professional drafting a document with an AI side panel on a laptop",
    mobbanner: "/assets/images/microsoft/microsoft-copilot-mob-banner.jpeg",
    buttons: [
      {
        text: "Compare Copilot options",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#options",
        hideUrl: true
      },
      {
        text: "Request a readiness check",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=review&src=Hero%3A+Request+a+readiness+check",
        hideUrl: true
      }
    ],
    points: [
      {
        value: `${portfolioData.years}+ years`,
        desc: "Serving UAE businesses"
      },
      {
        value: `${portfolioFormatted.clients}+`,
        desc: "UAE clients"
      },
      {
        value: "Copilot Chat",
        desc: "Included in eligible Microsoft 365 plans"
      }
    ]
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "What Copilot does",
        heading: "Less time on drafts,\nmore on decisions",
        highlightLast: 3,
        subhead: "Copilot prepares first drafts, summaries and initial data analysis, giving your team more time to review and decide.",
        data: [
          {
            variant: "light",
            big: "In the Apps",
            title: "You Already Use",
            dim: "Word, Excel, PowerPoint, Outlook & Teams",
            text: [
              "Draft a proposal from last month's notes, summarize a long email thread, or get the action points from a Teams meeting you missed."
            ]
          },
          {
            variant: "light",
            title: "Grounded in Your Work",
            dim: "Mail, Files, Meetings & Chats",
            text: [
              "With a Copilot license, answers draw on the company content each user already has permission to open."
            ]
          },
          {
            variant: "dark",
            title: "Agents for Deeper Work",
            dim: "Including Researcher & Analyst",
            text: [
              "Researcher works through multi-step questions across your files and the web. Analyst turns raw data into charts and findings.",
              "Both come with the Copilot license."
            ]
          }
        ]
      }
    },
    {
      type: "products",
      id: "options",
      data: {
        tag: "Copilot options",
        heading: "Licensing Choices\nfor Different Roles",
        highlightLast: 3,
        subhead: "Combining Copilot Chat with full Copilot licenses gives departments a suitable level of AI support and helps control subscription costs.",
        data: [
          {
            id: "copilot-chat",
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            kicker: "Included",
            title: "Microsoft 365 Copilot Chat",
            lead: "Secure AI chat for every user with an eligible Microsoft 365 plan, at no extra cost.",
            points: [
              "Web-grounded answers with enterprise data protection",
              "Works in Outlook, with Word, Excel and PowerPoint access depending on tenant size",
              "Available in the Microsoft 365 Copilot app, Outlook and Edge",
              "Custom agents on pay-as-you-go billing through Azure"
            ],
            licence: {
              label: "Licensing",
              text: "No extra license. Agents that use company data are metered."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+Copilot+Chat&src=Product%3A+Microsoft+365+Copilot+Chat",
              hideUrl: true
            }
          },
          {
            id: "copilot-business",
            icon: "<circle cx=\"9\" cy=\"8\" r=\"3.2\"></circle><circle cx=\"17\" cy=\"9.5\" r=\"2.5\"></circle><path d=\"M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7\"></path>",
            kicker: "Up to 300 users",
            title: "Copilot for Business Plans",
            lead: "Full Copilot for companies on Microsoft 365 Business plans.",
            points: [
              "Copilot Business as an add-on to Basic, Standard or Premium",
              "Also available as Business Standard or Business Premium with Copilot",
              "Copilot in Word, Excel, PowerPoint, Outlook and Teams",
              "Up to 300 Copilot seats per tenant"
            ],
            licence: {
              label: "Licensing",
              text: "Per user, on Business plans."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Copilot+for+Business+Plans&src=Product%3A+Copilot+for+Business+Plans",
              hideUrl: true
            }
          },
          {
            id: "microsoft-365-copilot",
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            kicker: "Enterprise",
            title: "Microsoft 365 Copilot",
            lead: "The full Copilot license for eligible Microsoft 365 plans, including E3 and E5.",
            points: [
              "Copilot in Word, Excel, PowerPoint, Outlook and Teams, including meetings",
              "Grounded in mail, files, meetings and chats",
              "Researcher and Analyst agents",
              "SharePoint Advanced Management included, to find and fix oversharing"
            ],
            licence: {
              label: "Licensing",
              text: "Per user, added to an eligible Microsoft 365 plan."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+Copilot&src=Product%3A+Microsoft+365+Copilot",
              hideUrl: true
            }
          },
          {
            id: "microsoft-365-e7",
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            kicker: "All in one",
            title: "Microsoft 365 E7",
            lead: "Microsoft 365 E5 with Copilot, Entra Suite and Agent 365 in one license.",
            points: [
              "Everything in Microsoft 365 E5",
              "Microsoft 365 Copilot for every licensed user",
              "Agent 365 to manage and secure AI agents",
              "Security Copilot included, with a monthly capacity allowance"
            ],
            licence: {
              label: "Licensing",
              text: "Per user. For organizations that want Copilot company-wide."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+E7&src=Product%3A+Microsoft+365+E7",
              hideUrl: true
            }
          }
        ]
      }
    },
    {
      type: "options",
      data: {
        tag: "Chat or full Copilot",
        heading: "What the Copilot license\nadds to Copilot Chat",
        highlightLast: 4,
        subhead: "Copilot Chat relies mostly on web information, while the full license also uses your company's emails, files and meetings to give more relevant answers.",
        data: [],
        table: {
          columns: [
            "Capability",
            "Copilot Chat",
            "Copilot license"
          ],
          rows: [
            {
              cells: [
                "Cost",
                "Included with eligible plans",
                "Per user add-on"
              ]
            },
            {
              cells: [
                "Web-grounded AI chat",
                "Included",
                "Included"
              ]
            },
            {
              cells: [
                "Enterprise data protection",
                "Included",
                "Included"
              ]
            },
            {
              cells: [
                "Answers from your mail, files and meetings",
                "Limited to Outlook mail and calendar, plus files the user uploads or opens where supported",
                "Included, within each user's permissions"
              ]
            },
            {
              cells: [
                "Copilot in Teams meetings",
                "Not included",
                "Included"
              ]
            },
            {
              cells: [
                "Researcher and Analyst agents",
                "Not included",
                "Included"
              ]
            },
            {
              cells: [
                "Agents that use company data",
                "Pay-as-you-go",
                "Included"
              ]
            },
            {
              cells: [
                "SharePoint Advanced Management",
                "Not included",
                "Included"
              ]
            }
          ],
          note: "Microsoft changes Copilot features and packaging often. We confirm what your tenant includes during the readiness check."
        },
        buttons: [
          {
            text: "Book a readiness check",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=review&src=Table%3A+Check+what+we+need",
            hideUrl: true
          },
          {
            text: "Get a quote",
            icon: "",
            bgButton: "bg-white",
            dark: false,
            href: "#enq=quote&src=Table%3A+Get+a+quote",
            hideUrl: true
          }
        ]
      }
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "A Secure Rollout,\nStarting with Permissions",
        highlightLast: 3,
        subhead: "Copilot follows the file access your employees already have, which makes permissions the first priority. Correcting them early helps keep confidential documents, such as salary records, limited to authorized staff.",
        data: [
          {
            title: "Readiness Check",
            text: "We review licenses, apps, SharePoint and OneDrive sharing."
          },
          {
            title: "Fix Oversharing",
            text: "Our team corrects site permissions and closes public links."
          },
          {
            title: "Pilot",
            text: "Frequent users test Copilot for a few weeks with training."
          },
          {
            title: "Roll Out",
            text: "Pilot results show which roles need additional licenses."
          },
          {
            title: "Adopt",
            text: "Role-based training and monthly reports support daily use."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Business Readiness",
        heading: "What we check\nbefore Copilot goes live",
        highlightLast: 4,
        subhead: "Early preparation lowers business risk and gives employees a more reliable Copilot experience.",
        data: [
          {
            icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"M20 20l-4-4\"></path>",
            title: "External Access",
            description: "Removing unused guest accounts limits outside access to company files."
          },
          {
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            title: "Sensitive Content",
            description: "Purview labels protect contracts, HR records and confidential finance files."
          },
          {
            icon: "<path d=\"M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z\"></path>",
            title: "Stale Content",
            description: "Archiving old sites and duplicates keeps answers based on current files."
          },
          {
            icon: "<path d=\"M4 20V4M4 20h16\"></path><path d=\"M8 16v-5M12 16V8M16 16v-3\"></path>",
            title: "License Fit",
            description: "Matching licenses to job roles avoids paying for seats that go unused."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Works with",
        heading: "Services That Strengthen\nYour Microsoft 365 Setup",
        highlightLast: 4,
        subhead: "Copilot depends on organized files, clear permissions and the right licenses. These Microsoft services help prepare and protect that environment.",
        data: [
          {
            icon: "<path d=\"M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z\"></path>",
            title: "SharePoint Consulting",
            description: "Organize sites and permissions so Copilot finds the right files.",
            link: {
              text: "Learn more",
              href: "/microsoft-sharepoint-consultancy"
            }
          },
          {
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            title: "Microsoft Purview",
            description: "Labels and data loss prevention for Copilot prompts and responses.",
            link: {
              text: "Learn more",
              href: "/microsoft-purview"
            }
          },
          {
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            title: "Microsoft 365 Plans & Pricing",
            description: "See which plans include Copilot or qualify for it.",
            link: {
              text: "Learn more",
              href: "/microsoft-365-pricing-plans"
            }
          },
          {
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path>",
            title: "Microsoft Security Copilot",
            description: "A separate product: AI for your security team.",
            link: {
              text: "Learn more",
              href: "/microsoft-copilot-for-security"
            }
          }
        ]
      }
    }
  ],
  faq: {
    tag: "FAQs",
    heading: "Microsoft 365 Copilot\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "What is the difference between Copilot Chat and Microsoft 365 Copilot?",
        answer: "Copilot Chat is included with eligible Microsoft 365 plans and answers mainly from the web, with in-app access depending on tenant size. The Microsoft 365 Copilot license adds answers grounded in your mail, files, meetings and chats, Copilot in Teams meetings, and the Researcher and Analyst agents."
      },
      {
        question: "Which Microsoft 365 plans can use Copilot?",
        answer: "Copilot Chat works with eligible Microsoft 365 business and enterprise plans. The full Copilot license is added to plans such as Business Standard, Business Premium, Microsoft 365 E3 and E5. Business plans can also buy Copilot Business, and Microsoft 365 E7 includes Copilot."
      },
      {
        question: "Can Copilot see files a user is not allowed to open?",
        answer: "No. Copilot only uses content the signed-in user already has permission to open. That is why permissions matter: if a sensitive file is shared too widely, Copilot can surface it to anyone it is shared with. We find and fix this before rollout."
      },
      {
        question: "Is our data used to train Microsoft's AI models?",
        answer: "No. Copilot Chat and Microsoft 365 Copilot run under enterprise data protection. Prompts and responses stay within the Microsoft 365 service boundary and are not used to train the foundation models. Web searches are handled separately through Bing."
      },
      {
        question: "Can Copilot data be processed inside the UAE?",
        answer: "Microsoft has announced UAE processing for qualified organizations, hosted in its Dubai and Abu Dhabi data centers. GS IT confirms eligibility and current availability for your tenant before deployment."
      },
      {
        question: "Is Microsoft 365 Copilot the same as Security Copilot?",
        answer: "No. Microsoft 365 Copilot helps everyone with documents, email and meetings. Security Copilot helps security teams investigate threats in Defender, Entra, Intune and Purview, and is included with Microsoft 365 E5 and E7 with a monthly capacity allowance.",
        links: [
          { text: "Defender", href: "/microsoft-defender" },
          { text: "Entra", href: "/microsoft-entra" },
          { text: "Intune", href: "/microsoft-intune" }
        ]
      },
      {
        question: "Is Microsoft 365 Copilot suitable for small businesses?",
        answer: "Yes. Businesses with up to 300 users can start with the included Copilot Chat, then add Copilot Business to Business Basic, Standard or Premium for the roles that will use it most. GS IT reviews your plan and permissions before a small rollout begins."
      },
      {
        question: "Can Copilot work with our third-party business apps?",
        answer: "Yes, through Copilot connectors and agents, which bring content from other business systems into Copilot within the permissions you set. GS IT confirms which connectors suit your systems before setup."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Copilot rollout\nwith a Microsoft 365 specialist",
    highlightLast: 5,
    steps: [
      "Tell us who will use it and what plan you have now.",
      "We check what you own and what needs fixing first.",
      "You get a plan with licenses, scope and quote."
    ],
    glance: {
      strong: "Microsoft partner in Dubai",
      text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. See every plan on our Microsoft 365 page.`,
      links: [
        {
          text: "Microsoft 365 page",
          href: "/microsoft-365"
        }
      ]
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "review",
        label: "Readiness check",
        title: "Request a Copilot readiness check",
        pickName: "Readiness check",
        doneName: "readiness check",
        modelField: "product"
      },
      {
        value: "quote",
        label: "Licenses",
        title: "Request a Copilot quote",
        pickName: "Licenses",
        doneName: "licenses",
        modelField: "product"
      },
      {
        value: "training",
        label: "Training",
        title: "Request Copilot training",
        pickName: "Training",
        doneName: "training",
        modelField: "product"
      }
    ],
    fields: [
      {
        name: "product",
        label: "Copilot option",
        type: "select",
        show: [
          "review",
          "quote",
          "training"
        ],
        full: true,
        empty: "Select",
        options: [
          "Microsoft 365 Copilot Chat",
          "Copilot for Business Plans",
          "Microsoft 365 Copilot",
          "Microsoft 365 E7",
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
          "training"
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
        name: "current_plan",
        label: "Current Microsoft 365 plan",
        type: "select",
        show: [
          "review",
          "quote",
          "training"
        ],
        empty: "Select",
        options: [
          "Business Basic",
          "Business Standard",
          "Business Premium",
          "Microsoft 365 E3",
          "Microsoft 365 E5",
          "Microsoft 365 E7",
          "Mixed or not sure"
        ]
      }
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Roles that will use Copilot, current plan, data concerns",
    page: "microsoft-copilot",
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
