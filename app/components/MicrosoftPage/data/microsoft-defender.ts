import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";

export const page: MicrosoftPageData = {
  slug: "microsoft-defender",
  seo: {
    title: "Microsoft Defender in Dubai | Endpoint Security | GS IT",
    description: `Microsoft Defender in Dubai for laptops, servers, email and identities. Licensed, deployed and supported by GS IT for ${portfolioFormatted.clients}+ UAE businesses.`,
    ogTitle: "Microsoft Defender in Dubai | GS IT",
    ogDescription: `Microsoft Defender in Dubai for laptops, servers, email and identities. Licensed, deployed and supported by GS IT for ${portfolioFormatted.clients}+ UAE businesses.`,
    image: "/assets/images/microsoft/microsoft-defender-portal.webp"
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Microsoft Defender",
      brand: {
        "@type": "Brand",
        name: "Microsoft"
      },
      category: "Security software",
      description: `Microsoft Defender in Dubai for laptops, servers, email and identities. Licensed, deployed and supported by GS IT for ${portfolioFormatted.clients}+ UAE businesses.`,
      url: "https://www.gs-it.ae/microsoft-defender",
      image: "https://www.gs-it.ae/images/microsoft/microsoft-defender-portal.webp"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Can Microsoft Defender replace our current antivirus?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Usually yes, on Business Premium or Microsoft 365 E3 or E5. Defender covers antivirus, detection and response on Windows, Mac and mobile. We run it alongside your current tool during the pilot, then remove the old agent so the two do not conflict."
          }
        },
        {
          "@type": "Question",
          name: "What is the difference between Defender for Business and Defender for Endpoint?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Defender for Business is built for companies up to 300 users, with simpler setup and detection and response included. Defender for Endpoint is the enterprise version, with Plan 1 in Microsoft 365 E3 and Plan 2, including threat hunting, in E5."
          }
        },
        {
          "@type": "Question",
          name: "What is Microsoft Defender XDR?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Defender XDR is the platform that joins signals from Defender for Endpoint, Office 365, Identity and Cloud Apps into single incidents in the Defender portal. It was previously called Microsoft 365 Defender."
          }
        },
        {
          "@type": "Question",
          name: "Does Defender protect servers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Windows and Linux servers are protected through Defender for Servers in Defender for Cloud, or through the Defender for Business servers add-on for smaller companies. Servers on-premises connect through Azure Arc."
          }
        },
        {
          "@type": "Question",
          name: "Can GS IT monitor our Defender alerts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We configure alerting and respond to critical issues for clients on a GS IT AMC contract, with a 10-minute remote response. Round-the-clock monitoring of your Microsoft security alerts is available on a GS IT managed service plan."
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
          name: "Microsoft Defender",
          item: "https://www.gs-it.ae/microsoft-defender"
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
        label: "Microsoft Defender"
      }
    ],
    tag: "Microsoft partner in Dubai",
    heading: "Microsoft Defender in Dubai\nfor devices, email and identities",
    highlightLast: 5,
    description: "Microsoft Defender protects laptops, servers, phones, email, user accounts and cloud apps, and joins what it finds into one incident in the Defender portal. GS IT licenses it, deploys it and tunes it to your environment.",
    backgroundImage: "/assets/images/microsoft/microsoft-defender-portal.webp",
    backgroundImageAlt: "Microsoft Defender portal showing Secure Score, device compliance and devices at risk",
    mobbanner: "/assets/images/microsoft/microsoft-defender-portal.webp",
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
        value: "5",
        desc: "platforms: Windows, Mac, Linux, iOS, Android"
      },
      {
        value: "1 portal",
        desc: "for alerts from every Defender product"
      },
      {
        value: "10 min",
        desc: "critical response on GS IT AMC"
      }
    ]
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "What Defender does",
        heading: "One attack,\none incident",
        highlightLast: 2,
        subhead: "Attacks rarely stay in one place. A phishing email leads to a device, then to an account. Defender follows the whole chain, so your team sees it as one story.",
        data: [
          {
            variant: "light",
            big: "1 incident",
            title: "Alerts joined automatically",
            dim: "Defender XDR",
            text: [
              "The phishing email, the device that opened it and the account that signed in afterwards appear as one incident, with a full timeline."
            ]
          },
          {
            variant: "light",
            title: "Attacks stopped in progress",
            dim: "Automatic attack disruption",
            text: [
              "Defender XDR can contain a compromised device or user account automatically, which limits how far ransomware spreads before anyone logs in."
            ]
          },
          {
            variant: "dark",
            title: "Threat intelligence built in",
            dim: "Threat analytics",
            text: [
              "Microsoft's threat reports now sit inside the Defender portal.",
              "The standalone Defender Threat Intelligence product was retired in August 2026, and its content moved into Defender XDR."
            ]
          }
        ]
      }
    },
    {
      type: "products",
      id: "products",
      data: {
        tag: "Defender products",
        heading: "Protection for each\nplace an attack starts",
        highlightLast: 4,
        subhead: "Start with the products your licence already includes, then add the ones that close your biggest gaps.",
        data: [
          {
            id: "defender-for-business",
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            kicker: "Under 300 users",
            title: "Defender for Business",
            lead: "Enterprise-grade endpoint protection built for smaller IT teams.",
            points: [
              "Next-generation antivirus and endpoint detection and response",
              "Automated investigation and remediation",
              "Vulnerability management for Windows and Mac",
              "Guided setup for teams without a security specialist",
              "Server protection with the Defender for Business servers add-on"
            ],
            licence: {
              label: "Licensing",
              text: "In Business Premium, or per user. Up to 300 users."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Defender+for+Business&src=Product%3A+Defender+for+Business"
            }
          },
          {
            id: "defender-for-endpoint",
            icon: "<rect x=\"3\" y=\"4\" width=\"14\" height=\"10\" rx=\"1.5\"></rect><path d=\"M7 18h6\"></path><rect x=\"17\" y=\"9\" width=\"5\" height=\"11\" rx=\"1.2\"></rect>",
            kicker: "Enterprise endpoints",
            title: "Defender for Endpoint",
            lead: "Endpoint protection and response for larger organisations, in two plans.",
            points: [
              "Plan 1: antivirus, attack surface reduction and device control",
              "Plan 2: endpoint detection and response and threat hunting",
              "Windows, macOS, Linux, iOS and Android",
              "Servers covered through Defender for Servers"
            ],
            licence: {
              label: "Licensing",
              text: "P1 in Microsoft 365 E3, P2 in E5, or per user."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Defender+for+Endpoint&src=Product%3A+Defender+for+Endpoint"
            }
          },
          {
            id: "defender-for-office-365",
            icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect><path d=\"M3 7l9 6 9-6\"></path>",
            kicker: "Email and collaboration",
            title: "Defender for Office 365",
            lead: "Protection against phishing, unsafe links and malicious attachments in email, Teams and Office files.",
            points: [
              "Safe Links and Safe Attachments",
              "Anti-phishing with impersonation protection",
              "Plan 2 adds Threat Explorer and automated investigation",
              "Plan 2 adds attack simulation training for staff"
            ],
            licence: {
              label: "Licensing",
              text: "P1 in Business Premium and Microsoft 365 E3, P2 in E5."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Defender+for+Office+365&src=Product%3A+Defender+for+Office+365"
            }
          },
          {
            id: "defender-for-identity",
            icon: "<circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\"></path>",
            kicker: "Identity threats",
            title: "Defender for Identity",
            lead: "Watches your on-premises Active Directory for the moves attackers make after they get in.",
            points: [
              "Sensors on domain controllers and AD FS servers",
              "Detects reconnaissance, lateral movement and credential theft",
              "Identity posture recommendations",
              "Signals feed Entra ID Protection and Defender XDR"
            ],
            licence: {
              label: "Licensing",
              text: "In Microsoft 365 E5, or as an add-on."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Defender+for+Identity&src=Product%3A+Defender+for+Identity"
            }
          },
          {
            id: "defender-for-cloud-apps",
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            kicker: "SaaS apps",
            title: "Defender for Cloud Apps",
            lead: "Finds the cloud apps your staff use and controls what data goes into them.",
            points: [
              "Discovers unsanctioned SaaS and AI apps",
              "Session controls through Conditional Access",
              "App governance for OAuth apps connected to Microsoft 365",
              "Policies for risky downloads and sharing"
            ],
            licence: {
              label: "Licensing",
              text: "In Microsoft 365 E5, or as an add-on."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Defender+for+Cloud+Apps&src=Product%3A+Defender+for+Cloud+Apps"
            }
          },
          {
            id: "defender-for-cloud",
            icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><path d=\"M8 7.5h.01M8 16.5h.01\"></path>",
            kicker: "Cloud workloads",
            title: "Defender for Cloud",
            lead: "Security posture and threat protection for servers, storage, databases and containers.",
            points: [
              "Posture management across Azure, AWS and Google Cloud",
              "Defender for Servers, Storage, SQL and Containers",
              "On-premises servers through Azure Arc",
              "Recommendations ranked by risk"
            ],
            licence: {
              label: "Licensing",
              text: "Billed per protected resource through Azure."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Defender+for+Cloud&src=Product%3A+Defender+for+Cloud"
            }
          }
        ]
      }
    },
    {
      type: "options",
      data: {
        tag: "Licensing",
        heading: "What your Microsoft 365 plan\nalready includes",
        highlightLast: 2,
        subhead: "Check what you own before buying add-ons. This is how Microsoft packages Defender in the three most common plans.",
        data: [],
        table: {
          columns: [
            "Capability",
            "Business Premium",
            "Microsoft 365 E3",
            "Microsoft 365 E5"
          ],
          rows: [
            {
              cells: [
                "Endpoint protection",
                "Defender for Business",
                "Defender for Endpoint P1",
                "Defender for Endpoint P2"
              ]
            },
            {
              cells: [
                "Email protection",
                "Defender for Office 365 P1",
                "Defender for Office 365 P1",
                "Defender for Office 365 P2"
              ]
            },
            {
              cells: [
                "On-premises identity",
                "Add-on",
                "Add-on",
                "Defender for Identity"
              ]
            },
            {
              cells: [
                "SaaS app control",
                "Add-on",
                "Add-on",
                "Defender for Cloud Apps"
              ]
            }
          ],
          note: "Microsoft changes plan contents from time to time. We confirm what your tenant includes during the security review."
        },
        buttons: [
          {
            text: "Check what we own",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=review&src=Licensing%3A+Check+what+we+own"
          },
          {
            text: "Get a quote",
            icon: "",
            bgButton: "bg-white",
            dark: false,
            href: "#enq=quote&src=Licensing%3A+Get+a+quote"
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
            title: "Review",
            text: "Current antivirus, device coverage and the Defender features you already own."
          },
          {
            title: "Plan",
            text: "Onboarding method, policies and which old tools Defender replaces."
          },
          {
            title: "Pilot",
            text: "A test group onboarded through Intune, with policies in audit mode first."
          },
          {
            title: "Switch over",
            text: "Defender made primary and the old antivirus removed to avoid conflicts."
          },
          {
            title: "Support",
            text: "Alert response, policy tuning and monthly reporting."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Works with",
        heading: "Defender works best\nalongside these",
        highlightLast: 2,
        subhead: "Microsoft security products share signals. Each one makes the others more accurate.",
        data: [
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
            icon: "<rect x=\"3\" y=\"4\" width=\"14\" height=\"10\" rx=\"1.5\"></rect><path d=\"M7 18h6\"></path><rect x=\"17\" y=\"9\" width=\"5\" height=\"11\" rx=\"1.2\"></rect>",
            title: "Microsoft Intune",
            description: "Cloud device management for Windows, Mac, iOS and Android.",
            link: {
              text: "Learn more",
              href: "/microsoft-intune"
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
    heading: "Microsoft Defender\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Can Microsoft Defender replace our current antivirus?",
        answer: "Usually yes, on Business Premium or Microsoft 365 E3 or E5. Defender covers antivirus, detection and response on Windows, Mac and mobile. We run it alongside your current tool during the pilot, then remove the old agent so the two do not conflict."
      },
      {
        question: "What is the difference between Defender for Business and Defender for Endpoint?",
        answer: "Defender for Business is built for companies up to 300 users, with simpler setup and detection and response included. Defender for Endpoint is the enterprise version, with Plan 1 in Microsoft 365 E3 and Plan 2, including threat hunting, in E5."
      },
      {
        question: "What is Microsoft Defender XDR?",
        answer: "Defender XDR is the platform that joins signals from Defender for Endpoint, Office 365, Identity and Cloud Apps into single incidents in the Defender portal. It was previously called Microsoft 365 Defender."
      },
      {
        question: "Does Defender protect servers?",
        answer: "Yes. Windows and Linux servers are protected through Defender for Servers in Defender for Cloud, or through the Defender for Business servers add-on for smaller companies. Servers on-premises connect through Azure Arc."
      },
      {
        question: "Can GS IT monitor our Defender alerts?",
        answer: "Yes. We configure alerting and respond to critical issues for clients on a GS IT AMC contract, with a 10-minute remote response. Round-the-clock monitoring of your Microsoft security alerts is available on a GS IT managed service plan."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Defender rollout\nwith a security specialist",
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
        title: "Request a Defender review",
        pickName: "Review",
        doneName: "review",
        modelField: "product"
      },
      {
        value: "quote",
        label: "New licences",
        title: "Request a Defender quote",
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
        empty: "Microsoft Defender",
        options: [
          "Defender for Business",
          "Defender for Endpoint",
          "Defender for Office 365",
          "Defender for Identity",
          "Defender for Cloud Apps",
          "Defender for Cloud",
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
    page: "microsoft-defender",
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
