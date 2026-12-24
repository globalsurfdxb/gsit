import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
// Page content only: meta, OG/Twitter and schema are in ../seo/microsoft-partner-dubai.ts.
import type { MicrosoftPageContent } from "../types";

export const page: MicrosoftPageContent = {
  slug: "microsoft-partner-dubai",
  heroPhoto: true, // full-width photo banner (was a framed product shot)
  heroOverlay: true, // white fade on the left, behind the copy
  heroTabletOverlay: true, // tablets: white fade behind the copy, as on the other Microsoft pages (never the mobile banner on tablet)
  hero: {
    tag: "Microsoft Solutions Partner",
    heading: "Microsoft partner in Dubai\nfor Microsoft 365, security and Azure",
    highlightLast: 6,
    description: "GS IT is a Microsoft Solutions Partner supplying Microsoft 365, Microsoft security and Azure to businesses across the UAE. We license it, move your data across, secure it and support it after go-live. One partner from license to support.",
    backgroundImage: "/assets/images/microsoft/microsoft-partner-dubai-banner.jpeg",
    backgroundImageAlt: "Professional working on a laptop in a bright Dubai office",
    mobbanner: "/assets/images/microsoft/microsoft-partner-dubai-mob-banner.jpeg",
    buttons: [
      {
        text: "Explore products",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#range",
        hideUrl: true
      },
      {
        text: "Get a quote",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=quote&src=Hero%3A+Get+a+quote",
        hideUrl: true
      }
    ],
    points: [
      {
        value: `${portfolioData.years}+ years`,
        desc: "delivering IT in the UAE"
      },
      {
        value: `${portfolioFormatted.clients}+`,
        desc: "clients served"
      },
      {
        value: "150+",
        desc: "in-house specialists"
      },
      {
        value: `${portfolioData.google_score}/5`,
        desc: "Google rating"
      }
    ]
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "Why Microsoft",
        heading: "Microsoft works best\nwhen it runs as one platform",
        highlightLast: 6,
        subhead: "If your team already uses Outlook and Teams, you are partway there. When sign-in, devices and security share one platform, one access policy covers every app.",
        data: [
          {
            variant: "light",
            big: "One sign-in",
            title: "Every app, one account",
            dim: "Microsoft Entra ID",
            dimAsText: true,
            text: [
              "Mail, Teams, files, devices and Azure all use the same Entra ID sign-in, so one access policy covers every app your team opens."
            ]
          },
          {
            variant: "light",
            title: "Security inside the license",
            dim: "Business Premium, E3, E5 and E7",
            dimAsText: true,
            text: [
              "Defender, Intune and Purview come with the higher Microsoft 365 plans. If you are on Business Premium or E3, you may already own protection that is not switched on."
            ]
          },
          {
            variant: "dark",
            title: "Cloud regions in the UAE",
            dim: "Azure UAE North and UAE Central",
            dimAsText: true,
            text: [
              "Azure runs from data center regions in Dubai and Abu Dhabi, so servers and backups can stay in the country.",
              "Disaster recovery can fail over from UAE North to UAE Central, which Microsoft opens to customers on request, without data leaving the UAE."
            ]
          }
        ]
      }
    },
    {
      type: "families",
      id: "range",
      data: {
        tag: "Microsoft products we supply",
        heading: "Microsoft products we supply,\ngrouped by what they do",
        highlightLast: 5,
        subhead: "Productivity, security, cloud and AI. We can set up and support every license we supply.",
        navLabel: "Microsoft product families",
        hideJumpUrls: true, // jump links without an address on hover
        data: [
          {
            id: "m365",
            jumpLabel: "Microsoft 365",
            image: "/assets/images/microsoft/microsoft-365-copilot-excel.jpeg",
            alt: "Microsoft 365 Copilot analyzing data in Excel",
            tag: "Productivity",
            title: "Microsoft 365",
            lead: "Office apps, business email, Teams and file storage, with security and Copilot options on every plan.",
            categories: [
              {
                title: "Business plans",
                text: "Business Basic, Standard and Premium, plus Apps for business, for teams of up to 300 users. Compare plans and pricing.",
                links: [
                  {
                    text: "Compare plans and pricing",
                    href: "/microsoft-365-pricing-plans"
                  }
                ]
              },
              {
                title: "Business with Copilot",
                text: "Business Standard or Premium with Copilot as one license, or Copilot Business as an add-on."
              },
              {
                title: "Enterprise plans",
                text: "Microsoft 365 E3, E5 and E7 for larger or regulated organizations, with or without Teams."
              },
              {
                title: "Frontline plans",
                text: "Microsoft 365 F1 and F3 for shift, retail and field staff on shared or mobile devices."
              },
              {
                title: "Migration and SharePoint",
                text: "Microsoft 365 migration from Google Workspace or Exchange, and SharePoint consulting.",
                links: [
                  {
                    text: "Microsoft 365 migration",
                    href: "/microsoft-365-migration-service"
                  },
                  {
                    text: "SharePoint consulting",
                    href: "/microsoft-sharepoint-consultancy"
                  }
                ]
              }
            ],
            link: {
              text: "Learn more",
              href: "/microsoft-365"
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365&src=Range%3A+Ask+about+Microsoft+365",
              hideUrl: true
            }
          },
          {
            id: "security",
            jumpLabel: "Microsoft security",
            image: "/assets/images/microsoft/microsoft-365-security-devices.jpeg",
            alt: "Microsoft Defender protection on a Windows laptop and a phone",
            tag: "Security",
            title: "Microsoft security",
            lead: "Protection for identities, devices, email and data, run from one Defender portal.",
            categories: [
              {
                title: "Microsoft Defender",
                text: "Endpoint, email, identity and cloud app protection, from Defender for Business to Defender XDR.",
                links: [
                  {
                    text: "Defender for Business to Defender XDR",
                    href: "/microsoft-defender"
                  }
                ]
              },
              {
                title: "Microsoft Entra",
                text: "Entra ID P1 and P2 sign-in security, and Entra Suite for access to private apps without a VPN.",
                links: [
                  {
                    text: "Entra ID P1 and P2",
                    href: "/microsoft-entra"
                  }
                ]
              },
              {
                title: "Microsoft Intune",
                text: "Device management for Windows, Mac, iOS and Android.",
                links: [
                  {
                    text: "Device management",
                    href: "/microsoft-intune"
                  }
                ]
              },
              {
                title: "Purview and Sentinel",
                text: "Data protection and cloud SIEM, with Security Copilot included in Microsoft 365 E5 and E7.",
                links: [
                  {
                    text: "Data protection",
                    href: "/microsoft-purview"
                  },
                  {
                    text: "cloud SIEM",
                    href: "/microsoft-sentinel"
                  }
                ]
              }
            ],
            link: {
              text: "Learn more",
              href: "/microsoft-365-security"
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+security&src=Range%3A+Ask+about+Microsoft+security",
              hideUrl: true
            }
          },
          {
            id: "azure",
            jumpLabel: "Microsoft Azure",
            image: "/assets/images/microsoft/microsoft-azure-cloud-engineer.jpeg",
            alt: "Cloud engineer explaining an Azure architecture diagram on a monitor",
            tag: "Cloud",
            title: "Microsoft Azure",
            lead: "Servers, virtual desktops, backup and disaster recovery, hosted in Azure regions in the UAE.",
            categories: [
              {
                title: "Virtual machines",
                text: "Windows Server and Linux servers in UAE North, sized and reserved to control monthly cost."
              },
              {
                title: "Virtual desktops",
                text: "Azure Virtual Desktop and Windows 365 Cloud PC for secure remote work.",
                links: [
                  {
                    text: "Windows 365 Cloud PC",
                    href: "/microsoft-windows-365-cloud-pc"
                  }
                ]
              },
              {
                title: "Backup and disaster recovery",
                text: "Azure Backup and Site Recovery, with failover from Dubai to UAE Central in Abu Dhabi, available on request."
              },
              {
                title: "Hybrid",
                text: "Azure Arc and Azure Local to manage on-premises servers alongside the cloud."
              }
            ],
            link: {
              text: "Learn more",
              href: "/azure-cloud-solutions"
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+Azure&src=Range%3A+Ask+about+Microsoft+Azure",
              hideUrl: true
            }
          },
          {
            id: "copilot",
            jumpLabel: "Copilot and AI",
            image: "/assets/images/microsoft/microsoft-copilot-icons.jpeg",
            alt: "Microsoft 365 Copilot working across Word, PowerPoint and Outlook",
            tag: "AI",
            title: "Copilot and AI",
            lead: "AI assistance inside the Microsoft 365 apps your team already uses.",
            categories: [
              {
                title: "Microsoft 365 Copilot",
                text: "Drafts, summaries and analysis in Word, Excel, PowerPoint, Outlook and Teams. It only sees files each person can already open."
              },
              {
                title: "Copilot Chat",
                text: "Secure AI chat for work, available to Microsoft 365 users at no extra license cost."
              },
              {
                title: "Agents",
                text: "Copilot Studio agents built around your own processes, governed with Agent 365."
              }
            ],
            link: {
              text: "Learn more",
              href: "/microsoft-copilot"
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+Copilot&src=Range%3A+Ask+about+Copilot+and+AI",
              hideUrl: true
            }
          },
          {
            id: "older",
            jumpLabel: "Older Microsoft software",
            wide: true,
            button: true,
            tag: "Upgrades",
            title: "Still running older Microsoft software?",
            lead: "Several on-premises Microsoft products no longer receive security updates. They keep working, but every new vulnerability stays open. We plan the move to the current version or its cloud replacement.",
            categories: [
              {
                title: "Office 2016 and 2019",
                text: "Support ended 14 October 2025. Replacement: Microsoft 365 Apps."
              },
              {
                title: "Exchange Server 2016 and 2019",
                text: "Support ended 14 October 2025. Replacement: Exchange Online or Exchange Server Subscription Edition."
              },
              {
                title: "Windows 10",
                text: "Support ended 14 October 2025. Replacement: Windows 11, or Extended Security Updates while you plan."
              },
              {
                title: "Windows Server 2016",
                text: "Extended support ends 12 January 2027. Replacement: Windows Server 2025 or Azure."
              }
            ],
            link: {
              text: "Plan an upgrade",
              href: "#enq=migrate&src=Upgrades%3A+Plan+an+upgrade",
              hideUrl: true
            }
          }
        ],
        platforms: {
          strong: "One tenant:",
          text: "users, devices, security and cloud managed from one place.",
          chips: [
            "Microsoft Entra ID",
            "Microsoft 365 admin center",
            "Microsoft Defender portal",
            "Microsoft Intune",
            "Azure portal"
          ]
        }
      }
    },
    {
      type: "services",
      columns: 3,
      data: {
        tag: "Licensing and renewals",
        heading: "The right license for each user,\nreviewed before every renewal",
        highlightLast: 4,
        subhead: "License mixes drift: premium seats stay on users who no longer need them, and new starters miss protection they should have. We match each person to a plan and review the mix before you renew.",
        data: [
          {
            icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"></rect><path d=\"M4 10h16M9 3v4M15 3v4\"></path>",
            title: "Annual or monthly terms",
            description: "Annual subscriptions with monthly or annual billing, or month-to-month where your headcount changes often."
          },
          {
            icon: "<path d=\"M12 4v16M5 8h14M7 8l-3 7h6zM17 8l-3 7h6z\"></path>",
            title: "License right-sizing",
            description: "We compare assigned licenses with real sign-ins and usage, then remove or downgrade unused seats at renewal."
          },
          {
            icon: "<circle cx=\"9\" cy=\"8\" r=\"3.2\"></circle><circle cx=\"17\" cy=\"9.5\" r=\"2.5\"></circle><path d=\"M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7\"></path>",
            title: "Renewals and changes",
            description: "We track every renewal date and add or remove users as your team changes, with leavers removed at renewal."
          }
        ],
        buttons: [
          {
            text: "Get a license quote",
            href: "#enq=quote&src=Licensing%3A+Get+a+licence+quote",
            dark: true,
            hideUrl: true
          },
          {
            text: "Review my licenses",
            href: "#enq=renewal&src=Licensing%3A+Review+my+licences",
            dark: false,
            hideUrl: true
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "What GS IT delivers",
        heading: "From license plan\nto support after go-live",
        highlightLast: 4,
        subhead: "A license alone does not protect anything. The value comes from how the tenant is set up and maintained, and we handle both.",
        data: [
          {
            icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"M20 20l-4-4\"></path>",
            title: "Assessment and license plan",
            description: "We review your users, devices, apps and current subscriptions, then recommend the plan mix and the order to roll it out."
          },
          {
            icon: "<path d=\"M4 7h13l-3-3M20 17H7l3 3\"></path>",
            title: "Migration",
            description: "Mail, calendars and files from Google Workspace, Exchange, IMAP or another tenant, moved outside working hours. How migration works",
            links: [
              {
                text: "How migration works",
                href: "/microsoft-365-migration-service"
              }
            ]
          },
          {
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            title: "Security setup",
            description: "MFA, Conditional Access, Intune device policies and Defender, configured to how your team works."
          },
          {
            icon: "<path d=\"M4 13a8 8 0 0 1 16 0\"></path><rect x=\"2\" y=\"13\" width=\"5\" height=\"7\" rx=\"1.5\"></rect><rect x=\"17\" y=\"13\" width=\"5\" height=\"7\" rx=\"1.5\"></rect>",
            title: "Support after go-live",
            description: "User support, admin changes and license management. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues."
          }
        ]
      }
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "A clear plan\nbefore anything changes",
        highlightLast: 3,
        subhead: "Every step ends with a clear output, from the first review to a documented handover.",
        data: [
          {
            title: "Assess",
            text: "Users, devices, mailboxes, files, current licenses and security gaps."
          },
          {
            title: "Plan",
            text: "License mix, migration approach, security baseline and timeline in one proposal."
          },
          {
            title: "License",
            text: "Microsoft subscriptions set up on your tenant, on the terms you choose."
          },
          {
            title: "Migrate and configure",
            text: "Data moved, devices enrolled, security policies applied and tested."
          },
          {
            title: "Handover and support",
            text: "Documentation, user guidance, monitoring and renewal tracking."
          }
        ]
      }
    },
    {
      type: "why",
      data: {
        tag: "Why GS IT",
        heading: "One partner.\nEvery layer of your IT.",
        highlightLast: 5,
        subhead: "Your Microsoft tenant connects to your firewall, laptops, phones and meeting rooms. We support all of them, so a sign-in problem has one owner instead of three vendors.",
        data: [
          {
            value: "98%",
            title: "Client retention",
            text: "Most clients stay with us after the first project."
          },
          {
            value: "10 min",
            title: "Critical response on AMC",
            text: "Remote response time on critical issues for clients on a GS IT AMC contract."
          },
          {
            value: "150+",
            title: "Specialists in-house",
            text: "Cloud, security, network and AV teams in-house."
          }
        ]
      }
    }
  ],
  faq: {
    tag: "FAQs",
    heading: "Microsoft partner\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is GS IT a Microsoft partner in Dubai?",
        answer: "Yes. GS IT is a Microsoft Solutions Partner in Dubai. We supply Microsoft 365, Microsoft security and Azure subscriptions to UAE businesses, and we plan, migrate, configure and support the environments we deliver.",
        links: [
          { text: "Microsoft 365", href: "/microsoft-365" },
          { text: "Microsoft security", href: "/microsoft-365-security" }
        ]
      },
      {
        question: "Is GS IT a Microsoft Gold Partner?",
        answer: "Microsoft retired its Gold and Silver partner levels in 2022 and replaced them with Solutions Partner designations. GS IT is a Microsoft Solutions Partner, which is how Microsoft recognizes partners today."
      },
      {
        question: "Which Microsoft products does GS IT supply?",
        answer: "Microsoft 365 Business, Enterprise and Frontline plans, Microsoft 365 Copilot, Teams, Microsoft Defender, Entra, Intune, Purview and Sentinel, Security Copilot, and Microsoft Azure, including virtual machines, Azure Virtual Desktop, Windows 365, Azure Backup and Site Recovery.",
        links: [
          { text: "Microsoft 365 Copilot", href: "/microsoft-copilot" },
          { text: "Microsoft Defender", href: "/microsoft-defender" },
          { text: "Entra", href: "/microsoft-entra" },
          { text: "Intune", href: "/microsoft-intune" },
          { text: "Purview", href: "/microsoft-purview" },
          { text: "Sentinel", href: "/microsoft-sentinel" },
          { text: "Security Copilot", href: "/microsoft-copilot-for-security" },
          { text: "Microsoft Azure", href: "/azure-cloud-solutions" },
          { text: "Windows 365", href: "/microsoft-windows-365-cloud-pc" }
        ]
      },
      {
        question: "Which Microsoft 365 plan does our business need?",
        answer: "Up to 300 users, the choice is usually Business Standard or Business Premium. Premium adds Defender for Business, Intune and Entra ID P1, so we recommend it when staff work on laptops and phones outside the office. Above 300 users, Microsoft 365 E3, E5 or E7 apply.",
        links: [{ text: "Business Standard or Business Premium", href: "/microsoft-365-pricing-plans" }]
      },
      {
        question: "Can you take over Microsoft licenses we bought elsewhere?",
        answer: "Yes. We take over the billing and support of existing Microsoft subscriptions, usually at your next renewal date. Users, mailboxes and files stay where they are, so the switch does not affect your team."
      },
      {
        question: "Can you migrate us from Google Workspace or an old Exchange server?",
        answer: "Yes. We migrate mail, calendars, contacts and files from Google Workspace, on-premises Exchange, IMAP mail and other Microsoft 365 tenants. Cutover is planned outside working hours, so your team keeps working.",
        links: [
          { text: "Google Workspace", href: "/gsuite-microsoft365-migration" },
          { text: "on-premises Exchange", href: "/migrate-to-exchange" },
          { text: "other Microsoft 365 tenants", href: "/tenant-to-tenant-migration-services" }
        ]
      },
      {
        question: "Can our Microsoft data stay in the UAE?",
        answer: "Azure lets you place workloads in UAE North in Dubai, or in UAE Central in Abu Dhabi on request. For Microsoft 365, where your data is stored depends on your tenant and Microsoft data residency terms. We confirm the options for your organization during planning."
      },
      {
        question: "Do you support Microsoft tenants you did not set up?",
        answer: "Yes. We audit existing Microsoft 365 and Azure environments, fix security and licensing gaps, and take them into ongoing support."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Microsoft setup\nwith a Microsoft specialist",
    highlightLast: 4,
    steps: [
      "Tell us your users, current setup and what you need.",
      "We review it and recommend the license mix and the plan.",
      "You get a proposal with licenses, scope, timeline and quote."
    ],
    glance: {
      strong: "Microsoft Solutions Partner in Dubai",
      text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. Licensing, migration, security and support from one accountable team.`
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "quote",
        label: "New licenses",
        title: "Request a Microsoft quote",
        pickName: "New licenses",
        doneName: "new licenses",
        modelField: "product_area"
      },
      {
        value: "migrate",
        label: "Migration or upgrade",
        title: "Plan a migration",
        pickName: "Migration or upgrade",
        doneName: "migration or upgrade"
      },
      {
        value: "renewal",
        label: "Renewal or add users",
        title: "Renew or change licenses",
        pickName: "Renewal or add users",
        doneName: "renewal or add users",
        modelField: "product_area"
      },
      {
        value: "review",
        label: "Security review",
        title: "Request a tenant security review",
        pickName: "Security review",
        doneName: "security review",
        modelField: "product_area"
      }
    ],
    fields: [
      {
        name: "product_area",
        label: "Product area",
        type: "select",
        show: [
          "quote",
          "renewal",
          "review"
        ],
        full: true,
        empty: "Not sure yet",
        options: [
          "Microsoft 365",
          "Microsoft security",
          "Microsoft Azure",
          "Microsoft 365 Copilot"
        ]
      },
      {
        name: "users",
        label: "Number of users",
        type: "select",
        show: [
          "quote",
          "migrate",
          "renewal",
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
        name: "current_platform",
        label: "Moving from",
        type: "select",
        show: [
          "migrate"
        ],
        empty: "Select",
        options: [
          "Google Workspace",
          "Exchange Server on-premises",
          "Another Microsoft 365 tenant",
          "IMAP or other email",
          "File server to SharePoint or OneDrive",
          "On-premises servers to Azure"
        ]
      },
      {
        name: "current_plan",
        label: "Current Microsoft plan",
        type: "select",
        show: [
          "renewal",
          "review"
        ],
        empty: "Select",
        options: [
          "Business Basic",
          "Business Standard",
          "Business Premium",
          "Microsoft 365 E3",
          "Microsoft 365 E5",
          "Office 365 E1 or E3",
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
      },
      {
        name: "term",
        label: "Term",
        type: "select",
        show: [
          "quote",
          "renewal"
        ],
        empty: "Not sure yet",
        options: [
          "Annual, billed monthly",
          "Annual, billed yearly",
          "Monthly"
        ]
      }
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Number of users, current email system, devices, deadlines",
    page: "microsoft-partner-dubai",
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
