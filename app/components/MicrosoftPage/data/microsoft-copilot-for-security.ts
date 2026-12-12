import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";

export const page: MicrosoftPageData = {
  slug: "microsoft-copilot-for-security",
  seo: {
    title: "Microsoft Security Copilot in Dubai | AI Security | GS IT",
    description: "Microsoft Security Copilot in Dubai, formerly Copilot for Security: AI agents in Defender, Entra, Intune and Purview, set up and supported by GS IT.",
    ogTitle: "Microsoft Security Copilot in Dubai | GS IT",
    ogDescription: "Microsoft Security Copilot in Dubai, formerly Copilot for Security: AI agents in Defender, Entra, Intune and Purview, set up and supported by GS IT.",
    image: "/assets/images/microsoft/microsoft-security-copilot-defender-portal.webp"
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Microsoft Security Copilot",
      brand: {
        "@type": "Brand",
        name: "Microsoft"
      },
      category: "Security software",
      description: "Microsoft Security Copilot in Dubai, formerly Copilot for Security: AI agents in Defender, Entra, Intune and Purview, set up and supported by GS IT.",
      url: "https://www.gs-it.ae/microsoft-copilot-for-security",
      image: "https://www.gs-it.ae/images/microsoft/microsoft-security-copilot-defender-portal.webp"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is Security Copilot the same as Microsoft 365 Copilot?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Microsoft 365 Copilot works in Word, Excel, Outlook and Teams for everyday work. Security Copilot is built for security and IT teams, inside Defender, Entra, Intune, Purview and Sentinel."
          }
        },
        {
          "@type": "Question",
          name: "Is Security Copilot included in our licence?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "If you have Microsoft 365 E5 or E7, yes, with a monthly capacity allowance based on your licence count. Microsoft is activating it in phases. Other customers buy capacity in Security Compute Units, billed per hour."
          }
        },
        {
          "@type": "Question",
          name: "What is a Security Compute Unit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A Security Compute Unit, or SCU, is the unit of capacity Security Copilot runs on. Each prompt or agent run uses some capacity. You can provision a fixed number of SCUs and allow overage for busy periods."
          }
        },
        {
          "@type": "Question",
          name: "Does Security Copilot replace our security analysts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. It handles the first pass: summarising incidents, triaging alerts and drafting queries. People still decide what to do. Smaller IT teams get more from the same headcount."
          }
        },
        {
          "@type": "Question",
          name: "Was this product called Copilot for Security?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Microsoft launched it as Microsoft Copilot for Security in 2024 and later renamed it Microsoft Security Copilot. The product and licensing carried over."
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
          name: "Microsoft security",
          item: "https://www.gs-it.ae/microsoft-365-security"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Microsoft Security Copilot",
          item: "https://www.gs-it.ae/microsoft-copilot-for-security"
        }
      ]
    }
  ],
  hero: {
    crumbs: [
      {
        label: "GS IT Store"
      },
      {
        label: "Security"
      },
      {
        label: "Microsoft",
        href: "/microsoft-partner-dubai"
      },
      {
        label: "Microsoft security",
        href: "/microsoft-365-security"
      },
      {
        label: "Microsoft Security Copilot"
      }
    ],
    tag: "Microsoft partner in Dubai",
    heading: "Microsoft Security Copilot in Dubai\nAI for security and IT teams",
    highlightLast: 6,
    description: "Microsoft Security Copilot, formerly Copilot for Security, brings AI assistance and agents into Defender, Entra, Intune and Purview. It summarises incidents, writes hunting queries and triages alerts. If you have Microsoft 365 E5 or E7, it is included. GS IT switches it on, connects it to your tools and trains your team to use it.",
    backgroundImage: "/assets/images/microsoft/microsoft-security-copilot-defender-portal.webp",
    backgroundImageAlt: "Security Copilot agents in the Microsoft Defender portal next to the incident queue",
    mobbanner: "/assets/images/microsoft/microsoft-security-copilot-defender-portal.webp",
    buttons: [
      {
        text: "See the products",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#products"
      },
      {
        text: "Request a review",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=review&src=Hero%3A+Request+a+review"
      }
    ],
    points: [
      {
        value: "E5 and E7",
        desc: "include it at no extra cost"
      },
      {
        value: "4",
        desc: "products with built-in agents"
      },
      {
        value: "Hourly",
        desc: "capacity billing for other customers"
      }
    ]
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "What Security Copilot does",
        heading: "Less time on routine triage,\nmore on decisions",
        highlightLast: 3,
        subhead: "Security teams spend hours reading alerts and writing queries. Security Copilot does the first pass, so your analysts start from a summary.",
        data: [
          {
            variant: "light",
            big: "Plain English",
            title: "Incident summaries anyone can read",
            dim: "In Microsoft Defender",
            text: [
              "Copilot reads the alerts, devices and accounts in an incident and writes a summary with recommended next steps."
            ]
          },
          {
            variant: "light",
            title: "Agents that triage for you",
            dim: "Phishing and data security triage",
            text: [
              "Agents review user-reported phishing emails and DLP and insider risk alerts, then flag the ones that need a person."
            ]
          },
          {
            variant: "dark",
            title: "Hunting queries written for you",
            dim: "Natural-language hunting",
            text: [
              "Analysts ask a question in plain English and Copilot writes the KQL hunting query.",
              "The query is ready to run, check and edit."
            ]
          }
        ]
      }
    },
    {
      type: "products",
      id: "products",
      data: {
        tag: "Where it works",
        heading: "Built into the tools\nyour team already uses",
        highlightLast: 4,
        subhead: "Security Copilot runs inside each Microsoft security product and in its own portal for wider investigations.",
        data: [
          {
            id: "copilot-defender",
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path>",
            kicker: "Security operations",
            title: "Security Copilot in Defender",
            lead: "Faster incident handling in the Defender portal.",
            points: [
              "Incident summaries and guided response",
              "Script and file analysis",
              "KQL query generation for hunting",
              "Phishing triage agent for user-reported emails"
            ],
            licence: {
              label: "Licensing",
              text: "Included with Microsoft 365 E5 and E7."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Security+Copilot+in+Defender&src=Product%3A+Security+Copilot+in+Defender"
            }
          },
          {
            id: "copilot-entra",
            icon: "<circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\"></path>",
            kicker: "Identity",
            title: "Security Copilot in Entra",
            lead: "Help investigating risky sign-ins and tightening access policies.",
            points: [
              "Risky user and sign-in summaries",
              "Explanations of why a sign-in was blocked",
              "Conditional Access optimisation agent",
              "Plain-language access questions"
            ],
            licence: {
              label: "Licensing",
              text: "Included with Microsoft 365 E5 and E7."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Security+Copilot+in+Entra&src=Product%3A+Security+Copilot+in+Entra"
            }
          },
          {
            id: "copilot-intune",
            icon: "<rect x=\"3\" y=\"4\" width=\"14\" height=\"10\" rx=\"1.5\"></rect><path d=\"M7 18h6\"></path><rect x=\"17\" y=\"9\" width=\"5\" height=\"11\" rx=\"1.2\"></rect>",
            kicker: "Devices",
            title: "Security Copilot in Intune",
            lead: "Faster troubleshooting and policy work for device administrators.",
            points: [
              "Device troubleshooting summaries",
              "Policy explanations and comparisons",
              "Vulnerability remediation guidance",
              "Questions about your fleet in plain English"
            ],
            licence: {
              label: "Licensing",
              text: "Included with Microsoft 365 E5 and E7."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Security+Copilot+in+Intune&src=Product%3A+Security+Copilot+in+Intune"
            }
          },
          {
            id: "copilot-purview",
            icon: "<path d=\"M7 3h7l5 5v13H7z\"></path><path d=\"M14 3v5h5M10 13h6M10 17h6\"></path>",
            kicker: "Data security",
            title: "Security Copilot in Purview",
            lead: "Triage and investigation help for data security alerts.",
            points: [
              "Data security triage agent for DLP and insider risk alerts",
              "Alert summaries with the files and users involved",
              "Recommendations in Data Security Posture Management",
              "Natural-language search in eDiscovery"
            ],
            licence: {
              label: "Licensing",
              text: "Included with Microsoft 365 E5 and E7."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Security+Copilot+in+Purview&src=Product%3A+Security+Copilot+in+Purview"
            }
          },
          {
            id: "copilot-standalone",
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            kicker: "Investigations",
            title: "Standalone portal and Sentinel",
            lead: "A wider workspace for investigations across products and data sources.",
            points: [
              "Promptbooks for repeat investigations",
              "Microsoft Sentinel data in prompts and summaries",
              "Plugins for third-party security tools",
              "Threat intelligence questions answered in context"
            ],
            licence: {
              label: "Licensing",
              text: "Uses the same capacity as the embedded experiences."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Standalone+portal+and+Sentinel&src=Product%3A+Standalone+portal+and+Sentinel"
            }
          }
        ]
      }
    },
    {
      type: "options",
      data: {
        tag: "Pricing model",
        heading: "How Security Copilot is billed,\nand how we keep it in check",
        highlightLast: 7,
        subhead: "Security Copilot is billed by usage, not per user. We estimate the cost before you start and review it every month.",
        data: [
          {
            kicker: "Microsoft 365 E5 and E7",
            title: "Included capacity",
            text: "A monthly allowance that scales with your licence count. Unused capacity does not roll over."
          },
          {
            kicker: "Other customers",
            title: "Provisioned capacity",
            text: "Security Compute Units billed per hour, with a minimum of one."
          },
          {
            kicker: "Peaks",
            title: "Overage capacity",
            text: "Extra units used only when demand exceeds what is provisioned, up to a limit you set."
          },
          {
            kicker: "GS IT",
            title: "Usage reviewed monthly",
            text: "We track usage on the dashboard and adjust capacity and overage limits."
          }
        ],
        columns: 4,
        buttons: [
          {
            text: "Get a cost estimate",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=quote&src=Billing%3A+Get+a+cost+estimate"
          }
        ]
      }
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "Rolled out in stages\nyour team can absorb",
        highlightLast: 4,
        subhead: "Security changes how people work, so every step is tested on a small group before it reaches everyone. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
        data: [
          {
            title: "Check",
            text: "Eligibility, included capacity and which products you use."
          },
          {
            title: "Set up",
            text: "Roles, access and plugins for your security tools."
          },
          {
            title: "Enable agents",
            text: "Phishing, Conditional Access and data security agents switched on and tested."
          },
          {
            title: "Train",
            text: "Promptbooks and short sessions for your analysts and IT team."
          },
          {
            title: "Review",
            text: "Monthly usage and results, with prompts refined over time."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Works with",
        heading: "Security Copilot works best\nalongside these",
        highlightLast: 2,
        subhead: "Microsoft security products share signals. Each one makes the others more accurate.",
        data: [
          {
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path>",
            title: "Microsoft Defender",
            description: "Threat protection for devices, email, identities and apps.",
            link: {
              text: "Learn more",
              href: "/microsoft-defender"
            }
          },
          {
            icon: "<circle cx=\"12\" cy=\"12\" r=\"8\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 12l6-4\"></path>",
            title: "Microsoft Sentinel",
            description: "Cloud SIEM that correlates logs from every system.",
            link: {
              text: "Learn more",
              href: "/microsoft-sentinel"
            }
          },
          {
            icon: "<path d=\"M7 3h7l5 5v13H7z\"></path><path d=\"M14 3v5h5M10 13h6M10 17h6\"></path>",
            title: "Microsoft Purview",
            description: "Labels, data loss prevention, eDiscovery and audit.",
            link: {
              text: "Learn more",
              href: "/microsoft-purview"
            }
          },
          {
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            title: "All Microsoft security products",
            description: "Compare the full range and what each licence includes.",
            link: {
              text: "Learn more",
              href: "/microsoft-365-security"
            }
          }
        ]
      }
    }
  ],
  faq: {
    tag: "FAQs",
    heading: "Microsoft Security Copilot\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is Security Copilot the same as Microsoft 365 Copilot?",
        answer: "No. Microsoft 365 Copilot works in Word, Excel, Outlook and Teams for everyday work. Security Copilot is built for security and IT teams, inside Defender, Entra, Intune, Purview and Sentinel."
      },
      {
        question: "Is Security Copilot included in our licence?",
        answer: "If you have Microsoft 365 E5 or E7, yes, with a monthly capacity allowance based on your licence count. Microsoft is activating it in phases. Other customers buy capacity in Security Compute Units, billed per hour."
      },
      {
        question: "What is a Security Compute Unit?",
        answer: "A Security Compute Unit, or SCU, is the unit of capacity Security Copilot runs on. Each prompt or agent run uses some capacity. You can provision a fixed number of SCUs and allow overage for busy periods."
      },
      {
        question: "Does Security Copilot replace our security analysts?",
        answer: "No. It handles the first pass: summarising incidents, triaging alerts and drafting queries. People still decide what to do. Smaller IT teams get more from the same headcount."
      },
      {
        question: "Was this product called Copilot for Security?",
        answer: "Yes. Microsoft launched it as Microsoft Copilot for Security in 2024 and later renamed it Microsoft Security Copilot. The product and licensing carried over."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Security Copilot rollout\nwith a security specialist",
    highlightLast: 4,
    steps: [
      "Tell us your users, current plan and what you need.",
      "We review what you own and what is switched on.",
      "You get a plan with licences, scope and quote."
    ],
    note: "Clicked Ask about it on a product? The form is already filled in with what you picked.",
    glance: {
      strong: "Microsoft partner in Dubai",
      text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. See every product on our Microsoft security page.`,
      links: [
        {
          text: "Microsoft security page",
          href: "/microsoft-365-security"
        }
      ]
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "review",
        label: "Review",
        title: "Request a Security Copilot review",
        pickName: "Review",
        doneName: "review",
        modelField: "product"
      },
      {
        value: "quote",
        label: "New licences",
        title: "Request a Security Copilot quote",
        pickName: "New licences",
        doneName: "new licences",
        modelField: "product"
      },
      {
        value: "renewal",
        label: "Renewal or add users",
        title: "Renew or change licences",
        pickName: "Renewal or add users",
        doneName: "renewal or add users",
        modelField: "product"
      }
    ],
    fields: [
      {
        name: "product",
        label: "Product",
        type: "select",
        show: [
          "review",
          "quote",
          "renewal"
        ],
        full: true,
        empty: "Microsoft Security Copilot",
        options: [
          "Security Copilot in Defender",
          "Security Copilot in Entra",
          "Security Copilot in Intune",
          "Security Copilot in Purview",
          "Standalone portal and Sentinel",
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
          "renewal"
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
          "renewal"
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
      },
      {
        name: "renewal_date",
        label: "Next renewal date",
        type: "month",
        show: [
          "renewal"
        ]
      }
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Devices, systems, deadlines, audit requirements",
    page: "microsoft-copilot-for-security",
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
