import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";

export const page: MicrosoftPageData = {
  slug: "microsoft-intune",
  seo: {
    title: "Microsoft Intune in Dubai | Device Management | GS IT",
    description: `Microsoft Intune in Dubai: cloud device management for Windows, Mac, iOS and Android, set up and managed by GS IT for ${portfolioFormatted.clients}+ UAE businesses.`,
    ogTitle: "Microsoft Intune in Dubai | GS IT",
    ogDescription: `Microsoft Intune in Dubai: cloud device management for Windows, Mac, iOS and Android, set up and managed by GS IT for ${portfolioFormatted.clients}+ UAE businesses.`,
    image: "/assets/images/microsoft/microsoft-intune-endpoint-admin.webp"
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Microsoft Intune",
      brand: {
        "@type": "Brand",
        name: "Microsoft"
      },
      category: "Security software",
      description: `Microsoft Intune in Dubai: cloud device management for Windows, Mac, iOS and Android, set up and managed by GS IT for ${portfolioFormatted.clients}+ UAE businesses.`,
      url: "https://www.gs-it.ae/microsoft-intune",
      image: "https://www.gs-it.ae/images/microsoft/microsoft-intune-endpoint-admin.webp"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is Microsoft Intune the same as Microsoft Endpoint Manager?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Endpoint Manager was the umbrella name for Intune and Configuration Manager. Microsoft dropped it in 2022. Intune is the cloud product. Configuration Manager is still a separate on-premises product, and the two can manage the same devices together."
          }
        },
        {
          "@type": "Question",
          name: "Can Intune protect work data on personal phones?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. App protection policies keep company email and files inside managed apps like Outlook and Teams, without enrolling the whole phone. Company data can be wiped from the apps while personal data stays untouched."
          }
        },
        {
          "@type": "Question",
          name: "Do we need a server in the office to use Intune?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Intune runs in Microsoft's cloud and manages devices over the internet, so laptops get policies and updates at home, on site or abroad."
          }
        },
        {
          "@type": "Question",
          name: "Can Intune manage Macs and iPhones?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Intune manages macOS, iOS and iPadOS through Apple Business Manager, alongside Windows, Android and Linux devices, from one console."
          }
        },
        {
          "@type": "Question",
          name: "Which licence includes Intune?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Intune Plan 1 is included in Business Premium, Microsoft 365 E3, E5, F1 and F3. Since July 2026, E3 also includes Remote Help and Advanced Analytics, and E5 includes the full set of advanced Intune capabilities."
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
          name: "Microsoft Intune",
          item: "https://www.gs-it.ae/microsoft-intune"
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
        label: "Microsoft Intune"
      }
    ],
    tag: "Microsoft partner in Dubai",
    heading: "Microsoft Intune in Dubai\ndevice management from the cloud",
    highlightLast: 5,
    description: "Microsoft Intune enrols, configures, secures and updates company laptops and phones from the cloud, with no management server in your office. GS IT sets up Intune, moves your devices onto it and manages them after go-live.",
    backgroundImage: "/assets/images/microsoft/microsoft-intune-endpoint-admin.webp",
    backgroundImageAlt: "IT administrator in front of device management consoles on several screens",
    mobbanner: "/assets/images/microsoft/microsoft-intune-endpoint-admin.webp",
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
        desc: "platforms: Windows, macOS, iOS, Android, Linux"
      },
      {
        value: "Plan 1",
        desc: "in Business Premium, E3 and E5"
      },
      {
        value: "Zero-touch",
        desc: "laptop setup with Windows Autopilot"
      }
    ]
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "What Intune does",
        heading: "Every device managed,\nwherever it is",
        highlightLast: 3,
        subhead: "Laptops and phones now spend more time outside the office than inside it. Intune manages them over the internet, so policies, apps and updates reach every device.",
        data: [
          {
            variant: "light",
            big: "Day one",
            title: "New laptops ready out of the box",
            dim: "Windows Autopilot",
            text: [
              "A new starter signs in on a sealed laptop, and Intune installs apps, settings and security policies automatically. IT does not need to touch the device."
            ]
          },
          {
            variant: "light",
            title: "Work data protected on personal phones",
            dim: "App protection policies",
            text: [
              "Company email and files stay inside managed apps, and can be wiped without touching personal photos or messages."
            ]
          },
          {
            variant: "dark",
            title: "Compliance that controls access",
            dim: "Intune with Conditional Access",
            text: [
              "A device that is not encrypted, updated or protected can be blocked from Microsoft 365 until it is fixed.",
              "Users see what to fix in the Company Portal app."
            ]
          }
        ]
      }
    },
    {
      type: "products",
      id: "products",
      data: {
        tag: "Intune plans and add-ons",
        heading: "Plan 1 for every device,\nadd-ons where you need them",
        highlightLast: 5,
        subhead: "Intune Plan 1 comes with Business Premium and Microsoft 365 E3 and E5. Since July 2026, E3 and E5 also include advanced Intune capabilities that used to be paid add-ons.",
        data: [
          {
            id: "intune-plan-1",
            icon: "<rect x=\"3\" y=\"4\" width=\"14\" height=\"10\" rx=\"1.5\"></rect><path d=\"M7 18h6\"></path><rect x=\"17\" y=\"9\" width=\"5\" height=\"11\" rx=\"1.2\"></rect>",
            kicker: "Foundation",
            title: "Intune Plan 1",
            lead: "Device and app management for every platform your team uses.",
            points: [
              "Windows, macOS, iOS, Android and Linux",
              "Windows Autopilot for zero-touch setup",
              "App deployment, including Microsoft 365 Apps",
              "Compliance policies, update rings and driver management",
              "Co-management with Configuration Manager"
            ],
            licence: {
              label: "Licensing",
              text: "In Business Premium, Microsoft 365 E3, E5, F1 and F3."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Intune+Plan+1&src=Product%3A+Intune+Plan+1"
            }
          },
          {
            id: "intune-remote-help",
            icon: "<path d=\"M4 13a8 8 0 0 1 16 0\"></path><rect x=\"2\" y=\"13\" width=\"5\" height=\"7\" rx=\"1.5\"></rect><rect x=\"17\" y=\"13\" width=\"5\" height=\"7\" rx=\"1.5\"></rect>",
            kicker: "Support",
            title: "Intune Remote Help",
            lead: "Secure remote support for your helpdesk, built into Intune.",
            points: [
              "Screen sharing and control with user consent",
              "Both sides verified through Entra ID",
              "Role-based access for helpdesk staff",
              "Session logs for audit"
            ],
            licence: {
              label: "Licensing",
              text: "In Microsoft 365 E3 and E5, or as an add-on."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Intune+Remote+Help&src=Product%3A+Intune+Remote+Help"
            }
          },
          {
            id: "intune-advanced-analytics",
            icon: "<path d=\"M4 20V4M4 20h16\"></path><path d=\"M8 16v-5M12 16V8M16 16v-3\"></path>",
            kicker: "Insight",
            title: "Advanced Analytics",
            lead: "Fleet-wide insight into device health, performance and battery life.",
            points: [
              "Device query for live answers across devices",
              "Anomaly detection for crashes and slow boots",
              "Battery health reports for laptop replacement planning",
              "Timelines for troubleshooting a single device"
            ],
            licence: {
              label: "Licensing",
              text: "In Microsoft 365 E3 and E5, or as an add-on."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Advanced+Analytics&src=Product%3A+Advanced+Analytics"
            }
          },
          {
            id: "intune-endpoint-privilege-management",
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            kicker: "Least privilege",
            title: "Endpoint Privilege Management",
            lead: "Lets standard users run approved admin tasks, so nobody needs full local admin rights.",
            points: [
              "Elevation rules for approved apps and installers",
              "Support-approved elevation with a request flow",
              "Reports on what users try to elevate",
              "Removes a common route for malware"
            ],
            licence: {
              label: "Licensing",
              text: "In Microsoft 365 E5, or as an add-on."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Endpoint+Privilege+Management&src=Product%3A+Endpoint+Privilege+Management"
            }
          },
          {
            id: "intune-cloud-pki",
            icon: "<path d=\"M7 3h7l5 5v13H7z\"></path><path d=\"M14 3v5h5M10 13h6M10 17h6\"></path>",
            kicker: "Certificates",
            title: "Cloud PKI and Enterprise App Management",
            lead: "Certificates and app packaging without servers to maintain.",
            points: [
              "Cloud PKI certificates for Wi-Fi, VPN and email",
              "No on-premises certificate authority to run",
              "Enterprise App Management catalogue of packaged Windows apps",
              "Automatic app updates from the catalogue"
            ],
            licence: {
              label: "Licensing",
              text: "In Microsoft 365 E5, or as add-ons."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Cloud+PKI+and+Enterprise+App+Management&src=Product%3A+Cloud+PKI+and+Enterprise+App+Management"
            }
          },
          {
            id: "intune-mobility",
            icon: "<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2\"></rect><path d=\"M10 18h4\"></path>",
            kicker: "Mobility",
            title: "Tunnel for MAM and specialty devices",
            lead: "Mobile access and management for devices outside the usual laptop and phone.",
            points: [
              "Per-app VPN on personal phones without full enrolment",
              "Management of specialty devices such as AR and VR headsets",
              "Firmware-over-the-air updates for supported Android devices"
            ],
            licence: {
              label: "Licensing",
              text: "In Microsoft 365 E3 and E5, or as add-ons."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Tunnel+for+MAM+and+specialty+devices&src=Product%3A+Tunnel+for+MAM+and+specialty+devices"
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
        subhead: "Check what you own before buying add-ons. This is how Microsoft packages Intune in the three most common plans.",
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
                "Intune Plan 1",
                "Included",
                "Included",
                "Included"
              ]
            },
            {
              cells: [
                "Remote Help and Advanced Analytics",
                "Add-on",
                "Included",
                "Included"
              ]
            },
            {
              cells: [
                "Tunnel for MAM and specialty devices",
                "Add-on",
                "Included",
                "Included"
              ]
            },
            {
              cells: [
                "Endpoint Privilege Management",
                "Add-on",
                "Add-on",
                "Included"
              ]
            },
            {
              cells: [
                "Cloud PKI and Enterprise App Management",
                "Add-on",
                "Add-on",
                "Included"
              ]
            }
          ],
          note: "E3 and E5 inclusions apply from 1 July 2026. We confirm what your tenant includes before recommending any add-on."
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
            title: "Audit",
            text: "Device count, platforms, ownership and how devices are managed today."
          },
          {
            title: "Design",
            text: "Enrolment methods, compliance rules, apps and update policies."
          },
          {
            title: "Pilot",
            text: "A test group enrolled and checked against everyday work."
          },
          {
            title: "Enrol",
            text: "Devices moved in waves, with Autopilot for new and reset laptops."
          },
          {
            title: "Manage",
            text: "Patching, compliance reports, app updates and helpdesk support."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Works with",
        heading: "Intune works best\nalongside these",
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
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path>",
            title: "Microsoft Defender",
            description: "Threat protection for devices, email, identities and apps.",
            link: {
              text: "Learn more",
              href: "/microsoft-defender"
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
    heading: "Microsoft Intune\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is Microsoft Intune the same as Microsoft Endpoint Manager?",
        answer: "Endpoint Manager was the umbrella name for Intune and Configuration Manager. Microsoft dropped it in 2022. Intune is the cloud product. Configuration Manager is still a separate on-premises product, and the two can manage the same devices together."
      },
      {
        question: "Can Intune protect work data on personal phones?",
        answer: "Yes. App protection policies keep company email and files inside managed apps like Outlook and Teams, without enrolling the whole phone. Company data can be wiped from the apps while personal data stays untouched."
      },
      {
        question: "Do we need a server in the office to use Intune?",
        answer: "No. Intune runs in Microsoft's cloud and manages devices over the internet, so laptops get policies and updates at home, on site or abroad."
      },
      {
        question: "Can Intune manage Macs and iPhones?",
        answer: "Yes. Intune manages macOS, iOS and iPadOS through Apple Business Manager, alongside Windows, Android and Linux devices, from one console."
      },
      {
        question: "Which licence includes Intune?",
        answer: "Intune Plan 1 is included in Business Premium, Microsoft 365 E3, E5, F1 and F3. Since July 2026, E3 also includes Remote Help and Advanced Analytics, and E5 includes the full set of advanced Intune capabilities."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Intune rollout\nwith a security specialist",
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
        title: "Request a Intune review",
        pickName: "Review",
        doneName: "review",
        modelField: "product"
      },
      {
        value: "quote",
        label: "New licences",
        title: "Request a Intune quote",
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
        empty: "Microsoft Intune",
        options: [
          "Intune Plan 1",
          "Intune Remote Help",
          "Advanced Analytics",
          "Endpoint Privilege Management",
          "Cloud PKI and Enterprise App Management",
          "Tunnel for MAM and specialty devices",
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
    page: "microsoft-intune",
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
