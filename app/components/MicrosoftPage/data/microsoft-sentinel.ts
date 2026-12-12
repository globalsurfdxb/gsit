import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";

export const page: MicrosoftPageData = {
  slug: "microsoft-sentinel",
  seo: {
    title: "Microsoft Sentinel in Dubai | Cloud SIEM Setup | GS IT",
    description: "Microsoft Sentinel in Dubai: cloud SIEM with log collection, detection and automated response in the Defender portal, set up and tuned by GS IT.",
    ogTitle: "Microsoft Sentinel in Dubai | GS IT",
    ogDescription: "Microsoft Sentinel in Dubai: cloud SIEM with log collection, detection and automated response in the Defender portal, set up and tuned by GS IT.",
    image: "/assets/images/microsoft/microsoft-sentinel-investigation-graph.webp"
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Microsoft Sentinel",
      brand: {
        "@type": "Brand",
        name: "Microsoft"
      },
      category: "Security software",
      description: "Microsoft Sentinel in Dubai: cloud SIEM with log collection, detection and automated response in the Defender portal, set up and tuned by GS IT.",
      url: "https://www.gs-it.ae/microsoft-sentinel",
      image: "https://www.gs-it.ae/images/microsoft/microsoft-sentinel-investigation-graph.webp"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is Azure Sentinel the same as Microsoft Sentinel?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Microsoft renamed Azure Sentinel to Microsoft Sentinel in 2021. It is the same cloud SIEM, now managed from the Microsoft Defender portal."
          }
        },
        {
          "@type": "Question",
          name: "What changes when the Azure portal retires on 31 March 2027?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "After that date, Sentinel is managed only in the Microsoft Defender portal. Your workspace, data and rules carry over, but analysts work from the Defender portal. We plan and test the move with you before the deadline."
          }
        },
        {
          "@type": "Question",
          name: "How is Microsoft Sentinel priced?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sentinel is billed by data. The analytics tier is charged per GB or at a daily commitment, the data lake tier costs less for long-term storage, and some Microsoft sources ingest free. We estimate your cost from your log sources before you start."
          }
        },
        {
          "@type": "Question",
          name: "Can Sentinel collect logs from our firewalls?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Fortinet, Sophos, Cisco, Palo Alto and most other firewalls send logs to Sentinel through Syslog or CEF connectors, so network events sit alongside identity and endpoint data."
          }
        },
        {
          "@type": "Question",
          name: "Can GS IT monitor Sentinel around the clock?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Round-the-clock monitoring and incident response for Sentinel are available on a GS IT managed service plan. Clients on a GS IT AMC contract also get a 10-minute remote response on critical issues."
          }
        },
        {
          "@type": "Question",
          name: "Do we need Defender XDR or E5 to use Sentinel?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Sentinel works in the Defender portal with or without Defender XDR or a Microsoft 365 E5 licence. With Defender XDR, incidents from both products are joined in one queue."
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
          name: "Microsoft Sentinel",
          item: "https://www.gs-it.ae/microsoft-sentinel"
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
        label: "Microsoft Sentinel"
      }
    ],
    tag: "Microsoft partner in Dubai",
    heading: "Microsoft Sentinel in Dubai\ncloud SIEM and security operations",
    highlightLast: 5,
    description: "Microsoft Sentinel collects security logs from Microsoft and third-party systems, finds threats in them and automates the response. It now runs inside the Microsoft Defender portal. GS IT designs the log sources, rules and retention, and keeps the cost under control.",
    backgroundImage: "/assets/images/microsoft/microsoft-sentinel-investigation-graph.webp",
    backgroundImageAlt: "Microsoft Sentinel investigation graph linking users, devices and files in the Defender portal",
    mobbanner: "/assets/images/microsoft/microsoft-sentinel-investigation-graph.webp",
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
        value: "350+",
        desc: "data connectors and solutions"
      },
      {
        value: "2 tiers",
        desc: "analytics and data lake"
      },
      {
        value: "31 Mar 2027",
        desc: "Azure portal management ends"
      }
    ]
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "What Sentinel does",
        heading: "Every log in one place,\nand the threats pulled out",
        highlightLast: 5,
        subhead: "Firewalls, servers, cloud apps and Microsoft 365 all keep their own logs. Sentinel brings them together, so a pattern across systems shows up as one incident.",
        data: [
          {
            variant: "light",
            big: "One queue",
            title: "SIEM and XDR in one portal",
            dim: "Microsoft Defender portal",
            text: [
              "Sentinel incidents and Defender XDR incidents are handled in the same queue, so analysts do not switch between consoles."
            ]
          },
          {
            variant: "light",
            title: "Long retention at lower cost",
            dim: "Sentinel data lake",
            text: [
              "High-volume logs such as firewall and DNS traffic can go to the data lake tier, kept for years and queried when an investigation needs them."
            ]
          },
          {
            variant: "dark",
            title: "Routine response on autopilot",
            dim: "Automation rules and playbooks",
            text: [
              "Steps like enriching an alert, disabling an account or opening a ticket run automatically.",
              "Analysts spend their time on decisions, not copy and paste."
            ]
          }
        ]
      }
    },
    {
      type: "products",
      id: "products",
      data: {
        tag: "Sentinel capabilities",
        heading: "Collect, detect,\ninvestigate and respond",
        highlightLast: 3,
        subhead: "Sentinel covers the full security operations cycle. We set up each part around the systems you actually run.",
        data: [
          {
            id: "sentinel-connectors",
            icon: "<circle cx=\"12\" cy=\"5\" r=\"2.5\"></circle><circle cx=\"5\" cy=\"19\" r=\"2.5\"></circle><circle cx=\"19\" cy=\"19\" r=\"2.5\"></circle><path d=\"M12 7.5v4M12 11.5L5 16.5M12 11.5l7 5\"></path>",
            kicker: "Collect",
            title: "Data connectors",
            lead: "Logs from Microsoft, network and cloud systems in one workspace.",
            points: [
              "Microsoft 365, Entra ID, Defender and Azure",
              "Firewalls such as Fortinet, Sophos and Cisco through Syslog and CEF",
              "AWS and Google Cloud",
              "Custom logs from your own applications"
            ],
            licence: {
              label: "Licensing",
              text: "Billed by the data ingested and retained."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Data+connectors&src=Product%3A+Data+connectors"
            }
          },
          {
            id: "sentinel-detection",
            icon: "<circle cx=\"12\" cy=\"12\" r=\"8\"></circle><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 12l6-4\"></path>",
            kicker: "Detect",
            title: "Analytics and detection",
            lead: "Rules and machine learning that turn raw logs into incidents.",
            points: [
              "Built-in rule templates mapped to MITRE ATT&CK",
              "Scheduled and near-real-time rules",
              "User and entity behaviour analytics",
              "Threat intelligence matching in the Defender portal"
            ],
            licence: {
              label: "Licensing",
              text: "Included with Sentinel."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Analytics+and+detection&src=Product%3A+Analytics+and+detection"
            }
          },
          {
            id: "sentinel-hunting",
            icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"M20 20l-4-4\"></path>",
            kicker: "Investigate",
            title: "Hunting and investigation",
            lead: "Tools for analysts to dig into an incident or search for threats that rules missed.",
            points: [
              "KQL hunting queries across all connected data",
              "Incident graph showing affected users and devices",
              "Notebooks for deeper analysis",
              "Security Copilot summaries and query help"
            ],
            licence: {
              label: "Licensing",
              text: "Included with Sentinel. Security Copilot licensed separately."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Hunting+and+investigation&src=Product%3A+Hunting+and+investigation"
            }
          },
          {
            id: "sentinel-automation",
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            kicker: "Respond",
            title: "Automation and playbooks",
            lead: "Security orchestration that handles repeat steps automatically.",
            points: [
              "Automation rules to assign, tag and close incidents",
              "Logic Apps playbooks for response actions",
              "Ticketing and Teams notifications",
              "Account and device containment through Defender"
            ],
            licence: {
              label: "Licensing",
              text: "Playbook runs billed through Azure Logic Apps."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Automation+and+playbooks&src=Product%3A+Automation+and+playbooks"
            }
          },
          {
            id: "sentinel-data-lake",
            icon: "<ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"></ellipse><path d=\"M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"></path>",
            kicker: "Retain",
            title: "Sentinel data lake",
            lead: "Low-cost, long-term storage for security data, generally available since September 2025.",
            points: [
              "Years of retention for compliance and investigations",
              "KQL queries and notebooks on historical data",
              "Analytics-tier data mirrored to the lake at no extra charge",
              "Direct ingestion for high-volume sources"
            ],
            licence: {
              label: "Licensing",
              text: "Billed by data ingested, stored and queried."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Sentinel+data+lake&src=Product%3A+Sentinel+data+lake"
            }
          }
        ]
      }
    },
    {
      type: "options",
      data: {
        tag: "Pricing model",
        heading: "How Sentinel is billed,\nand how we keep it in check",
        highlightLast: 7,
        subhead: "Sentinel is billed by usage, not per user. We estimate the cost before you start and review it every month.",
        data: [
          {
            kicker: "Analytics tier",
            title: "Pay-as-you-go or commitment",
            text: "Full detection and querying, billed per GB or at a fixed daily commitment."
          },
          {
            kicker: "Data lake tier",
            title: "Long-term storage",
            text: "Low-cost retention for logs you need to keep but rarely query."
          },
          {
            kicker: "Free sources",
            title: "Some Microsoft data at no charge",
            text: "Sources such as Azure activity and Office 365 audit logs ingest free."
          },
          {
            kicker: "GS IT",
            title: "Cost reviewed monthly",
            text: "We check ingestion against your budget and move noisy sources to the right tier."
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
            title: "Scope",
            text: "Log sources, retention needs and the threats that matter most."
          },
          {
            title: "Estimate",
            text: "Daily ingestion and monthly cost, before anything is connected."
          },
          {
            title: "Connect",
            text: "Sources onboarded and detection rules switched on."
          },
          {
            title: "Tune",
            text: "False positives reduced and automation added for repeat alerts."
          },
          {
            title: "Operate",
            text: "Incident handling, rule updates and monthly cost reviews."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Works with",
        heading: "Sentinel works best\nalongside these",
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
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            title: "Microsoft Security Copilot",
            description: "AI agents and assistance across the security stack.",
            link: {
              text: "Learn more",
              href: "/microsoft-copilot-for-security"
            }
          },
          {
            icon: "<circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\"></path>",
            title: "Microsoft Entra",
            description: "Sign-in security, Conditional Access and identity governance.",
            link: {
              text: "Learn more",
              href: "/microsoft-entra"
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
    heading: "Microsoft Sentinel\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is Azure Sentinel the same as Microsoft Sentinel?",
        answer: "Yes. Microsoft renamed Azure Sentinel to Microsoft Sentinel in 2021. It is the same cloud SIEM, now managed from the Microsoft Defender portal."
      },
      {
        question: "What changes when the Azure portal retires on 31 March 2027?",
        answer: "After that date, Sentinel is managed only in the Microsoft Defender portal. Your workspace, data and rules carry over, but analysts work from the Defender portal. We plan and test the move with you before the deadline."
      },
      {
        question: "How is Microsoft Sentinel priced?",
        answer: "Sentinel is billed by data. The analytics tier is charged per GB or at a daily commitment, the data lake tier costs less for long-term storage, and some Microsoft sources ingest free. We estimate your cost from your log sources before you start."
      },
      {
        question: "Can Sentinel collect logs from our firewalls?",
        answer: "Yes. Fortinet, Sophos, Cisco, Palo Alto and most other firewalls send logs to Sentinel through Syslog or CEF connectors, so network events sit alongside identity and endpoint data."
      },
      {
        question: "Can GS IT monitor Sentinel around the clock?",
        answer: "Yes. Round-the-clock monitoring and incident response for Sentinel are available on a GS IT managed service plan. Clients on a GS IT AMC contract also get a 10-minute remote response on critical issues."
      },
      {
        question: "Do we need Defender XDR or E5 to use Sentinel?",
        answer: "No. Sentinel works in the Defender portal with or without Defender XDR or a Microsoft 365 E5 licence. With Defender XDR, incidents from both products are joined in one queue."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Sentinel rollout\nwith a security specialist",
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
        title: "Request a Sentinel review",
        pickName: "Review",
        doneName: "review",
        modelField: "product"
      },
      {
        value: "quote",
        label: "New licences",
        title: "Request a Sentinel quote",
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
        empty: "Microsoft Sentinel",
        options: [
          "Data connectors",
          "Analytics and detection",
          "Hunting and investigation",
          "Automation and playbooks",
          "Sentinel data lake",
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
    page: "microsoft-sentinel",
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
