import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// og:url and schema IDs on the live domain; images stay on SITE, where the files are served
const URL = `${CANONICAL_SITE}/microsoft-entra`;
const IMAGE = `${SITE}/assets/images/microsoft/microsoft-entra-mob-banner.jpeg`;

export const page: MicrosoftPageData = {
  slug: "microsoft-entra",
  seo: {
    title: "Microsoft Entra ID in Dubai | Identity and Access | GS IT",
    description: `Microsoft Entra ID in Dubai: MFA, Conditional Access, passkeys and identity governance, designed and rolled out by GS IT for ${portfolioFormatted.clients}+ UAE businesses.`,
    ogTitle: "Microsoft Entra Identity and Access Solutions | GS IT",
    ogDescription: "Secure employee sign-ins, manage privileged access and protect business applications with Microsoft Entra solutions from GS IT in Dubai.",
    // Share image: the page's mobile banner
    image: "/assets/images/microsoft/microsoft-entra-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt: "Employee signing in with face recognition on a phone next to a laptop"
  },
  jsonLd: [
    // From the SEO handoff. Its Organization item is the site-wide business entity (printed by the shared layout),
    // so it is left out here and referenced with businessRef.
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${URL}#webpage`,
          name: "Microsoft Entra ID in Dubai",
          url: URL,
          description: "Microsoft Entra identity and access management solutions, licensing, implementation and support in Dubai.",
          image: IMAGE,
          publisher: businessRef,
          mainEntity: { "@id": `${URL}#service` }
        },
        {
          "@type": "Service",
          "@id": `${URL}#service`,
          name: "Microsoft Entra Solutions",
          serviceType: "Microsoft Entra Identity and Access Management",
          description: "Microsoft Entra licensing, implementation and support covering Conditional Access, MFA, identity governance and secure application access.",
          url: URL,
          image: IMAGE,
          provider: businessRef,
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          mainEntityOfPage: { "@id": `${URL}#webpage` }
        },
        {
          "@type": "Product",
          "@id": `${URL}#product`,
          name: "Microsoft Entra",
          brand: { "@type": "Brand", name: "Microsoft" },
          category: "Identity and Access Management Software",
          description: "Microsoft identity and network access solutions for businesses.",
          url: URL,
          image: IMAGE
        }
      ]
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
          name: "Microsoft security",
          item: "https://www.gs-it.ae/microsoft-365-security"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Microsoft Entra",
          item: "https://www.gs-it.ae/microsoft-entra"
        }
      ]
    }
  ],
  heroPhoto: true, // full-width photo banner (was a framed product shot)
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    tag: "Microsoft Entra",
    heading: "Microsoft Entra ID in Dubai\nidentity and access for every app",
    highlightLast: 6,
    description: "Microsoft Entra controls who can sign in, from which device and to which app. Entra ID, formerly Azure Active Directory, is the base. The wider Entra family adds identity governance, private app access and secure web access. GS IT designs your sign-in policies and rolls them out without locking users out.",
    backgroundImage: "/assets/images/microsoft/microsoft-entra-banner.jpeg",
    backgroundImageAlt: "Employee signing in with face recognition on a phone next to a laptop",
    mobbanner: "/assets/images/microsoft/microsoft-entra-mob-banner.jpeg",
    buttons: [
      {
        text: "See the products",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#products",
        hideUrl: true
      },
      {
        text: "Request a review",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=review&src=Hero%3A+Request+a+review",
        hideUrl: true
      }
    ],
    points: [
      {
        value: "1 sign-in",
        desc: "for Microsoft 365, Azure and SaaS apps"
      },
      {
        value: "P1 / P2",
        desc: "Entra ID plans in Microsoft 365"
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
        tag: "What Entra does",
        heading: "Protect every sign-in\nand control access",
        highlightLast: 3,
        subhead: "A stolen password is the cheapest way into a business. Entra makes the password matter less, checks every sign-in and removes access the day someone leaves.",
        data: [
          {
            variant: "light",
            big: "Passkeys",
            title: "Sign-in without passwords",
            dim: "Phishing-resistant MFA",
            text: [
              "Entra ID supports passkeys in Microsoft Authenticator, Windows Hello and security keys. Unlike SMS codes, a passkey cannot be typed into a fake login page."
            ]
          },
          {
            variant: "light",
            title: "Access that checks the conditions",
            dim: "Conditional Access",
            text: [
              "Conditional Access evaluates configured user, device and location signals to allow, challenge or block access. Risk-based policies require Entra ID P2 or an eligible Entra Suite license."
            ]
          },
          {
            variant: "dark",
            title: "Joiners, movers and leavers",
            dim: "ID Governance",
            text: [
              "Access is granted when someone joins, changed when they move teams and removed when they leave.",
              "Access reviews show auditors who can open what, and who approved it."
            ]
          }
        ]
      }
    },
    {
      type: "products",
      id: "products",
      data: {
        tag: "Entra products",
        heading: "From secure sign-in\nto VPN replacement",
        highlightLast: 3,
        subhead: "Start with Entra ID P1 inside Microsoft 365, then add P2, governance or network access as your needs grow.",
        data: [
          {
            id: "entra-id-p1",
            icon: "<circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\"></path>",
            kicker: "Foundation",
            title: "Entra ID P1",
            lead: "The identity base for Microsoft 365, with the controls every business should switch on.",
            points: [
              "Single sign-on to Microsoft 365 and SaaS apps",
              "MFA and Conditional Access",
              "Self-service password reset with on-premises writeback",
              "Hybrid identity with Entra Connect or Cloud Sync"
            ],
            licence: {
              label: "Licensing",
              text: "In Business Premium, Microsoft 365 E3, F1 and F3, or per user."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Entra+ID+P1&src=Product%3A+Entra+ID+P1",
              hideUrl: true
            }
          },
          {
            id: "entra-id-p2",
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            kicker: "Advanced",
            title: "Entra ID P2",
            lead: "Everything in P1, plus risk-based protection and tighter control of admin accounts.",
            points: [
              "ID Protection with user and sign-in risk policies",
              "Privileged Identity Management for just-in-time admin access",
              "Access reviews for groups and apps",
              "Risk signals shared with Defender XDR"
            ],
            licence: {
              label: "Licensing",
              text: "In Microsoft 365 E5, or per user."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Entra+ID+P2&src=Product%3A+Entra+ID+P2",
              hideUrl: true
            }
          },
          {
            id: "entra-id-governance",
            icon: "<circle cx=\"9\" cy=\"8\" r=\"3.2\"></circle><circle cx=\"17\" cy=\"9.5\" r=\"2.5\"></circle><path d=\"M3 20c.6-3.3 2.9-5 6-5s5.4 1.7 6 5M15 15.3c2.6-.3 4.6 1.2 5.2 4.7\"></path>",
            kicker: "Governance",
            title: "Entra ID Governance",
            lead: "Automates who gets access, for how long, and proves it to auditors.",
            points: [
              "Lifecycle workflows for joiners, movers and leavers",
              "Access packages with approval and expiry",
              "Access reviews at scale",
              "Separation of duties checks"
            ],
            licence: {
              label: "Licensing",
              text: "Add-on for Entra ID P1 or P2 users. In Entra Suite."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Entra+ID+Governance&src=Product%3A+Entra+ID+Governance",
              hideUrl: true
            }
          },
          {
            id: "entra-private-access",
            icon: "<circle cx=\"12\" cy=\"5\" r=\"2.5\"></circle><circle cx=\"5\" cy=\"19\" r=\"2.5\"></circle><circle cx=\"19\" cy=\"19\" r=\"2.5\"></circle><path d=\"M12 7.5v4M12 11.5L5 16.5M12 11.5l7 5\"></path>",
            kicker: "Network access",
            title: "Entra Private Access",
            lead: "Zero trust access to internal apps and file shares, without a traditional VPN.",
            points: [
              "Per-app access through the Global Secure Access client",
              "MFA and Conditional Access on legacy internal apps",
              "No inbound VPN ports to expose",
              "Works for staff at home, on site or traveling"
            ],
            licence: {
              label: "Licensing",
              text: "In Entra Suite, or standalone per user."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Entra+Private+Access&src=Product%3A+Entra+Private+Access",
              hideUrl: true
            }
          },
          {
            id: "entra-internet-access",
            icon: "<path d=\"M7 18a4 4 0 0 1-.6-8A5.5 5.5 0 0 1 17 8.5 3.8 3.8 0 0 1 17.5 16\"></path><rect x=\"9\" y=\"14\" width=\"8\" height=\"6\" rx=\"1\"></rect>",
            kicker: "Network access",
            title: "Entra Internet Access",
            lead: "A secure web gateway that applies your access rules to internet and SaaS traffic.",
            points: [
              "Web content filtering by category and domain",
              "Identity-aware policies for each user",
              "Protection against token theft for Microsoft 365",
              "Traffic logs for investigations"
            ],
            licence: {
              label: "Licensing",
              text: "In Entra Suite, or standalone per user."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Entra+Internet+Access&src=Product%3A+Entra+Internet+Access",
              hideUrl: true
            }
          },
          {
            id: "entra-verified-id",
            icon: "<path d=\"M7 3h7l5 5v13H7z\"></path><path d=\"M14 3v5h5M10 13h6M10 17h6\"></path>",
            kicker: "Verification",
            title: "Verified ID and External ID",
            lead: "Identity for people outside your workforce, and verification for those inside it.",
            points: [
              "Verified ID credentials for staff and contractors",
              "Face Check to confirm identity during onboarding or recovery",
              "External ID for customer and partner sign-in",
              "Guest access with the same Conditional Access rules"
            ],
            licence: {
              label: "Licensing",
              text: "Verified ID includes up to 50,000 credential transactions per month at no charge. External ID core features are free for the first 50,000 monthly active users. Additional features and usage are subject to applicable licensing."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Verified+ID+and+External+ID&src=Product%3A+Verified+ID+and+External+ID",
              hideUrl: true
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
        subhead: "Check what you own before buying add-ons. This is how Microsoft packages Entra in the three most common plans.",
        data: [],
        table: {
          freezeFirstColumn: true,
          columns: [
            "Capability",
            "Business Premium",
            "Microsoft 365 E3",
            "Microsoft 365 E5"
          ],
          rows: [
            {
              cells: [
                "MFA and Conditional Access",
                "Entra ID P1",
                "Entra ID P1",
                "Entra ID P2"
              ]
            },
            {
              cells: [
                "Risk-based Conditional Access",
                "Not included",
                "Not included",
                "Included"
              ]
            },
            {
              cells: [
                "Privileged Identity Management",
                "Not included",
                "Not included",
                "Included"
              ]
            },
            {
              cells: [
                "Lifecycle workflows",
                "Add-on",
                "Add-on",
                "Add-on"
              ]
            },
            {
              cells: [
                "Private Access (VPN replacement)",
                "Add-on",
                "Add-on",
                "Add-on"
              ]
            }
          ],
          note: "Microsoft 365 E7 includes Entra Suite, which adds ID Governance, Private Access and Internet Access. We confirm what your tenant includes during the review."
        },
        buttons: [
          {
            text: "Check what we own",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=review&src=Licensing%3A+Check+what+we+own",
            hideUrl: true
          },
          {
            text: "Get a quote",
            icon: "",
            bgButton: "bg-white",
            dark: false,
            href: "#enq=quote&src=Licensing%3A+Get+a+quote",
            hideUrl: true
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
            text: "Sign-in logs, legacy authentication, admin accounts and MFA coverage."
          },
          {
            title: "Design",
            text: "A Conditional Access baseline, emergency access accounts and passkey plan."
          },
          {
            title: "Pilot",
            text: "Policies run in report-only mode to see their effect before enforcing."
          },
          {
            title: "Enforce",
            text: "Rollout by group, with MFA and passkey registration campaigns."
          },
          {
            title: "Support",
            text: "Sign-in risk monitoring, access reviews and policy changes."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Works with",
        heading: "Entra works best\nalongside these",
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
            icon: "<rect x=\"3\" y=\"4\" width=\"14\" height=\"10\" rx=\"1.5\"></rect><path d=\"M7 18h6\"></path><rect x=\"17\" y=\"9\" width=\"5\" height=\"11\" rx=\"1.2\"></rect>",
            title: "Microsoft Intune",
            description: "Cloud device management for Windows, Mac, iOS and Android.",
            link: {
              text: "Learn more",
              href: "/microsoft-intune"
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
            description: "Compare the full range and what each license includes.",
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
    heading: "Microsoft Entra\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is Microsoft Entra ID the same as Azure Active Directory?",
        answer: "Yes. Microsoft renamed Azure Active Directory to Microsoft Entra ID in 2023. The features, licenses and sign-in experience stayed the same. Entra is now the family name for all of Microsoft's identity and network access products."
      },
      {
        question: "Do we need Entra ID P1 or P2?",
        answer: "P1 covers MFA, Conditional Access and single sign-on, and covers the everyday sign-in security needs. P2 adds risk-based policies and just-in-time admin access, which matter when you have privileged accounts or a higher-risk profile.",
        links: [
          { text: "single sign-on", href: "/identity-and-access-management-solutions" },
          { text: "just-in-time admin access", href: "/privileged-access-management-dubai" }
        ]
      },
      {
        question: "Can Microsoft Entra replace our VPN?",
        answer: "For many businesses, yes. Entra Private Access gives users per-app access to internal apps and file shares, checked by Conditional Access, without opening VPN ports. We review your apps first, since some legacy systems need extra planning.",
        links: [{ text: "per-app access to internal apps and file shares", href: "/secure-remote-access-dubai" }]
      },
      {
        question: "Will Conditional Access lock our users out?",
        answer: "A staged rollout reduces the risk of lockouts. We run new policies in report-only mode first, keep emergency access accounts outside the policies, and enforce by group, so problems show up in a small pilot."
      },
      {
        question: "Does Entra work with our on-premises Active Directory?",
        answer: "Yes. Entra Connect or Cloud Sync keeps on-premises accounts and passwords in step with Entra ID, so users sign in to cloud and local resources with the same account."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Entra rollout\nwith a security specialist",
    highlightLast: 4,
    steps: [
      "Tell us your users, current plan and what you need.",
      "We review what you own and what is switched on.",
      "You get a plan with licenses, scope and quote."
    ],
    note: "",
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
        title: "Request an Entra review",
        pickName: "Review",
        doneName: "review",
        modelField: "product"
      },
      {
        value: "quote",
        label: "New licenses",
        title: "Request an Entra quote",
        pickName: "New licenses",
        doneName: "new licenses",
        modelField: "product"
      },
      {
        value: "renewal",
        label: "Renewal or add users",
        title: "Renew or change licenses",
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
        empty: "Microsoft Entra",
        options: [
          "Entra ID P1",
          "Entra ID P2",
          "Entra ID Governance",
          "Entra Private Access",
          "Entra Internet Access",
          "Verified ID and External ID",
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
        type: "date",
        calendar: true, // the site's calendar pop-up; past dates can't be picked
        show: [
          "renewal"
        ]
      }
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Devices, systems, deadlines, audit requirements",
    page: "microsoft-entra",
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
