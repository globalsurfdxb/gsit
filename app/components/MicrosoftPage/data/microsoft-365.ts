import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/microsoft-365`;
const offer = (name: string, description: string, id: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description, url: `${URL}#${id}` }
});

export const page: MicrosoftPageData = {
  slug: "microsoft-365",
  seo: {
    title: "Microsoft 365 in Dubai | Licensing, Setup & Support | GS IT",
    description: "Microsoft 365 is a complete solution that creates a seamless work environment, accessible anytime and on any device. Get free expert consulting in Dubai.",
    ogTitle: "Microsoft 365 for Dubai Businesses, Licensed by GS IT",
    ogDescription: "Match each user to the right Microsoft 365 plan. GS IT licenses, sets up and supports Business, Enterprise and Frontline for teams across the UAE.",
    // Share image: app/(user)/microsoft-365/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/microsoft-365-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt: "Three colleagues working together on Microsoft 365 at a laptop and monitor"
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/microsoft-365/page.tsx.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  // primaryImageOfPage and the Service image are set from the banner in page.tsx.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Microsoft 365 in Dubai | Licensing, Setup & Support | GS IT",
      description: "Microsoft 365 (formerly Office 365) licensing in Dubai: the right plan for each user, tenant setup and ongoing support from GS IT. Get a quote.",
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
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Microsoft 365 Business Basic",
            url: "https://www.gs-it.ae/microsoft-365#business-basic"
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Microsoft 365 Business Standard",
            url: "https://www.gs-it.ae/microsoft-365#business-standard"
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Microsoft 365 Business Premium",
            url: "https://www.gs-it.ae/microsoft-365#business-premium"
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Microsoft 365 Copilot for business plans",
            url: "https://www.gs-it.ae/microsoft-365#copilot-business"
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "Microsoft 365 E3 and E5",
            url: "https://www.gs-it.ae/microsoft-365#e3-e5"
          },
          {
            "@type": "ListItem",
            position: 6,
            name: "Microsoft 365 E7",
            url: "https://www.gs-it.ae/microsoft-365#e7"
          },
          {
            "@type": "ListItem",
            position: 7,
            name: "Microsoft 365 F1 and F3",
            url: "https://www.gs-it.ae/microsoft-365#frontline"
          },
          {
            "@type": "ListItem",
            position: 8,
            name: "Standalone apps and add-ons",
            url: "https://www.gs-it.ae/microsoft-365#add-ons"
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Microsoft 365 Licensing and Support in Dubai",
      serviceType: "Microsoft 365 licensing, setup and support",
      category: "Microsoft 365 licensing",
      url: URL,
      description: "Business, enterprise and frontline Microsoft 365 plans for UAE teams, matched to how each person works. GS IT licenses them, moves your mail and files across, and supports your users after go-live.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" }
      ],
      audience: { "@type": "BusinessAudience", audienceType: "UAE businesses adopting or renewing Microsoft 365" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Every Current Plan, from One Partner",
        itemListElement: [
          offer("Microsoft 365 Business Basic", "Business email, Teams and cloud storage with web and mobile Office apps, for staff who work mainly in the browser.", "business-basic"),
          offer("Microsoft 365 Business Standard", "Everything in Business Basic, plus the full desktop Office apps on every device your team uses.", "business-standard"),
          offer("Microsoft 365 Business Premium", "Everything in Business Standard, plus the security and device management a business needs once staff work outside the office.", "business-premium"),
          offer("Microsoft 365 Copilot for business plans", "Copilot inside the apps your team already uses, at a price built for companies under 300 users.", "copilot-business"),
          offer("Microsoft 365 E3 and E5", "Enterprise plans for organizations over 300 users, or smaller teams with heavier compliance needs.", "e3-e5"),
          offer("Microsoft 365 E7", "Microsoft's top suite for companies rolling out AI across the business.", "e7"),
          offer("Microsoft 365 F1 and F3", "Lower-cost plans for shift, retail, site and field staff who share devices or work from a phone.", "frontline"),
          offer("Standalone apps and add-ons", "Single products for users who need one tool, not a full suite.", "add-ons")
        ]
      }
    },
    {
      // Questions and answers follow the visible FAQ (withVisibleFaq)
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
        }
      ]
    }
  ],
  heroPhoto: true, // full-width photo banner (was a framed product shot)
  heroOverlay: true, // white fade on the left, behind the copy
  heroTabletOverlay: true, // tablets: white fade behind the copy, so the text does not run over the people
  hero: {
    tag: "Microsoft 365 Products & Licensing",
    heading: "Microsoft 365 in Dubai:\nplans, licensing and setup",
    highlightLast: 4,
    description: "Business, enterprise and frontline Microsoft 365 plans for UAE teams, matched to how each person works. GS IT licenses them, moves your mail and files across, and supports your users after go-live.",
    backgroundImage: "/assets/images/microsoft/microsoft-365-banner.jpeg",
    backgroundImageAlt: "Three colleagues working together on Microsoft 365 at a laptop and monitor",
    mobbanner: "/assets/images/microsoft/microsoft-365-mob-banner.jpeg",
    buttons: [
      {
        text: "Compare plans",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#plans",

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
        value: "Up to 300",
        desc: "users in total across Business plans"
      },
      {
        value: "1 TB",
        desc: "OneDrive storage per user on most plans"
      },
      {
        value: "Per user",
        desc: "mix plans across your team"
      }
    ]
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "Why Microsoft 365",
        heading: "Email, files and meetings\nin one subscription",
        highlightLast: 3,
        subhead: "If you pay separate vendors for email, file sharing, meetings and security, Microsoft 365 brings them under one sign-in and one bill. The right plan covers the security too.",
        data: [
          {
            variant: "light",
            big: "Per user",
            title: "Pay for how each person works",
            dim: "Plans mix in one tenant",
            dimAsText: true, // h3 holds the title only; the dim line sits under it as plain text
            text: [
              "A finance manager, a sales rep and a warehouse supervisor rarely need the same plan. Assign each user the plan that fits, and stop paying for features nobody opens."
            ]
          },
          {
            variant: "light",
            title: "Security that comes with the plan",
            dim: "Business Premium, E3, E5",
            dimAsText: true,
            text: [
              "Phishing protection, device management and conditional sign-in come inside the higher plans. Switched on and tuned, they can replace separate antivirus, device management and email filtering tools."
            ]
          },
          {
            variant: "dark",
            title: "AI when you are ready",
            dim: "Copilot Chat and Microsoft 365 Copilot",
            dimAsText: true,
            text: [
              "Every user gets Copilot Chat for secure AI chat at work.",
              "Add Microsoft 365 Copilot for the teams that will use it most, and expand once the results are clear."
            ]
          }
        ]
      }
    },
    {
      type: "ways",
      data: {
        tag: "Choosing a plan",
        heading: "Start with team size\nand where people work",
        highlightLast: 4,
        subhead: "Two questions settle most decisions: how many users you have, and whether they work on company laptops and phones outside the office.",
        data: [
          {
            kicker: "Under 300 users",
            title: "Office-based teams",
            text: "Desktop apps, email and Teams, with devices that stay on the office network.",
            points: [
              "Business Standard",
              "Business Basic for browser-only users"
            ]
          },
          {
            kicker: "Under 300 users",
            title: "Hybrid and mobile teams",
            text: "Staff on laptops and phones at home, on site or traveling, handling client data.",
            points: [
              "Business Premium",
              "Add Copilot for heavy users"
            ]
          },
          {
            dark: true,
            kicker: "Over 300 users",
            title: "Enterprise and regulated",
            text: "Larger headcount, audit requirements, or a security team that needs advanced tools.",
            points: [
              "Microsoft 365 E3 or E5",
              "E7 for company-wide Copilot"
            ]
          }
        ]
      }
    },
    {
      type: "products",
      id: "plans",
      data: {
        tag: "Microsoft 365 plans",
        heading: "Every current plan,\nfrom one partner",
        highlightLast: 3,
        subhead: "Current Microsoft 365 plans only, grouped by who they suit. We quote against your user mix, so prices depend on the plans and terms you choose.",
        data: [
          {
            id: "business-basic",
            icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect><path d=\"M3 7l9 6 9-6\"></path>",
            kicker: "Business",
            title: "Microsoft 365 Business Basic",
            lead: "Business email, Teams and cloud storage with web and mobile Office apps, for staff who work mainly in the browser.",
            points: [
              "Exchange business email on your own domain",
              "Teams chat, meetings and calling",
              "Word, Excel and PowerPoint on the web and on mobile",
              "1 TB of OneDrive storage per user, plus SharePoint",
              "Copilot Chat for secure AI chat at work"
            ],
            licence: {
              label: "Licensing",
              text: "Per user, up to 300 users. Annual or monthly terms."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+Business+Basic&src=Product%3A+Microsoft+365+Business+Basic",

              hideUrl: true
            }
          },
          {
            id: "business-standard",
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            kicker: "Business",
            title: "Microsoft 365 Business Standard",
            lead: "Everything in Business Basic, plus the full desktop Office apps on every device your team uses.",
            points: [
              "Desktop Word, Excel, PowerPoint and Outlook for Windows and Mac",
              "Install on up to 5 PCs or Macs, 5 tablets and 5 phones per user",
              "Webinars with attendee registration in Teams",
              "Clipchamp and Microsoft Loop for content and shared workspaces",
              "Also sold as Business Standard with Copilot"
            ],
            licence: {
              label: "Licensing",
              text: "Per user, up to 300 users. Annual or monthly terms."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+Business+Standard&src=Product%3A+Microsoft+365+Business+Standard",

              hideUrl: true
            }
          },
          {
            id: "business-premium",
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            kicker: "Business",
            title: "Microsoft 365 Business Premium",
            lead: "Everything in Business Standard, plus the security and device management a business needs once staff work outside the office.",
            points: [
              "Microsoft Defender for Business on laptops and phones",
              "Defender for Office 365 Plan 1 against phishing and unsafe links",
              "Intune to enroll, configure and wipe company devices",
              "Entra ID P1 with Conditional Access and MFA",
              "Purview Information Protection sensitivity labels",
              "Also sold as Business Premium with Copilot"
            ],
            licence: {
              label: "Licensing",
              text: "Per user, up to 300 users. Annual or monthly terms."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+Business+Premium&src=Product%3A+Microsoft+365+Business+Premium",

              hideUrl: true
            }
          },
          {
            id: "copilot-business",
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            kicker: "AI",
            title: "Microsoft 365 Copilot for business plans",
            lead: "Copilot inside the apps your team already uses, at a price built for companies under 300 users.",
            points: [
              "Copilot in Word, Excel, PowerPoint, Outlook and Teams",
              "Works from your mail, files and meetings, within each user's existing permissions",
              "Business Standard with Copilot or Business Premium with Copilot as one license",
              "Copilot Business as an add-on to Basic, Standard or Premium",
              "Up to 300 Copilot seats per tenant"
            ],
            licence: {
              label: "Licensing",
              text: "Per user. Larger organizations use Microsoft 365 Copilot."
            },
            link: {
              text: "Learn more",
              href: "/microsoft-copilot"
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+Copilot&src=Product%3A+Microsoft+365+Copilot+for+business+plans",

              hideUrl: true
            }
          },
          {
            id: "e3-e5",
            icon: "<circle cx=\"9\" cy=\"8\" r=\"3.2\"></circle><circle cx=\"17\" cy=\"9.5\" r=\"2.5\"></circle><path d=\"M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7\"></path>",
            kicker: "Enterprise",
            title: "Microsoft 365 E3 and E5",
            lead: "Enterprise plans for organizations over 300 users, or smaller teams with heavier compliance needs.",
            points: [
              "E3: desktop apps, Intune, Entra ID P1, Defender for Endpoint P1 and Defender for Office 365 P1",
              "E3 now includes select Intune Suite capabilities, such as Remote Help",
              "E5: Defender XDR, Entra ID P2, advanced Purview, Teams Phone and Power BI Pro",
              "E5 includes Security Copilot and the full Intune Suite capabilities",
              "Available with or without Teams"
            ],
            licence: {
              label: "Licensing",
              text: "Per user, no seat cap. Annual or monthly terms."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+E3+or+E5&src=Product%3A+Microsoft+365+E3+and+E5",

              hideUrl: true
            }
          },
          {
            id: "e7",
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            kicker: "Enterprise",
            title: "Microsoft 365 E7",
            lead: "Microsoft's top suite for companies rolling out AI across the business, launched in May 2026.",
            points: [
              "Everything in Microsoft 365 E5",
              "Microsoft 365 Copilot for every licensed user",
              "Entra Suite, including Private Access and Internet Access",
              "Agent 365 to govern, monitor and secure AI agents"
            ],
            licence: {
              label: "Licensing",
              text: "Per user. Best fit for E5 customers already buying Copilot."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+E7&src=Product%3A+Microsoft+365+E7",

              hideUrl: true
            }
          },
          {
            id: "frontline",
            icon: "<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2\"></rect><path d=\"M10 18h4\"></path>",
            kicker: "Frontline",
            title: "Microsoft 365 F1 and F3",
            lead: "Lower-cost plans for shift, retail, site and field staff who share devices or work from a phone.",
            points: [
              "F3: Teams, a 2 GB mailbox and web and mobile Office apps",
              "F1: Teams and SharePoint for staff who do not need a mailbox",
              "Intune and Entra ID P1 for shared and personal devices",
              "Shifts, Walkie Talkie and task publishing in Teams"
            ],
            licence: {
              label: "Licensing",
              text: "Per user. Mix with Business or Enterprise plans in the same tenant."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+F1+or+F3&src=Product%3A+Microsoft+365+F1+and+F3",

              hideUrl: true
            }
          },
          {
            id: "add-ons",
            icon: "<path d=\"M3 7l9-4 9 4-9 4z\"></path><path d=\"M3 7v10l9 4 9-4V7M12 11v10\"></path>",
            kicker: "Add-ons",
            title: "Standalone apps and add-ons",
            lead: "Single products for users who need one tool, not a full suite.",
            points: [
              "Microsoft 365 Apps for business, desktop apps without email",
              "Microsoft Teams Enterprise and Teams Phone",
              "Exchange Online plans for email only",
              "Visio, Project and Power BI",
              "Extra storage and archiving"
            ],
            licence: {
              label: "Licensing",
              text: "Per user, added to any plan."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+365+add-ons&src=Product%3A+Standalone+apps+and+add-ons",

              hideUrl: true
            }
          }
        ],
        note: "Need a Windows desktop on any device as well? See Windows 365 Cloud PC.",
        noteLinks: [
          {
            text: "Windows 365 Cloud PC",
            href: "/microsoft-windows-365-cloud-pc"
          }
        ],
        buttons: [
          {
            text: "Compare plans side by side",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "/microsoft-365-pricing-plans"
          },
          {
            text: "Get a quote",
            icon: "",
            bgButton: "bg-white",
            dark: false,
            href: "#enq=quote&src=Plans%3A+Get+a+quote",

            hideUrl: true
          }
        ]
      }
    },
    {
      type: "media",
      data: {
        tag: "Moving to Microsoft 365",
        heading: "Planned so your team\nkeeps working",
        highlightLast: 2,
        subhead: "We sync your mail and files in advance, then switch over outside working hours.",
        image: "/assets/images/microsoft/microsoft-365-migration-workspace.webp",
        alt: "Monitor showing Google Docs, Sheets and Gmail moving to Word, Excel and Outlook in Microsoft 365",
        text: "We move mail, calendars, contacts and files from Google Workspace, Exchange Server and other platforms, and set up the devices and security on the new tenant before cutover. Once files are in, SharePoint consulting gives them a structure your team can find their way around.",
        links: [
          {
            text: "SharePoint consulting",
            href: "/microsoft-sharepoint-consultancy"
          }
        ],
        chips: [
          {
            text: "Google Workspace",
            href: "/gsuite-microsoft365-migration"
          },
          {
            text: "Exchange Server",
            href: "/migrate-to-exchange"
          },
          {
            text: "Public folders",
            href: "/office-365-public-folder-migration"
          },
          {
            text: "Another Microsoft 365 tenant",
            href: "/tenant-to-tenant-migration-services"
          },
          {
            text: "File servers to SharePoint",
            href: "/onedrive-sharepoint-file-migration"
          },
          {
            text: "IMAP mail",
            href: "/imap-migration"
          },
          {
            text: "SharePoint Server",
            href: "/sharepoint-migration"
          },
          {
            text: "Microsoft Teams",
            href: "/microsoft-teams-migration"
          }
        ],
        buttons: [
          {
            text: "Migration service",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "/microsoft-365-migration-service"
          },
          {
            text: "Plan a migration",
            icon: "",
            bgButton: "bg-white",
            dark: false,
            href: "#enq=migrate&src=Migration%3A+Plan+a+migration",

            hideUrl: true
          }
        ]
      }
    },
    {
      type: "options",
      data: {
        tag: "Licenses and support",
        heading: "The right plan per user,\nchecked at every renewal",
        highlightLast: 4,
        subhead: "Microsoft 365 is licensed per user. We size the mix from your headcount and roles, then review it before each renewal so you stop paying for unused seats.",
        data: [
          {
            kicker: "Terms",
            title: "Annual or monthly",
            text: "Annual subscriptions billed monthly or yearly, or month-to-month for changing headcount."
          },
          {
            kicker: "Mix",
            title: "Plans per user",
            text: "Business, Enterprise and Frontline plans side by side in one tenant."
          },
          {
            kicker: "Right-sizing",
            title: "Seats that get used",
            text: "We compare assigned licenses with real sign-ins and remove the ones nobody uses."
          },
          {
            kicker: "Support",
            title: "One number to call",
            text: "User support, admin changes and renewals through one GS IT support line."
          }
        ],
        columns: 4,
        buttons: [
          {
            text: "Renew or add users",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=renewal&src=Licenses%3A+Renew+or+add+users",

            hideUrl: true
          },
          {
            text: "Get a quote",
            icon: "",
            bgButton: "bg-white",
            dark: false,
            href: "#enq=quote&src=Licenses%3A+Get+a+quote",

            hideUrl: true
          }
        ]
      }
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "From license plan\nto a team that is up and running",
        highlightLast: 8,
        subhead: "Each step ends with something you can check, from the plan to the handover notes.",
        data: [
          {
            title: "Assess",
            text: "Users, roles, devices, current email and file storage."
          },
          {
            title: "Plan",
            text: "Plan mix, migration method, security baseline and timeline."
          },
          {
            title: "Set up",
            text: "Tenant, domains, licenses, MFA and device policies."
          },
          {
            title: "Migrate",
            text: "Mail and files synced in advance, cutover outside working hours."
          },
          {
            title: "Support",
            text: "User help, admin changes and license reviews after go-live."
          }
        ]
      }
    }
  ],
  faq: {
    tag: "FAQs",
    heading: "Microsoft 365\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Which Microsoft 365 plan is right for a small business in Dubai?",
        answer: "For most teams under 300 users, Business Standard covers desktop Office apps, email and Teams. Business Premium adds Defender for Business, Intune and Entra ID P1, so we recommend it when staff use laptops and phones outside the office or handle client data.",
        links: [
          { text: "Defender for Business", href: "/microsoft-defender" },
          { text: "Intune", href: "/microsoft-intune" },
          { text: "Entra ID P1", href: "/microsoft-entra" }
        ]
      },
      {
        question: "Can we mix Microsoft 365 plans in one company?",
        answer: "Yes. Plans are assigned per user, so office staff can have Business Premium while warehouse or shop staff use Frontline F3. Business plans are capped at 300 users in total across Basic, Standard and Premium, and enterprise plans can be combined with them in the same tenant."
      },
      {
        question: "What is the difference between Copilot Chat and Microsoft 365 Copilot?",
        answer: "Copilot Chat is secure AI chat, included at no extra cost with eligible Microsoft 365 plans. Microsoft 365 Copilot is a paid license that works inside Word, Excel, PowerPoint, Outlook and Teams, using your own mail, files and meetings, limited to what each user can already open.",
        links: [{ text: "Microsoft 365 Copilot", href: "/microsoft-copilot" }]
      },
      {
        question: "Do we still get Teams with Microsoft 365?",
        answer: "Yes, if you choose a plan with Teams. Microsoft sells Business and Enterprise suites with or without Teams. Choose the version with Teams if your staff meet and chat in Teams. Companies on another meeting platform can buy the suite without it."
      },
      {
        question: "How long does a move to Microsoft 365 take?",
        answer: "It depends on mailbox count, data volume and the source system. A small office often moves within a few days. Larger moves run in stages, with mail synced in advance and the final switch planned outside working hours."
      },
      {
        question: "Is Microsoft 365 priced per user?",
        answer: "Yes. Microsoft 365 is licensed per user, on annual or monthly terms. We quote against your actual user mix, so you are not paying for premium seats that some staff do not need.",
        links: [{ text: "annual or monthly terms", href: "/microsoft-365-pricing-plans" }]
      },
      {
        question: "What is Microsoft 365?",
        answer: "Microsoft 365, formerly Office 365, is Microsoft's subscription for business email, Teams meetings, file storage in OneDrive and SharePoint, and Office apps such as Word, Excel and PowerPoint. Higher plans add security and device management. Each user is licensed individually, so you can mix plans across your team."
      },
      {
        question: "Is my data safe with Microsoft 365?",
        answer: "Microsoft 365 includes encryption and multi-factor authentication, and Business Premium and enterprise plans add tools such as Defender and Intune to protect mail, devices and files. How well your data is protected depends on how these are set up. GS IT switches on and tunes the protections that come with your plan."
      },
      {
        question: "Which apps are included in Microsoft 365?",
        answer: "Most plans include Word, Excel, PowerPoint, Outlook, OneNote, OneDrive and SharePoint, plus Planner, Lists, Forms, Bookings and To Do. Teams is included when you choose a version with Teams. Business Standard, Business Premium and the enterprise plans add desktop apps that keep working offline and sync when you reconnect. Power BI Pro comes with E5 and E7 and is an add-on for other plans."
      },
      {
        question: "Is Microsoft 365 available for schools and universities?",
        answer: "Yes. Microsoft offers separate Education plans, such as A3 and A5, for eligible schools, colleges and universities. They are licensed differently from the business plans on this page, so tell us your staff and student numbers and we will advise on the right option."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Get the right Microsoft 365 plan\nfor every user",
    highlightLast: 3,
    steps: [
      "Tell us your headcount, roles and current email system.",
      "We recommend the plan mix and the migration approach.",
      "You get a proposal with licenses, scope, timeline and quote."
    ],
    note: "Clicked Ask about it on a plan? The form is already filled in with what you picked.",
    glance: {
      strong: "Microsoft partner in Dubai",
      text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. See every Microsoft product we supply on our Microsoft partner page.`,
      links: [
        {
          text: "Microsoft partner page",
          href: "/microsoft-partner-dubai"
        }
      ]
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "quote",
        label: "New licenses",
        title: "Request a Microsoft 365 quote",
        pickName: "New licenses",
        doneName: "new licenses",
        modelField: "plan"
      },
      {
        value: "migrate",
        label: "Migration",
        title: "Plan your move to Microsoft 365",
        pickName: "Migration",
        doneName: "migration"
      },
      {
        value: "renewal",
        label: "Renewal or add users",
        title: "Renew or change licenses",
        pickName: "Renewal or add users",
        doneName: "renewal or add users",
        modelField: "plan"
      }
    ],
    fields: [
      {
        name: "plan",
        label: "Plan",
        type: "select",
        show: [
          "quote",
          "renewal"
        ],
        full: true,
        empty: "Not sure, help me choose",
        options: [
          "Microsoft 365 Business Basic",
          "Microsoft 365 Business Standard",
          "Microsoft 365 Business Premium",
          "Microsoft 365 Copilot",
          "Microsoft 365 E3 or E5",
          "Microsoft 365 E7",
          "Microsoft 365 F1 or F3",
          "Microsoft 365 add-ons",
          "Several plans"
        ]
      },
      {
        name: "users",
        label: "Number of users",
        type: "select",
        show: [
          "quote",
          "migrate",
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
          "File server to SharePoint or OneDrive"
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
    messagePlaceholder: "Roles, devices, current system, deadline",
    page: "microsoft-365",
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
