import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";

export const page: MicrosoftPageData = {
  slug: "microsoft-windows-365-cloud-pc",
  seo: {
    title: "Windows 365 Cloud PC in Dubai | Setup and Support | GS IT",
    description: "Windows 365 Cloud PC in Dubai: a full Windows desktop streamed to any device. GS IT sizes, sets up, secures and supports Cloud PCs for UAE businesses.",
    ogTitle: "Windows 365 Cloud PC in Dubai | GS IT",
    ogDescription: "Windows 365 Cloud PC in Dubai: a full Windows desktop streamed to any device. GS IT sizes, sets up, secures and supports Cloud PCs for UAE businesses.",
    // Share image: the page's mobile banner
    image: "/assets/images/microsoft/microsoft-windows-365-cloud-pc-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt: "Professional working on a laptop with the same desktop on a tablet"
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Windows 365 Cloud PC",
      brand: {
        "@type": "Brand",
        name: "Microsoft"
      },
      category: "Cloud PC service",
      description: "Windows 365 Cloud PC in Dubai: a full Windows desktop streamed to any device. GS IT sizes, sets up, secures and supports Cloud PCs for UAE businesses.",
      url: "https://www.gs-it.ae/microsoft-windows-365-cloud-pc"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the difference between Windows 365 and Azure Virtual Desktop?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Windows 365 gives each user a personal Cloud PC at a fixed monthly price, with Microsoft running the infrastructure. Azure Virtual Desktop shares session hosts between users and is billed by usage, which suits larger or shift-based teams. We size both against your users before you decide."
          }
        },
        {
          "@type": "Question",
          name: "Should we choose Windows 365 Business or Enterprise?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Business suits companies under 300 users that want simple Cloud PCs with no other licences. Enterprise suits companies that manage devices in Intune, need their own network or hybrid join, or want to choose the Azure region. It needs Windows Enterprise, Intune and Entra ID P1, included in Business Premium, E3 and E5."
          }
        },
        {
          "@type": "Question",
          name: "Can our Cloud PCs be hosted in the UAE?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, with Windows 365 Enterprise and Flex. UAE North is a supported Cloud PC region, and the provisioning policy decides where Cloud PCs are created. With Windows 365 Business, the location follows your billing address."
          }
        },
        {
          "@type": "Question",
          name: "What happened to Windows 365 Frontline?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Microsoft renamed Windows 365 Frontline to Windows 365 Flex in 2026. The product, licensing and features did not change. One licence still covers up to three users in dedicated mode, or a pool of users in shared mode."
          }
        },
        {
          "@type": "Question",
          name: "Is Windows 365 Link available in the UAE?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not yet. Microsoft sells the Windows 365 Link device in 22 countries, and the UAE is not one of them at the moment. Users connect to their Cloud PC from Windows, Mac, iOS and Android devices or a web browser."
          }
        },
        {
          "@type": "Question",
          name: "Do users need a powerful laptop for a Cloud PC?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The Cloud PC does the work, so an older laptop, a thin client or a tablet is enough. A stable internet connection matters more than device power."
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
          name: "Windows 365",
          item: "https://www.gs-it.ae/microsoft-windows-365-cloud-pc"
        }
      ]
    }
  ],
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    
    
    tag: "Microsoft Cloud PC",
    heading: "Windows 365 Cloud PC in Dubai\nyour Windows desktop on any device",
    highlightLast: 6,
    description: "Windows 365 gives each user a personal Windows PC that runs in Microsoft's cloud and streams to a laptop, Mac, tablet or browser. Apps, files and settings stay in the Cloud PC, not on the device. GS IT helps UAE businesses choose the right edition, set up and secure Cloud PCs, and support the people using them.",
    backgroundImage: "/assets/images/microsoft/microsoft-windows-365-cloud-pc-banner.jpeg",
    backgroundImageAlt: "Professional working on a laptop with the same desktop on a tablet",
    mobbanner: "/assets/images/microsoft/microsoft-windows-365-cloud-pc-mob-banner.jpeg",
    buttons: [
      {
        text: "Compare editions",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#editions"
      },
      {
        text: "Plan a Cloud PC setup",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=review&src=Hero%3A+Plan+a+Cloud+PC+setup"
      }
    ],
    points: [
      {
        value: "Any device",
        desc: "Windows, Mac, iOS, Android, browser"
      },
      {
        value: "UAE North",
        desc: "Azure region for Enterprise Cloud PCs"
      },
      {
        value: "Fixed",
        desc: "monthly cost per user"
      }
    ]
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "Why Cloud PCs",
        heading: "The desktop stays put\nwhen the device changes",
        highlightLast: 4,
        subhead: "A lost laptop, a new joiner on day one, a contractor on their own machine. With a Cloud PC, none of these put company data at risk or keep someone waiting for hardware.",
        data: [
          {
            variant: "light",
            big: "Day one",
            title: "New users ready fast",
            dim: "No hardware to ship",
            text: [
              "A new starter or contractor signs in to a ready Cloud PC from any device, with company apps already installed."
            ]
          },
          {
            variant: "light",
            title: "Data off the device",
            dim: "Security by design",
            text: [
              "Files and apps live in the Cloud PC. If a laptop is lost or stolen, the company data is not on it."
            ]
          },
          {
            variant: "dark",
            title: "One cost per user",
            dim: "Predictable billing",
            text: [
              "Each Cloud PC has a fixed monthly price for its size, so you know the cost before you start.",
              "No servers or session hosts for your team to run."
            ]
          }
        ]
      }
    },
    {
      type: "products",
      id: "editions",
      data: {
        tag: "Editions",
        heading: "Choose the edition\nfor each kind of user",
        highlightLast: 5,
        subhead: "Business and Enterprise cover everyday users. Flex covers shift workers, and Reserve covers emergencies.",
        data: [
          {
            id: "windows-365-business",
            icon: "<circle cx=\"9\" cy=\"8\" r=\"3.2\"></circle><circle cx=\"17\" cy=\"9.5\" r=\"2.5\"></circle><path d=\"M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7\"></path>",
            kicker: "Up to 300 users",
            title: "Windows 365 Business",
            lead: "Simple Cloud PCs for smaller companies, with no other licences needed.",
            points: [
              "One personal Cloud PC per user",
              "Set up from the Microsoft 365 admin center",
              "Microsoft Entra joined, on a Microsoft-hosted network",
              "No Windows Enterprise, Intune or Entra ID P1 needed"
            ],
            licence: {
              label: "Licensing",
              text: "Per user, per month. Up to 300 users per tenant."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Windows+365+Business&src=Product%3A+Windows+365+Business"
            }
          },
          {
            id: "windows-365-enterprise",
            icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><path d=\"M8 7.5h.01M8 16.5h.01\"></path>",
            kicker: "Full control",
            title: "Windows 365 Enterprise",
            lead: "Cloud PCs managed in Intune alongside your physical devices.",
            points: [
              "Custom images, policies and app deployment through Intune",
              "Choice of Azure region, including UAE North",
              "Your own Azure network and hybrid join when apps need it",
              "Universal Print and Defender for Endpoint integration"
            ],
            licence: {
              label: "Licensing",
              text: "Per user. Needs Windows Enterprise, Intune and Entra ID P1, included in Business Premium, E3 and E5."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Windows+365+Enterprise&src=Product%3A+Windows+365+Enterprise"
            }
          },
          {
            id: "windows-365-flex",
            icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"></rect><path d=\"M4 10h16M9 3v4M15 3v4\"></path>",
            kicker: "Shift workers",
            title: "Windows 365 Flex",
            lead: "Formerly Windows 365 Frontline. Cloud PCs shared by staff who are not online at the same time.",
            points: [
              "Dedicated mode: one licence covers up to three users, one active at a time",
              "Shared mode: one Cloud PC used by a pool of users in turn",
              "Shared mode also delivers single apps through Windows 365 Cloud Apps",
              "Suits shifts, part-time staff, training rooms and kiosks"
            ],
            licence: {
              label: "Licensing",
              text: "Per licence. Same prerequisites as Enterprise."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Windows+365+Flex&src=Product%3A+Windows+365+Flex"
            }
          },
          {
            id: "windows-365-reserve",
            icon: "<path d=\"M4 12a8 8 0 1 0 2.3-5.6L4 8.7\"></path><path d=\"M4 4v4.7h4.7\"></path><path d=\"M12 8v4l3 2\"></path>",
            kicker: "Business continuity",
            title: "Windows 365 Reserve",
            lead: "A standby Cloud PC for when a laptop fails, is stolen or is hit by ransomware.",
            points: [
              "Pre-configured Cloud PC ready when needed",
              "Up to 10 days of use per user per year",
              "Works from any device, including a borrowed one",
              "Provisioning policies set up in advance"
            ],
            licence: {
              label: "Licensing",
              text: "Annual licence per user. Same prerequisites as Enterprise."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Windows+365+Reserve&src=Product%3A+Windows+365+Reserve"
            }
          }
        ]
      }
    },
    {
      type: "options",
      data: {
        tag: "Business or Enterprise",
        heading: "Business for simplicity,\nEnterprise for control",
        highlightLast: 3,
        subhead: "The difference is on the IT side. Users get the same Windows desktop in both.",
        data: [],
        table: {
          columns: [
            "Capability",
            "Windows 365 Business",
            "Windows 365 Enterprise"
          ],
          rows: [
            {
              cells: [
                "User limit",
                "Up to 300 per tenant",
                "No limit"
              ]
            },
            {
              cells: [
                "Other licences needed",
                "None",
                "Windows Enterprise, Intune, Entra ID P1"
              ]
            },
            {
              cells: [
                "Management",
                "Microsoft 365 admin center",
                "Microsoft Intune"
              ]
            },
            {
              cells: [
                "Network",
                "Microsoft-hosted only",
                "Microsoft-hosted or your own Azure network"
              ]
            },
            {
              cells: [
                "Domain join",
                "Microsoft Entra join",
                "Entra join or hybrid join"
              ]
            },
            {
              cells: [
                "Region choice",
                "Set by your billing address",
                "You choose, including UAE North"
              ]
            },
            {
              cells: [
                "Custom images",
                "Not included",
                "Included"
              ]
            },
            {
              cells: [
                "Universal Print",
                "Not included",
                "Included"
              ]
            }
          ],
          note: "Microsoft updates Windows 365 features often. We confirm what fits your setup during the assessment."
        },
        buttons: [
          {
            text: "Check what we need",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=review&src=Table%3A+Check+what+we+need"
          },
          {
            text: "Get a quote",
            icon: "",
            bgButton: "bg-white",
            dark: false,
            href: "#enq=quote&src=Table%3A+Get+a+quote"
          }
        ]
      }
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "Sized, piloted,\nthen rolled out",
        highlightLast: 3,
        subhead: "A Cloud PC that is too small frustrates users. One that is too big wastes money. We size from real usage before anyone moves. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
        data: [
          {
            title: "Assess",
            text: "Users, apps, file locations and how each role works today."
          },
          {
            title: "Size",
            text: "Cloud PC size per role, edition and region agreed with you."
          },
          {
            title: "Build",
            text: "Images, apps, policies and Conditional Access set up in Intune."
          },
          {
            title: "Pilot",
            text: "A small group works on Cloud PCs and we adjust sizes and apps."
          },
          {
            title: "Support",
            text: "Users onboarded, then ongoing support and monthly reviews."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Good fits",
        heading: "Where Cloud PCs\nmake the most sense",
        highlightLast: 4,
        subhead: "Windows 365 works best for these situations. For large shared desktops billed by usage, Azure Virtual Desktop is often cheaper.",
        data: [
          {
            icon: "<circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\"></path>",
            title: "Contractors",
            description: "Company apps and data on a personal laptop, kept separate and removable."
          },
          {
            icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z\"></path>",
            title: "Remote and travelling staff",
            description: "The same desktop from home, the office or abroad."
          },
          {
            icon: "<circle cx=\"9\" cy=\"8\" r=\"3.2\"></circle><circle cx=\"17\" cy=\"9.5\" r=\"2.5\"></circle><path d=\"M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7\"></path>",
            title: "New joiners",
            description: "A ready desktop on day one, before the laptop arrives."
          },
          {
            icon: "<path d=\"M4 12a8 8 0 1 0 2.3-5.6L4 8.7\"></path><path d=\"M4 4v4.7h4.7\"></path><path d=\"M12 8v4l3 2\"></path>",
            title: "Business continuity",
            description: "Work continues on any device when a laptop fails."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Works with",
        heading: "Cloud PCs work best\nwith these alongside",
        highlightLast: 3,
        subhead: "Windows 365 sits on Microsoft's identity and device management. These services complete the setup.",
        data: [
          {
            icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"></rect><path d=\"M8 20h8M12 16v4\"></path>",
            title: "Azure Virtual Desktop",
            description: "Shared, multi-session desktops billed by usage.",
            // link: {
            //   text: "Learn more",
            //   href: "/desktop-as-a-service"
            // }
          },
          {
            icon: "<rect x=\"3\" y=\"4\" width=\"14\" height=\"10\" rx=\"1.5\"></rect><path d=\"M7 18h6\"></path><rect x=\"17\" y=\"9\" width=\"5\" height=\"11\" rx=\"1.2\"></rect>",
            title: "Microsoft Intune",
            description: "Manage Cloud PCs and physical devices in one place.",
            link: {
              text: "Learn more",
              href: "/microsoft-intune"
            }
          },
          {
            icon: "<circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\"></path>",
            title: "Microsoft Entra",
            description: "Conditional Access and MFA for every Cloud PC sign-in.",
            link: {
              text: "Learn more",
              href: "/microsoft-entra"
            }
          },
          {
            icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"></rect><path d=\"M8 7.5h.01M8 16.5h.01\"></path>",
            title: "Microsoft Azure",
            description: "Cloud hosting, backup and disaster recovery.",
            link: {
              text: "Learn more",
              href: "/azure-cloud-solutions"
            }
          }
        ]
      }
    }
  ],
  faq: {
    tag: "FAQs",
    heading: "Windows 365 Cloud PC\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "What is the difference between Windows 365 and Azure Virtual Desktop?",
        answer: "Windows 365 gives each user a personal Cloud PC at a fixed monthly price, with Microsoft running the infrastructure. Azure Virtual Desktop shares session hosts between users and is billed by usage, which suits larger or shift-based teams. We size both against your users before you decide."
      },
      {
        question: "Should we choose Windows 365 Business or Enterprise?",
        answer: "Business suits companies under 300 users that want simple Cloud PCs with no other licences. Enterprise suits companies that manage devices in Intune, need their own network or hybrid join, or want to choose the Azure region. It needs Windows Enterprise, Intune and Entra ID P1, included in Business Premium, E3 and E5."
      },
      {
        question: "Can our Cloud PCs be hosted in the UAE?",
        answer: "Yes, with Windows 365 Enterprise and Flex. UAE North is a supported Cloud PC region, and the provisioning policy decides where Cloud PCs are created. With Windows 365 Business, the location follows your billing address."
      },
      {
        question: "What happened to Windows 365 Frontline?",
        answer: "Microsoft renamed Windows 365 Frontline to Windows 365 Flex in 2026. The product, licensing and features did not change. One licence still covers up to three users in dedicated mode, or a pool of users in shared mode."
      },
      {
        question: "Is Windows 365 Link available in the UAE?",
        answer: "Not yet. Microsoft sells the Windows 365 Link device in 22 countries, and the UAE is not one of them at the moment. Users connect to their Cloud PC from Windows, Mac, iOS and Android devices or a web browser."
      },
      {
        question: "Do users need a powerful laptop for a Cloud PC?",
        answer: "No. The Cloud PC does the work, so an older laptop, a thin client or a tablet is enough. A stable internet connection matters more than device power."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Windows 365 setup\nwith a Microsoft specialist",
    highlightLast: 4,
    steps: [
      "Tell us who will use it and what plan you have now.",
      "We check what you own and what needs fixing first.",
      "You get a plan with licences, scope and quote."
    ],
    note: "Clicked Ask about it on an option? The form is already filled in with what you picked.",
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
        label: "Assessment",
        title: "Request a Windows 365 assessment",
        pickName: "Assessment",
        doneName: "assessment",
        modelField: "product"
      },
      {
        value: "quote",
        label: "Licences",
        title: "Request a Windows 365 quote",
        pickName: "Licences",
        doneName: "licences",
        modelField: "product"
      },
      {
        value: "trial",
        label: "Pilot",
        title: "Plan a Windows 365 pilot",
        pickName: "Pilot",
        doneName: "pilot",
        modelField: "product"
      }
    ],
    fields: [
      {
        name: "product",
        label: "Edition",
        type: "select",
        show: [
          "review",
          "quote",
          "trial"
        ],
        full: true,
        empty: "Select",
        options: [
          "Windows 365 Business",
          "Windows 365 Enterprise",
          "Windows 365 Flex",
          "Windows 365 Reserve",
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
          "trial"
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
          "trial"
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
    messagePlaceholder: "Who will use Cloud PCs, apps they need, current devices",
    page: "microsoft-windows-365-cloud-pc",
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
