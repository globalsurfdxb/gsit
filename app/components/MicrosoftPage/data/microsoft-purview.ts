import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// og:url and schema IDs on the live domain; images stay on SITE, where the files are served
const URL = `${CANONICAL_SITE}/microsoft-purview`;
const IMAGE = `${SITE}/assets/images/microsoft/microsoft-purview-mob-banner.jpeg`;

export const page: MicrosoftPageData = {
  slug: "microsoft-purview",
  seo: {
    title: "Microsoft Purview in Dubai | Data Protection and DLP | GS IT",
    description: "Microsoft Purview in Dubai: sensitivity labels, DLP, insider risk, eDiscovery and Copilot data protection, set up and supported by GS IT in the UAE.",
    ogTitle: "Protect Business Data with Microsoft Purview | GS IT",
    ogDescription: "Strengthen data protection and compliance across Microsoft 365 with Purview sensitivity labels, DLP, data governance and implementation support from GS IT.",
    // Share image: the page's mobile banner
    image: "/assets/images/microsoft/microsoft-purview-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt: "Compliance officer reviewing protected documents on a monitor and tablet"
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
          name: "Microsoft Purview in Dubai",
          url: URL,
          description: "Microsoft Purview data protection, governance, compliance, licensing and implementation services in Dubai.",
          image: IMAGE,
          publisher: businessRef,
          mainEntity: { "@id": `${URL}#service` }
        },
        {
          "@type": "Service",
          "@id": `${URL}#service`,
          name: "Microsoft Purview Solutions",
          serviceType: "Microsoft Purview Data Protection and Compliance Services",
          description: "Microsoft Purview licensing, deployment and support covering sensitivity labels, data loss prevention, insider risk management, eDiscovery and data governance.",
          url: URL,
          image: IMAGE,
          provider: businessRef,
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          mainEntityOfPage: { "@id": `${URL}#webpage` }
        },
        {
          "@type": "Product",
          "@id": `${URL}#product`,
          name: "Microsoft Purview",
          brand: { "@type": "Brand", name: "Microsoft" },
          category: "Data Protection and Compliance Software",
          description: "Microsoft data security, governance and compliance solutions for businesses.",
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
          name: "Microsoft Purview",
          item: "https://www.gs-it.ae/microsoft-purview"
        }
      ]
    }
  ],
  heroPhoto: true, // full-width photo banner (was a framed product shot)
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    tag: "Microsoft Purview",
    heading: "Microsoft Purview in Dubai\ndata protection and compliance",
    highlightLast: 4,
    description: "Microsoft Purview finds sensitive data in mail, files, Teams and Copilot, classifies it, helps control how it is shared and maintains records for compliance and auditing. GS IT designs your labels and policies and rolls them out without blocking everyday work.",
    backgroundImage: "/assets/images/microsoft/microsoft-purview-banner.jpeg",
    backgroundImageAlt: "Compliance officer reviewing protected documents on a monitor and tablet",
    mobbanner: "/assets/images/microsoft/microsoft-purview-mob-banner.jpeg",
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
        value: "Labels",
        desc: "that stay with the file"
      },
      {
        value: "Copilot",
        desc: "prompts covered by DLP"
      },
      {
        value: "E5",
        desc: "for advanced compliance"
      }
    ]
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "What Purview does",
        heading: "Know where sensitive data is,\nthen control where it goes",
        highlightLast: 5,
        subhead: "Client files, contracts and ID copies end up in mailboxes, shared folders and now Copilot answers. Purview finds them and applies the same rules wherever they sit.",
        data: [
          {
            variant: "light",
            big: "Labels",
            title: "Protection that follows the file",
            dim: "Information Protection",
            text: [
              "A document labeled Confidential can stay encrypted and limited to named people, even after it is emailed outside the company."
            ]
          },
          {
            variant: "light",
            title: "Mistakes caught before they leave",
            dim: "Data loss prevention",
            text: [
              "Policies warn or block when someone sends card numbers, ID numbers or client files to the wrong place, in email, Teams, OneDrive or on the device."
            ]
          },
          {
            variant: "dark",
            title: "Copilot without oversharing",
            dim: "DSPM for AI",
            text: [
              "Purview shows which sensitive files Copilot and AI agents can reach.",
              "DLP can restrict Copilot's external web searches when prompts contain configured sensitive information."
            ]
          }
        ]
      }
    },
    {
      type: "products",
      id: "products",
      data: {
        tag: "Purview capabilities",
        heading: "Data security,\ncompliance and privacy",
        highlightLast: 3,
        subhead: "Business Premium and E3 include the core. E5 adds automatic labeling, insider risk and premium eDiscovery and audit.",
        data: [
          {
            id: "purview-information-protection",
            icon: "<path d=\"M7 3h7l5 5v13H7z\"></path><path d=\"M14 3v5h5M10 13h6M10 17h6\"></path>",
            kicker: "Classification",
            title: "Information Protection",
            lead: "Sensitivity labels that classify and protect documents and email.",
            points: [
              "Labels in Office apps, PDFs, Teams and SharePoint sites",
              "Encryption and access limits by label",
              "Recommended and automatic labeling",
              "Visual markings such as headers and watermarks"
            ],
            licence: {
              label: "Licensing",
              text: "Manual labels in Business Premium and E3. Automatic labeling in E5."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Information+Protection&src=Product%3A+Information+Protection",
              hideUrl: true
            }
          },
          {
            id: "purview-dlp",
            icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"></path><path d=\"M9 12l2 2 4-4\"></path>",
            kicker: "Data loss prevention",
            title: "Data Loss Prevention",
            lead: "Policies that stop sensitive data going where it should not.",
            points: [
              "Exchange, SharePoint, OneDrive and Teams",
              "Endpoint DLP on Windows and Mac devices",
              "DLP controls for sensitive Copilot prompts and access to protected files and emails.",
              "Policy tips that explain the rule to the user"
            ],
            licence: {
              label: "Licensing",
              text: "Email and file DLP in Business Premium and E3. Teams chat, endpoint DLP and advanced Copilot data protection require eligible E5 or equivalent licenses. Prompt protection is available to Copilot and Copilot Chat users."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Data+Loss+Prevention&src=Product%3A+Data+Loss+Prevention",
              hideUrl: true
            }
          },
          {
            id: "purview-insider-risk",
            icon: "<circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\"></path>",
            kicker: "Insider risk",
            title: "Insider Risk and Communication Compliance",
            lead: "Spots risky behavior, such as data theft by departing staff, with privacy controls built in.",
            points: [
              "Policies for data theft and data leaks",
              "Adaptive protection that tightens DLP for risky users",
              "Pseudonymized user names by default",
              "Communication compliance for inappropriate messages"
            ],
            licence: {
              label: "Licensing",
              text: "In Microsoft 365 E5, or as an add-on."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Insider+Risk+and+Communication+Compliance&src=Product%3A+Insider+Risk+and+Communication+Compliance",
              hideUrl: true
            }
          },
          {
            id: "purview-dspm",
            icon: "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path><path d=\"M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z\"></path>",
            kicker: "Posture and AI",
            title: "Data Security Posture Management",
            lead: "One view of data risk across labels, DLP and insider risk, including AI apps and agents.",
            points: [
              "Data risk reports and trends in one place",
              "DSPM for AI for Copilot, agents and third-party AI apps",
              "Recommended policies created in one click",
              "Security Copilot agents to triage DLP and insider risk alerts"
            ],
            licence: {
              label: "Licensing",
              text: "Licensing depends on the features and AI workloads covered."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Data+Security+Posture+Management&src=Product%3A+Data+Security+Posture+Management",
              hideUrl: true
            }
          },
          {
            id: "purview-ediscovery-audit",
            icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"M20 20l-4-4\"></path>",
            kicker: "Investigations",
            title: "eDiscovery and Audit",
            lead: "Find, hold and export content for legal cases, HR investigations and audits.",
            points: [
              "Search and legal hold across mail, files and Teams",
              "Premium eDiscovery with review sets and analytics",
              "Audit logs of user and admin activity",
              "Longer audit retention with Audit Premium"
            ],
            licence: {
              label: "Licensing",
              text: "Standard in Business Premium and E3. Premium in E5."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=eDiscovery+and+Audit&src=Product%3A+eDiscovery+and+Audit",
              hideUrl: true
            }
          },
          {
            id: "purview-compliance",
            icon: "<path d=\"M4 12a8 8 0 1 0 2.3-5.6L4 8.7\"></path><path d=\"M4 4v4.7h4.7\"></path><path d=\"M12 8v4l3 2\"></path>",
            kicker: "Records and privacy",
            title: "Retention, Compliance Manager and Priva",
            lead: "Keep what you must, delete what you should, and track your compliance work.",
            points: [
              "Retention policies and records management",
              "Disposition review before records are deleted",
              "Compliance Manager assessments with improvement actions",
              "Microsoft Priva for privacy risk and subject rights requests"
            ],
            licence: {
              label: "Licensing",
              text: "Retention in Business Premium and E3. Records management in E5. Priva per user."
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Retention%2C+Compliance+Manager+and+Priva&src=Product%3A+Retention%2C+Compliance+Manager+and+Priva",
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
        subhead: "Check what you own before buying add-ons. This is how Microsoft packages Purview in the three most common plans.",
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
                "Sensitivity labels",
                "Manual",
                "Manual",
                "Manual and automatic"
              ]
            },
            {
              cells: [
                "Data loss prevention",
                "Email and files",
                "Email and files",
                "Plus Teams chat and devices"
              ]
            },
            {
              cells: [
                "Insider risk management",
                "Not included",
                "Not included",
                "Included"
              ]
            },
            {
              cells: [
                "eDiscovery",
                "Standard",
                "Standard",
                "Premium"
              ]
            },
            {
              cells: [
                "Audit",
                "Standard",
                "Standard",
                "Premium"
              ]
            }
          ],
          note: "Microsoft changes plan contents from time to time. We confirm what your tenant includes before recommending add-ons."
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
            title: "Discover",
            text: "Where sensitive data sits today, using Purview's own scans."
          },
          {
            title: "Design",
            text: "A short label set, usually three to five labels, and DLP rules."
          },
          {
            title: "Simulate",
            text: "Policies run in simulation mode to measure their effect first."
          },
          {
            title: "Enforce",
            text: "Labels and policies switched on by group, with user guidance."
          },
          {
            title: "Review",
            text: "Monthly reports, false positives tuned and new rules added."
          }
        ]
      }
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Works with",
        heading: "Purview works best\nalongside these",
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
            icon: "<circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c1-4 4-6 8-6s7 2 8 6\"></path>",
            title: "Microsoft Entra",
            description: "Sign-in security, Conditional Access and identity governance.",
            link: {
              text: "Learn more",
              href: "/microsoft-entra"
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
    heading: "Microsoft Purview\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "What is the difference between Microsoft Purview and Microsoft Defender?",
        answer: "Defender protects against attackers: malware, phishing and compromised accounts. Purview protects the data itself: it classifies it, controls where it goes and keeps records for compliance. You usually need both, and they share signals."
      },
      {
        question: "Do we need Microsoft 365 E5 for Purview?",
        answer: "Not to start. Business Premium and E3 include sensitivity labels, DLP for email and files, retention and standard eDiscovery. E5 adds automatic labeling, insider risk management, Teams and endpoint DLP, and premium eDiscovery and audit.",
        links: [
          { text: "Business Premium", href: "/microsoft-365-pricing-plans" },
          { text: "DLP for email and files", href: "/dlp-solutions" }
        ]
      },
      {
        question: "Will DLP policies block normal work?",
        answer: "They should not. We run every policy in simulation mode first, check the matches with you, and use policy tips that explain the rule. Blocking comes only after the policy is tuned to your real data."
      },
      {
        question: "How does Purview protect data in Microsoft 365 Copilot?",
        answer: "Copilot respects sensitivity labels and existing permissions. Purview DLP can restrict external web searches when prompts contain configured sensitive information and, with eligible licensing, restrict Copilot from processing protected files and emails. DSPM for AI helps identify sensitive data exposure and AI-related data security risks.",
        links: [{ text: "Copilot", href: "/microsoft-copilot" }]
      },
      {
        question: "Does Purview make us compliant with the UAE data protection law?",
        answer: "Purview gives you labeling, DLP, retention and audit records that support obligations under the UAE Personal Data Protection Law. It does not make you compliant on its own. Your policies and processes still need to meet the law."
      }
    ]
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Purview rollout\nwith a security specialist",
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
        title: "Request a Purview review",
        pickName: "Review",
        doneName: "review",
        modelField: "product"
      },
      {
        value: "quote",
        label: "New licenses",
        title: "Request a Purview quote",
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
        empty: "Microsoft Purview",
        options: [
          "Information Protection",
          "Data Loss Prevention",
          "Insider Risk and Communication Compliance",
          "Data Security Posture Management",
          "eDiscovery and Audit",
          "Retention, Compliance Manager and Priva",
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
    page: "microsoft-purview",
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
