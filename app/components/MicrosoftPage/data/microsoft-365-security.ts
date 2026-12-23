import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { businessRef } from "@/app/components/common/businessSchema";

// Schema from the SEO handoff. The ProfessionalService block is printed by the shared layout (common/BusinessJsonLd.tsx). The
// CollectionPage / Service image is the share image (mobile banner), added in app/(user)/microsoft-365-security/page.tsx
const URL = "https://www.gs-it.ae/microsoft-365-security";
const offer = (name: string, description: string, url: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description, url }
});

export const page: MicrosoftPageData = {
  slug: "microsoft-365-security",
  seo: {
    title: "Microsoft 365 Security Solutions in Dubai | GS IT",
    description:
      "Secure your business with Microsoft 365 security solutions in Dubai. GS IT provides licensing, deployment, threat protection and ongoing support. Get a quote.",
    ogTitle: "Microsoft 365 Security for Dubai Businesses | GS IT",
    ogDescription:
      "Defender, Entra, Intune, Purview and Sentinel set up as one system. See what your Microsoft 365 plan already includes and what to switch on next.",
    // Share image: replaced in page.tsx by the mobile banner (its real size, type and the banner alt)
    image:
      "/assets/images/microsoft/https://gsit-pink.vercel.app/microsoft-copilot",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Microsoft 365 Security in Dubai | Defender & Entra | GS IT",
      description:
        "Microsoft 365 security in Dubai: GS IT sets up and supports Defender, Entra, Intune, Purview and Sentinel, tuned to your license and risk.",
      inLanguage: "en-US",
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://www.gs-it.ae/#website",
        url: "https://www.gs-it.ae/",
        name: "GS IT",
        publisher: businessRef,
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
            name: "Microsoft Defender",
            url: "https://www.gs-it.ae/microsoft-defender",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Microsoft Entra",
            url: "https://www.gs-it.ae/microsoft-entra",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Microsoft Intune",
            url: "https://www.gs-it.ae/microsoft-intune",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Microsoft Purview",
            url: "https://www.gs-it.ae/microsoft-purview",
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "Microsoft Sentinel",
            url: "https://www.gs-it.ae/microsoft-sentinel",
          },
          {
            "@type": "ListItem",
            position: 6,
            name: "Microsoft Security Copilot",
            url: "https://www.gs-it.ae/microsoft-copilot-for-security",
          },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Microsoft 365 Security Solutions in Dubai",
      serviceType: "Microsoft 365 security implementation and support",
      category: "Cybersecurity",
      url: URL,
      description:
        "Defender, Entra, Intune, Purview and Sentinel, set up as one system. If you are on Business Premium or Microsoft 365 E3 or E5, you already own part of this. GS IT switches it on, tunes it to your risk and keeps it current.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Businesses using Microsoft 365",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Six Product Families, One Security Platform",
        itemListElement: [
          offer(
            "Microsoft Defender",
            "Protection and detection across laptops, servers, email, identities and cloud apps, run from one portal.",
            "https://www.gs-it.ae/microsoft-defender",
          ),
          offer(
            "Microsoft Entra",
            "Secure sign-in for every user, app and device, with access granted only when the conditions are right.",
            "https://www.gs-it.ae/microsoft-entra",
          ),
          offer(
            "Microsoft Intune",
            "Enroll, configure, update and wipe company and personal devices from the cloud, with no on-site server.",
            "https://www.gs-it.ae/microsoft-intune",
          ),
          offer(
            "Microsoft Purview",
            "Find, label and protect sensitive data in mail, files, Teams and Copilot, and keep the records auditors ask for.",
            "https://www.gs-it.ae/microsoft-purview",
          ),
          offer(
            "Microsoft Sentinel",
            "Cloud SIEM that collects logs from Microsoft and third-party systems and correlates them into incidents.",
            "https://www.gs-it.ae/microsoft-sentinel",
          ),
          offer(
            "Microsoft Security Copilot",
            "AI assistance for investigating incidents, writing queries and summarizing alerts, inside the tools your team already uses.",
            "https://www.gs-it.ae/microsoft-copilot-for-security",
          ),
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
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
          item: "https://www.gs-it.ae/microsoft-partner-dubai",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Microsoft security",
          item: "https://www.gs-it.ae/microsoft-365-security",
        },
      ],
    },
  ],
  heroPhoto: true, // full-width photo banner (was a framed product shot)
  heroNoFade: true, // no white fade over the banner photo
  hero: {
    tag: "Microsoft 365 Security",
    heading:
      "Microsoft 365 security solutions in Dubai\nfor identities, devices and data",
    highlightLast: 5,
    description:
      "Defender, Entra, Intune, Purview and Sentinel, set up as one system. If you are on Business Premium or Microsoft 365 E3 or E5, you already own part of this. GS IT switches it on, tunes it to your risk and keeps it current.",
    backgroundImage: "/assets/images/microsoft/microsoft-365.png",
    backgroundImageAlt:
      "Professional working on a laptop at a desk with the Microsoft Solutions Partner badge",
    mobbanner: "/assets/images/microsoft/365-security.webp",
    buttons: [
      {
        text: "Explore the products",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#products",
        hideUrl: true,
      },
      {
        text: "Request a security review",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=review&src=Hero%3A+Request+a+security+review",
        hideUrl: true,
      },
    ],
    points: [
      {
        value: "All in One ",
        desc: "Security Platform",
      },
      {
        value: "AI Integrated",
        desc: "Security",
      },
      {
        value: "10 min",
        desc: "critical response on GS IT AMC",
      },
    ],
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "Why Microsoft security",
        heading: "Protect the sign-in first,\nthen the device and the data",
        highlightLast: 6,
        subhead:
          "A stolen password, an unmanaged laptop or a forwarded file is enough for an attacker. Microsoft security checks each one with signals from the Microsoft 365 apps your team already works in.",
        data: [
          {
            variant: "light",
            big: "Already paid",
            title: "Security inside your license",
            dim: "Business Premium, E3 and E5",
            text: [
              "Defender, Intune and Entra ID come with the higher Microsoft 365 plans. What is left is switching them on and tuning them.",
            ],
          },
          {
            variant: "light",
            title: "Alerts joined into one incident",
            dim: "Defender XDR and Sentinel",
            text: [
              "Signals from email, devices, identities and cloud apps are joined into one incident, so your team sees the whole attack in one view.",
            ],
          },
          {
            variant: "dark",
            title: "Access that checks the conditions",
            dim: "Entra Conditional Access",
            text: [
              "Every sign-in is checked against the user, the device, the location and the risk.",
              "A login from an unmanaged laptop abroad can be blocked or asked for more proof, automatically.",
            ],
          },
        ],
      },
    },
    {
      type: "products",
      id: "products",
      data: {
        tag: "The products",
        heading: "Six product families,\none security platform",
        highlightLast: 3,
        subhead:
          "Start with the gap that matters most. Each family works on its own and shares signals with the others in the Defender portal.",
        data: [
          {
            id: "defender",
            icon: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"></path>',
            kicker: "Threat protection",
            title: "Microsoft Defender",
            lead: "Protection and detection across laptops, servers, email, identities and cloud apps, run from one portal.",
            points: [
              "Defender for Business for companies under 300 users",
              "Defender for Endpoint on Windows, Mac, Linux, iOS and Android",
              "Defender for Office 365 against phishing, unsafe links and attachments",
              "Defender for Identity on your Active Directory",
              "Defender for Cloud Apps to find and control SaaS use",
              "Defender Vulnerability Management to find and fix device weaknesses",
              "Defender XDR to group alerts into one incident",
            ],
            licence: {
              label: "Licensing",
              text: "Included in Business Premium and Microsoft 365 E3 or E5 at different levels, or bought per user.",
            },
            link: {
              text: "Learn more",
              href: "/microsoft-defender",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+Defender&src=Product%3A+Microsoft+Defender",
              hideUrl: true,
            },
          },
          {
            id: "entra",
            icon: '<circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4 4-6 8-6s7 2 8 6"></path>',
            kicker: "Identity and access",
            title: "Microsoft Entra",
            lead: "Secure sign-in for every user, app and device, with access granted only when the conditions are right.",
            points: [
              "Entra ID P1: MFA, Conditional Access and single sign-on",
              "Entra ID P2: risk-based sign-in and privileged identity management",
              "Entra Private Access to replace legacy VPNs",
              "Entra Internet Access as a secure web gateway",
              "Entra ID Governance for joiner, mover and leaver workflows",
            ],
            licence: {
              label: "Licensing",
              text: "P1 in Business Premium and E3, P2 in E5. Entra Suite as an add-on or in E7.",
            },
            link: {
              text: "Learn more",
              href: "/microsoft-entra",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+Entra&src=Product%3A+Microsoft+Entra",
              hideUrl: true,
            },
          },
          {
            id: "intune",
            icon: '<rect x="3" y="4" width="14" height="10" rx="1.5"></rect><path d="M7 18h6"></path><rect x="17" y="9" width="5" height="11" rx="1.2"></rect>',
            kicker: "Device management",
            title: "Microsoft Intune",
            lead: "Enroll, configure, update and wipe company and personal devices from the cloud, with no on-site server.",
            points: [
              "Windows Autopilot for zero-touch laptop setup",
              "Policies for Windows, Mac, iOS and Android",
              "App protection on personal phones without full enrollment",
              "Compliance checks that feed Conditional Access",
              "Remote Help, Endpoint Privilege Management and Cloud PKI in the Intune Suite",
            ],
            licence: {
              label: "Licensing",
              text: "Plan 1 in Business Premium, E3 and E5. Intune Suite capabilities included in E5, select ones in E3.",
            },
            link: {
              text: "Learn more",
              href: "/microsoft-intune",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+Intune&src=Product%3A+Microsoft+Intune",
              hideUrl: true,
            },
          },
          {
            id: "purview",
            icon: '<path d="M7 3h7l5 5v13H7z"></path><path d="M14 3v5h5M10 13h6M10 17h6"></path>',
            kicker: "Data protection",
            title: "Microsoft Purview",
            lead: "Find, label and protect sensitive data in mail, files, Teams and Copilot, and keep the records auditors ask for.",
            points: [
              "Sensitivity labels that follow a file wherever it goes",
              "Data loss prevention for email, OneDrive, SharePoint and endpoints",
              "Insider risk management and communication compliance",
              "eDiscovery, audit and retention policies",
              "Priva for privacy risk and subject rights requests",
            ],
            licence: {
              label: "Licensing",
              text: "Core features in Business Premium and E3. Advanced features in E5 or as add-ons.",
            },
            link: {
              text: "Learn more",
              href: "/microsoft-purview",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+Purview&src=Product%3A+Microsoft+Purview",
              hideUrl: true,
            },
          },
          {
            id: "sentinel",
            icon: '<circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="4"></circle><path d="M12 12l6-4"></path>',
            kicker: "SIEM",
            title: "Microsoft Sentinel",
            lead: "Cloud SIEM that collects logs from Microsoft and third-party systems and correlates them into incidents.",
            points: [
              "Connectors for firewalls, servers, cloud and SaaS logs",
              "Correlation with Defender XDR in the Defender portal",
              "Analytics rules, hunting queries and automated playbooks",
              "Data lake tier for long-term log retention",
              "Azure portal management ends 31 March 2027",
            ],
            licence: {
              label: "Licensing",
              text: "Billed by the volume of log data ingested and retained.",
            },
            link: {
              text: "Learn more",
              href: "/microsoft-sentinel",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+Sentinel&src=Product%3A+Microsoft+Sentinel",
              hideUrl: true,
            },
          },
          {
            id: "security-copilot",
            icon: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"></path><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"></path>',
            kicker: "AI for security",
            title: "Microsoft Security Copilot",
            lead: "AI assistance for investigating incidents, writing queries and summarizing alerts, inside the tools your team already uses.",
            points: [
              "Incident summaries and guided response in Defender",
              "Plain-language hunting queries",
              "Agents in Defender, Entra, Intune and Purview",
              "Included with Microsoft 365 E5 and E7",
            ],
            licence: {
              label: "Licensing",
              text: "Monthly capacity included with E5 and E7. Others buy capacity separately.",
            },
            link: {
              text: "Learn more",
              href: "/microsoft-copilot-for-security",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+Security+Copilot&src=Product%3A+Microsoft+Security+Copilot",
              hideUrl: true,
            },
          },
          {
            id: "perception",
            icon: '<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"></path><path d="M4 6h.01"></path><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"></path><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"></path><path d="M12 18h.01"></path><path d="M17.99 11.66A6 6 0 0 1 15.77 16.67"></path><circle cx="12" cy="12" r="2"></circle><path d="m13.41 10.59 5.66-5.66"></path>',
            kicker: "AI agents",
            title: "Microsoft Perception",
            lead: "Teams of AI agents that look for weak points, investigate alerts and plan fixes, with your team approving critical actions.",
            points: [
              "Blue agents for alert triage and investigation",
              "Red agents that look for attack paths",
              "Green agents that rank what to fix first",
              "Approvals, budgets and a log of every action",
            ],
            licence: {
              label: "Licensing",
              text: "Needs Microsoft 365 E5 or E7. Usage is billed separately.",
            },
            link: { text: "Learn more", href: "/microsoft-perception" }, 
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Microsoft+Perception&src=Product%3A+Microsoft+Perception",
              hideUrl: true,
            },
          },
        ],
      },
    },
    {
      type: "options",
      data: {
        tag: "What your license includes",
        heading: "Check what you own\nbefore you buy more",
        highlightLast: 4,
        subhead:
          "The security in Microsoft 365 depends on the plan. This is what the three most common plans include, as Microsoft packages them today.",
        data: [],
        table: {
          style: "compare",
          columns: [
            "Capability",
            "Business Premium",
            "Microsoft 365 E3",
            "Microsoft 365 E5",
          ],
          rows: [
            {
              cells: [
                "Endpoint protection",
                "Defender for Business",
                "Defender for Endpoint P1",
                "Defender for Endpoint P2",
              ],
            },
            {
              cells: [
                "Email protection",
                "Defender for Office 365 P1",
                "Defender for Office 365 P1",
                "Defender for Office 365 P2",
              ],
            },
            {
              cells: ["Identity", "Entra ID P1", "Entra ID P1", "Entra ID P2"],
            },
            {
              cells: [
                "Device management",
                "Intune Plan 1",
                "Intune Plan 1, plus select Intune Suite capabilities",
                "Intune Plan 1, plus full Intune Suite capabilities",
              ],
            },
            {
              cells: [
                "Data protection",
                "Purview Information Protection",
                "Core Purview compliance",
                "Advanced Purview, including insider risk",
              ],
            },
            {
              cells: [
                "Security Copilot",
                "Not included",
                "Not included",
                "Included",
              ],
            },
          ],
          note: "Microsoft changes plan contents from time to time. We confirm the current inclusions for your tenant during the security review. Microsoft 365 E7 adds Entra Suite and Microsoft 365 Copilot on top of E5.",
        },
        buttons: [
          {
            text: "Request a security review",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=review&src=Licence+table%3A+Request+a+security+review",
            hideUrl: true,
          },
        ],
      },
    },
    {
      type: "steps",
      data: {
        tag: "How it fits together",
        heading: "One decision\nat every step",
        highlightLast: 3,
        subhead:
          "Each product checks a different moment, from the sign-in to the response. Together they give one consistent picture, logged in one place.",
        data: [
          {
            title: "User signs in",
            text: "Entra checks identity, MFA and the risk of the sign-in.",
          },
          {
            title: "Device is checked",
            text: "Intune confirms the device is managed, updated and compliant.",
          },
          {
            title: "Mail and files open",
            text: "Defender for Office 365 and Purview scan links and protect sensitive data.",
          },
          {
            title: "Threat is detected",
            text: "Defender XDR joins signals from devices, email and identities into one incident.",
          },
          {
            title: "Team responds",
            text: "Sentinel adds logs from other systems, and Security Copilot speeds up the investigation.",
          },
        ],
      },
    },
    {
      type: "options",
      data: {
        tag: "Licenses and support",
        heading: "Licensed per user,\nsized to what you need",
        highlightLast: 5,
        subhead:
          "Most Microsoft security licenses are per user and sit inside a Microsoft 365 plan. Sentinel is billed by data volume. We size each one and track every renewal.",
        data: [
          {
            kicker: "Under 300 users",
            title: "Business Premium",
            text: "The security baseline for most small and mid-size businesses, in one per-user license.",
          },
          {
            kicker: "Enterprise",
            title: "E3 plus security add-ons",
            text: "Adds E5-level Defender and identity protection to Microsoft 365 E3, without moving every user to E5.",
          },
          {
            kicker: "Zero trust",
            title: "Entra Suite",
            text: "Private Access, Internet Access, ID Governance and Verified ID, added per user.",
          },
          {
            kicker: "SIEM",
            title: "Sentinel by data volume",
            text: "Sized from your log sources, with retention set to your audit needs.",
          },
        ],
        columns: 4,
        buttons: [
          {
            text: "Get a security quote",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=quote&src=Licences%3A+Get+a+security+quote",
            hideUrl: true,
          },
          {
            text: "Renew or add users",
            icon: "",
            bgButton: "bg-white",
            dark: false,
            href: "#enq=renewal&src=Licences%3A+Renew+or+add+users",
            hideUrl: true,
          },
        ],
      },
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "From security review\nto enforced policy",
        highlightLast: 3,
        subhead:
          "Security changes how people sign in and use devices, so we roll it out in stages your team can absorb.",
        data: [
          {
            title: "Review",
            text: "Licenses owned, settings switched on, and the gaps that matter most.",
          },
          {
            title: "Design",
            text: "Policies for identity, devices, email and data in one plan.",
          },
          {
            title: "Pilot",
            text: "Policies tested with a small group, in report-only mode first.",
          },
          {
            title: "Enforce",
            text: "Rollout to all users, with clear guidance for your team.",
          },
          {
            title: "Support",
            text: "Alert response, policy updates and license tracking after go-live.",
          },
        ],
      },
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "Microsoft security\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question:
          "Do we already own Microsoft security tools through Microsoft 365?",
        answer:
          "Often, yes. Business Premium includes Defender for Business, Intune and Entra ID P1. Microsoft 365 E3 and E5 include more. If you own them, check whether they are switched on and configured. A tenant security review shows what you own and what is running.",
      },
      {
        question:
          "Is Microsoft Defender enough, or do we still need a third-party antivirus?",
        answer:
          "On Business Premium or Microsoft 365 E5, Defender usually covers endpoint protection, detection and response without a second antivirus. Running two agents usually causes conflicts. We confirm the fit against your devices, servers and any compliance rules first.",
      },
      {
        question: "Which Microsoft security license do we need?",
        answer:
          "Under 300 users, Business Premium is the usual starting point. Larger organizations choose Microsoft 365 E5, or Microsoft 365 E3 with security add-ons for the users who need more. Entra Suite and Sentinel are added when you need VPN replacement, identity governance or a full SIEM.",
      },
      {
        question:
          "We use Microsoft Sentinel in the Azure portal. What changes?",
        answer:
          "Microsoft is moving Sentinel management into the Microsoft Defender portal. Management in the Azure portal ends on 31 March 2027. Your data and rules carry over, but analysts work from the Defender portal. We plan and test the move with you.",
        links: [
          { text: "moving Sentinel management", href: "/microsoft-sentinel" },
        ],
      },
      {
        question: "Is Security Copilot included in our license?",
        answer:
          "Security Copilot is included with Microsoft 365 E5 and E7, with a monthly capacity allowance based on your license count. Other customers can buy capacity separately. It helps analysts summarize incidents, investigate alerts and write queries in plain language.",
      },
      {
        question: "Can you monitor our Microsoft security alerts?",
        answer:
          "Yes. We configure alerting in the Defender portal and respond to critical issues for clients on a GS IT AMC contract, with a 10-minute remote response time. Round-the-clock monitoring of your Microsoft security alerts is available on a GS IT managed service plan.",
        links: [
          { text: "GS IT AMC contract", href: "/it-amc-dubai" },
          {
            text: "Round-the-clock monitoring",
            href: "/24-7-it-monitoring-noc-dubai",
          },
        ],
      },
    ],
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Microsoft security\nwith a security specialist",
    highlightLast: 4,
    steps: [
      "Tell us your users, current plan and the risk you want to close.",
      "We review what you own and what is switched on.",
      "You get a prioritized plan with licenses, scope and quote.",
    ],
    note: "",
    glance: {
      strong: "Microsoft partner in Dubai",
      text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. See our wider cyber security services or every Microsoft product on our Microsoft partner page.`,
      links: [
        {
          text: "cyber security services",
          href: "/cyber-security-solutions-dubai", // the handoff's /cyber-security-solutions-dubai is not on this site
        },
        {
          text: "Microsoft partner page",
          href: "/microsoft-partner-dubai",
        },
      ],
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "review",
        label: "Security review",
        title: "Request a security review",
        pickName: "Security review",
        doneName: "security review",
        modelField: "product",
      },
      {
        value: "quote",
        label: "New licenses",
        title: "Request a security quote",
        pickName: "New licenses",
        doneName: "new licenses",
        modelField: "product",
      },
      {
        value: "renewal",
        label: "Renewal or add users",
        title: "Renew or change licenses",
        pickName: "Renewal or add users",
        doneName: "renewal or add users",
        modelField: "product",
      },
    ],
    fields: [
      {
        name: "product",
        label: "Product",
        type: "select",
        show: ["quote", "review", "renewal"],
        full: true,
        empty: "Not sure, help me choose",
        options: [
          "Microsoft Defender",
          "Microsoft Entra",
          "Microsoft Intune",
          "Microsoft Purview",
          "Microsoft Sentinel",
          "Microsoft Security Copilot",
          "Several of these",
        ],
      },
      {
        name: "users",
        label: "Number of users",
        type: "select",
        show: ["quote", "review", "renewal"],
        empty: "Select",
        options: [
          "Up to 25",
          "26 to 100",
          "101 to 300",
          "301 to 1,000",
          "Over 1,000",
        ],
      },
      {
        name: "current_plan",
        label: "Current Microsoft 365 plan",
        type: "select",
        show: ["quote", "review", "renewal"],
        empty: "Select",
        options: [
          "Business Basic",
          "Business Standard",
          "Business Premium",
          "Microsoft 365 E3",
          "Microsoft 365 E5",
          "Office 365 E1 or E3",
          "Mixed or not sure",
        ],
      },
      {
        name: "main_concern",
        label: "Main concern",
        type: "select",
        show: ["quote", "review"],
        empty: "Select",
        options: [
          "Phishing and email threats",
          "Unmanaged laptops and phones",
          "Sign-in security and MFA",
          "Data leaving the company",
          "Audit or compliance deadline",
          "Alert monitoring and response",
        ],
      },
      {
        name: "renewal_date",
        label: "Next renewal date",
        type: "month",
        show: ["renewal"],
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder:
      "Devices, systems to protect, recent incidents, audit dates",
    page: "microsoft-365-security",
    endpoint: "/api/lets-talk",
    submitText: "Send request",
    sendingText: "Sending…",
    smallText:
      "A GS IT Microsoft specialist will review your request and reply with next steps.",
    errorText:
      "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thank you. Your request is in.",
    engineer: "Microsoft specialist",
    againText: "Send another request",
  },
  footNote:
    "Microsoft, Microsoft 365, Azure, Microsoft Defender, Microsoft Entra, Microsoft Intune, Microsoft Purview, Microsoft Sentinel, Copilot, Teams, Windows and Windows 365 are trademarks of the Microsoft group of companies.",
};
