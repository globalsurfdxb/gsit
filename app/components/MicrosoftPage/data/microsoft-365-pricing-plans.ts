import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

const URL = `${CANONICAL_SITE}/microsoft-365-pricing-plans`;
// Schema image: the page's mobile banner (980 × 817, read from the file)
const IMAGE = `${SITE}/assets/images/microsoft/microsoft-365-mob-banner.jpeg`;
const offer = (name: string, description: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description }
});

export const page: MicrosoftPageData = {
  slug: "microsoft-365-pricing-plans",
  seo: {
    title: "Microsoft 365 Pricing and Plans in Dubai, UAE | GS IT",
    description: "Microsoft 365 pricing in Dubai: how per-user costs work, Business and Enterprise plans compared, annual or monthly terms and Copilot. Get a GS IT quote.",
    ogTitle: "Microsoft 365 Pricing and Plans for UAE Businesses | GS IT",
    ogDescription: "See what decides your Microsoft 365 price, compare Business Basic, Standard and Premium with E3, E5 and E7, then get an itemized quote from GS IT.",
    // Share image: the page's mobile banner
    image: "/assets/images/microsoft/microsoft-365-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt: "Three colleagues working together on Microsoft 365 at a laptop and monitor"
  },
  // Schema from the SEO handoff (IDs on the live domain); the FAQPage questions follow the visible FAQ.
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Microsoft 365 Pricing and Plans in Dubai, UAE | GS IT",
      description: "Microsoft 365 pricing in Dubai: how per-user costs work, Business and Enterprise plans compared, annual or monthly terms and Copilot. Get a GS IT quote.",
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
      // The page's mobile banner, at its real size
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: IMAGE,
        width: 980,
        height: 817,
        caption: "Three colleagues working together on Microsoft 365 at a laptop and monitor"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Microsoft 365 Licensing and Plan Advice in Dubai",
      serviceType: "Microsoft 365 licensing and plan selection",
      category: "Microsoft 365 licensing",
      url: URL,
      description: "GS IT compares Microsoft 365 Business, Enterprise and Frontline plans, recommends the plan mix and terms that fit your users, and sends a quote with every license itemized.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" }
      ],
      audience: { "@type": "BusinessAudience", audienceType: "Businesses buying Microsoft 365 licenses" },
      image: IMAGE,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Microsoft 365 plans compared",
        itemListElement: [
          offer("Microsoft 365 Business Basic", "Web and mobile Office apps, business email, 1 TB OneDrive storage and Teams for up to 300 users."),
          offer("Microsoft 365 Business Standard", "Adds the desktop Office apps and Teams webinars to Business Basic, for up to 300 users."),
          offer("Microsoft 365 Business Premium", "Business Standard plus Defender for Business, Intune device management and Entra ID P1 Conditional Access."),
          offer("Microsoft 365 E3", "Enterprise plan with Defender for Endpoint P1, Entra ID P1 and core Purview."),
          offer("Microsoft 365 E5", "Enterprise plan with Defender for Endpoint P2, Entra ID P2, advanced Purview and Security Copilot."),
          offer("Microsoft 365 E7", "Enterprise plan with Microsoft 365 Copilot, Entra Suite, advanced Purview and Security Copilot included."),
          offer("Microsoft 365 Frontline F1 and F3", "Lower-cost plans for shift and field staff.")
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage"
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
          name: "Pricing and plans",
          item: "https://www.gs-it.ae/microsoft-365-pricing-plans"
        }
      ]
    }
  ],
  heroOverlay: true, // white fade on the left, behind the copy
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  hero: {
    crumbs: [
      {
        label: "Microsoft",
        href: "/microsoft-partner-dubai"
      },
      {
        label: "Microsoft 365",
        href: "/microsoft-365"
      },
      {
        label: "Pricing and plans"
      }
    ],
    tag: "Microsoft 365 Plans & Pricing",
    heading: "Microsoft 365 pricing and plans\ncompared for UAE businesses",
    highlightLast: 4,
    description: "Microsoft 365 is priced per user, per month, and the plan you choose decides which apps, storage and security each person gets. This page compares the plans side by side and explains how pricing works, so you can see what fits before you ask for a quote.",
    // Previous hero: framed illustration /assets/images/microsoft/microsoft-365-pricing-plans-hero.svg
    backgroundImage: "/assets/images/microsoft/microsoft-365-banner.jpeg",
    backgroundImageAlt: "Three colleagues working together on Microsoft 365 at a laptop and monitor",
    mobbanner: "/assets/images/microsoft/microsoft-365-mob-banner.jpeg",
    buttons: [
      {
        text: "Compare plans",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#compare"
      },
      {
        text: "Get a quote",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=quote&src=Hero%3A+Get+a+quote"
      }
    ],
    points: [
      {
        value: "Per user",
        desc: "monthly pricing"
      },
      {
        value: "100 GB",
        desc: "mailbox on Business plans"
      },
      {
        value: "Up to 300",
        desc: "users across Business plans"
      }
    ]
  },
  sections: [
    {
      type: "options",
      data: {
        tag: "How pricing works",
        heading: "Four things decide\nyour Microsoft 365 price",
        highlightLast: 4,
        subhead: "Microsoft sets the list prices. Your quote depends on the plans, the number of users and the terms you choose.",
        data: [
          {
            kicker: "Per user",
            title: "Licensed per person",
            text: "Each user needs a license. Shared mailboxes for teams do not."
          },
          {
            kicker: "Term",
            title: "Annual or monthly",
            text: "Annual terms cost less. Monthly terms cost more but let you reduce users each month."
          },
          {
            kicker: "Teams",
            title: "With or without Teams",
            text: "Suites are sold with or without Teams for companies on another meeting platform."
          },
          {
            kicker: "Mix",
            title: "Plans mixed by role",
            text: "Office, field and frontline staff can each have a different plan in one tenant."
          }
        ],
        columns: 4
      }
    },
    {
      type: "options",
      id: "compare",
      data: {
        tag: "Business plans",
        heading: "Business plans\nside by side",
        highlightLast: 3,
        subhead: "For companies with up to 300 users in total across Business plans. Business Premium adds device and identity security for staff who work outside the office.",
        data: [],
        table: {
          style: "compare",
          columns: [
            "Feature",
            "Business Basic",
            "Business Standard",
            "Business Premium"
          ],
          rows: [
            {
              cells: [
                "Office apps",
                "Web and mobile",
                "Desktop, web and mobile",
                "Desktop, web and mobile"
              ]
            },
            {
              cells: [
                "Business email",
                "100 GB mailbox",
                "100 GB mailbox",
                "100 GB mailbox plus archive"
              ]
            },
            {
              cells: [
                "OneDrive storage",
                "1 TB per user",
                "1 TB per user",
                "1 TB per user"
              ]
            },
            {
              cells: [
                "Teams meetings and chat",
                "Included",
                "Included, plus webinars",
                "Included, plus webinars"
              ]
            },
            {
              cells: [
                "Device management (Intune)",
                "Not included",
                "Not included",
                "Included"
              ]
            },
            {
              cells: [
                "Endpoint protection",
                "Not included",
                "Not included",
                "Defender for Business"
              ]
            },
            {
              cells: [
                "Conditional Access (Entra ID P1)",
                "Not included",
                "Not included",
                "Included"
              ]
            },
            {
              cells: [
                "Copilot",
                "Add-on",
                "Add-on, or Business Standard with Copilot",
                "Add-on, or Business Premium with Copilot"
              ]
            }
          ],
          // Two notes in one: the note box prints one paragraph (no line breaks), so they are joined with a space
          note: "Microsoft 365 Apps for business gives the desktop Office apps without Teams or business email, for companies that already host mail elsewhere. Microsoft 365 Copilot Business is a separate AI add-on for companies with up to 300 users. Microsoft changes plan contents from time to time. We confirm the current inclusions in your quote."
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
      type: "options",
      data: {
        tag: "Enterprise plans",
        heading: "Enterprise plans\nfor larger organizations",
        highlightLast: 3,
        subhead: "For organizations over 300 users, or smaller ones with stricter security and compliance needs. Available with or without Teams.",
        data: [],
        table: {
          style: "compare",
          columns: [
            "Feature",
            "Microsoft 365 E3",
            "Microsoft 365 E5",
            "Microsoft 365 E7"
          ],
          rows: [
            {
              cells: [
                "Office apps",
                "Desktop, web and mobile",
                "Desktop, web and mobile",
                "Desktop, web and mobile"
              ]
            },
            {
              cells: [
                "Mailbox",
                "100 GB plus archive",
                "100 GB plus archive",
                "100 GB plus archive"
              ]
            },
            {
              cells: [
                "Endpoint protection",
                "Defender for Endpoint P1",
                "Defender for Endpoint P2",
                "Defender for Endpoint P2"
              ]
            },
            {
              cells: [
                "Identity",
                "Entra ID P1",
                "Entra ID P2",
                "Entra ID P2 and Entra Suite"
              ]
            },
            {
              cells: [
                "Compliance",
                "Core Purview",
                "Advanced Purview",
                "Advanced Purview"
              ]
            },
            {
              cells: [
                "Security Copilot",
                "Not included",
                "Included",
                "Included"
              ]
            },
            {
              cells: [
                "Microsoft 365 Copilot",
                "Add-on",
                "Add-on",
                "Included"
              ]
            }
          ],
          note: "Frontline plans F1 and F3 cover shift and field staff at a lower price. We include them in your quote where they fit."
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
      type: "ways",
      data: {
        tag: "Choosing between plans",
        heading: "Business Standard\nor Business Premium?",
        highlightLast: 3,
        subhead: "This is the most common question for companies under 300 users. The answer depends on where your team works.",
        data: [
          {
            kicker: "Choose Business Standard",
            title: "Office-based teams",
            text: "Staff work on office PCs on the company network, and you have other security tools in place.",
            points: [
              "Desktop Office apps",
              "Email, Teams and OneDrive"
            ]
          },
          {
            kicker: "Choose Business Premium",
            title: "Hybrid and mobile teams",
            text: "Staff work on laptops and phones outside the office and handle client data.",
            points: [
              "Everything in Business Standard",
              "Defender, Intune and Conditional Access"
            ]
          },
          {
            dark: true,
            kicker: "Mix both",
            title: "Pay for what each role needs",
            text: "Give Premium to people who travel or handle sensitive data, Standard or Basic to everyone else.",
            points: [
              "One tenant, several plans",
              "Reviewed at every renewal"
            ]
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Related",
        heading: "Before you buy,\nsee the full picture",
        highlightLast: 4,
        subhead: "These pages explain each plan family and what comes after the purchase.",
        data: [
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
            icon: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"></rect>",
            title: "Microsoft 365 plans and services",
            description: "Every Microsoft 365 plan and how GS IT supports it.",
            link: {
              text: "Learn more",
              href: "/microsoft-365"
            }
          },
          {
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            title: "Microsoft 365 Copilot",
            description: "AI in Word, Excel, PowerPoint, Outlook and Teams.",
            link: {
              text: "Learn more",
              href: "/microsoft-copilot"
            }
          },
          {
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path>",
            title: "Microsoft security",
            description: "What each plan includes for security.",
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
    heading: "Microsoft 365 pricing and plans\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "How much does Microsoft 365 cost in Dubai?",
        answer: "Microsoft 365 is priced per user, per month. The cost depends on the plan, the number of users and whether you choose an annual or monthly term. Tell us your user count and roles and we will send a quote for the right plan mix."
      },
      {
        question: "Is Microsoft 365 cheaper on an annual term?",
        answer: "Yes. Annual terms cost less per user than monthly terms. Monthly terms suit companies whose headcount changes often, because users can be reduced each month."
      },
      {
        question: "What is the difference between Business Basic, Standard and Premium?",
        answer: "Business Basic has web and mobile Office apps, email and Teams. Business Standard adds the desktop apps. Business Premium adds Defender for Business, Intune device management and Entra ID P1 Conditional Access.",
        links: [
          { text: "Defender for Business", href: "/microsoft-defender" },
          { text: "Intune", href: "/microsoft-intune" },
          { text: "Entra ID P1", href: "/microsoft-entra" }
        ]
      },
      {
        question: "How big is the mailbox on Microsoft 365 Business plans?",
        answer: "Business Basic, Standard and Premium now include a 100 GB primary mailbox, raised from 50 GB in 2026. Business Premium also includes an archive mailbox."
      },
      {
        question: "Can we have different plans for different users?",
        answer: "Yes. Plans are assigned per user, so office staff, field staff and frontline workers can each have the plan that fits. Business plans are limited to 300 users in total."
      },
      {
        question: "Do we pay extra for Copilot?",
        answer: "Copilot Chat is included for Microsoft 365 users. Microsoft 365 Copilot inside the apps is an add-on, or part of Business Standard with Copilot, Business Premium with Copilot and Microsoft 365 E7.",
        links: [{ text: "Microsoft 365 Copilot", href: "/microsoft-copilot" }]
      },
      {
        question: "Which Microsoft 365 plan suits a small business or startup?",
        answer: "Most small businesses start with Business Standard, which adds the desktop Office apps to email, Teams and OneDrive. Choose Business Premium if staff work on laptops and phones outside the office or handle client data, because it adds Defender, Intune and Conditional Access. Business Basic suits teams that only need web and mobile apps."
      },
      {
        question: "Can we move to a higher plan later?",
        answer: "Yes. Plans can be changed as the company grows, including from Business plans to Enterprise plans. Business plans are limited to 300 users in total, so companies that pass that limit move to an Enterprise plan. We time the change to your renewal and confirm any terms in your quote."
      },
      {
        question: "How many devices can each user install the Microsoft 365 apps on?",
        answer: "On Business Standard and Business Premium, each user can install the desktop apps on up to five PCs or Macs, five tablets and five phones. Business Basic includes web and mobile apps only."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Get a Microsoft 365 quote\nfor your exact user mix",
    highlightLast: 5,
    steps: [
      "Tell us your user count, roles and current plan.",
      "We recommend the plan mix and terms that fit.",
      "You get a quote with every license itemized."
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
        value: "quote",
        label: "New licences",
        title: "Request a Microsoft 365 quote",
        pickName: "New licences",
        doneName: "new licences",
        modelField: "plan"
      },
      {
        value: "renewal",
        label: "Renewal or add users",
        title: "Renew or change licences",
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
          "Business Basic",
          "Business Standard",
          "Business Premium",
          "Microsoft 365 E3",
          "Microsoft 365 E5",
          "Microsoft 365 E7",
          "Frontline F1 or F3",
          "A mix of plans",
          "Not sure"
        ]
      },
      {
        name: "users",
        label: "Number of users",
        type: "select",
        show: [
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
      },
      {
        name: "renewal_date",
        label: "Current renewal date",
        type: "month",
        show: [
          "renewal"
        ]
      }
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Roles, devices, current plan, renewal date",
    page: "microsoft-365-pricing-plans",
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
