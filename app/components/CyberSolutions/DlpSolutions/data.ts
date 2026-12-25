// Generated word for word from the design handoff (html/gsit-cybersecurity-handoff/pages/dlp-solutions.html).
// Page content only: meta, OG/Twitter and schema are in ./seo.ts, joined by app/(user)/dlp-solutions/page.tsx.
// Images: public/assets/images/dlp-solutions. Icons: lucide names where lucide has the same icon, otherwise the design's SVG.
import type { CyberSolutionContent } from "../types";
import { contactData, portfolioData } from "@/app/components/common/data";

const SLUG = "dlp-solutions";
const IMG = `/assets/images/${SLUG}`;
const HERO_ALT = "Laptop protected by a security shield with email, file, USB and cloud icons in a Dubai office";
const FORM = "#get-in-touch";

// No matching lucide icon: USB drive, three linked nodes, target with a sweep line, shield with two lines
const USB_ICON = '<path d="M9 2h6v6H9z"/><rect x="7" y="8" width="10" height="14" rx="2"/><path d="M11 4.5h.01M13 4.5h.01"/>';
const NETWORK_ICON =
  '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5 6.5 17M12 11.5l5.5 5.5"/>';
const RADAR_ICON = '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 18 6"/><circle cx="12" cy="12" r="1"/>';
const POLICY_ICON = '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="M9 11h6M9 14h4"/>';

const addressed = (text: string) => ({ label: "Addressed by:", text });

export const dlpSolutions: CyberSolutionContent = {
  slug: SLUG,
  hero: {
    tag: "Data loss prevention services · Dubai, UAE · Since 2013",
    heading: "Know Where Your Data Goes:\nDLP Solutions in Dubai",
    highlightLast: 4,
    description:
      "Sensitive data moves through emails, laptops and cloud apps every working hour. GS IT keeps that movement visible and controlled under one consistent policy across your business, tuned after go-live to cut false alerts.",
    buttons: [
      { text: "Book your data risk audit", href: FORM, outline: false, hideUrl: true },
      { text: "Explore DLP channels", href: "#offer", outline: true, hideUrl: true },
    ],
    points: [
      {
        value: `${portfolioData.years}+ Years`,
        desc: "Securing UAE Businesses",
      },
      { value: "4 Layers", desc: "Endpoint, Email, Cloud & Network" },
      { value: "Policy Tuning", desc: "Fewer False Alerts After Go-Live" },
      { value: "Dubai-Based", desc: "Remote & On-Site Engineers" },
    ],
    image: {
      src: `${IMG}/dlp-hero.webp`,
      alt: HERO_ALT,
      width: 1672,
      height: 941,
    },
    // Phone banner (below 768px): replace with the mobile image in public/assets/images/dlp-solutions/
    mobbanner: `${IMG}/mobile-bnr.jpg`,
  },
  sections: [
    {
      id: "wwd",
      type: "deliver",
      head: {
        tag: "What we do",
        heading: "Advanced Data Loss Prevention\nSecurity in Dubai",
        highlightLast: 3,
        subhead:
          "DLP has moved from a compliance checkbox to a daily operational need as UAE businesses share more data across cloud apps and remote devices.",
      },
      card: {
        icon: "ShieldCheck",
        title: "One policy that finds,",
        muted: "watches & controls data",
        text: "Data loss prevention is a set of tools and policies that finds sensitive information, watches where it moves and blocks, restricts or flags transfers that break your rules, across endpoints, email, cloud apps and the network. Rules are adjusted after go-live as your business and its data change.",
        link: { text: "Book your data risk audit", href: FORM, hideUrl: true },
      },
      caption: "What DLP protects",
      // no "Step N" line on these items in the handoff
      steps: [
        {
          icon: "Users",
          meta: "",
          title: "Client & customer records",
          text: "Customer lists, CRM exports and client files, matched against your approved reference records.",
        },
        {
          icon: "Coins",
          meta: "",
          title: "Financial data",
          text: "Finance reports, payment and account details kept off USB drives, personal email and unapproved apps.",
        },
        {
          icon: "BadgeCheck",
          meta: "",
          title: "IDs & personal data",
          text: "ID numbers and personal details, including text inside images and screenshots through OCR.",
        },
        {
          icon: "FileLock",
          meta: "",
          title: "Confidential business files",
          text: "Contracts and sensitive documents, recognized through data fingerprinting even when copied or shared.",
        },
      ],
    },
    {
      id: "problem",
      type: "risks",
      head: {
        tag: "Why it matters",
        heading: "Operational Risks Driving\nthe Need for DLP",
        highlightLast: 4,
        subhead:
          "Dubai businesses face data risks from every direction. Each one maps to a DLP control.",
      },
      items: [
        {
          icon: "Users",
          title: "Insider Exploitation Risk",
          text: "Users with legitimate access may accidentally or intentionally share sensitive information beyond their responsibilities.",
          fix: addressed("endpoint DLP & behavioral analytics"),
        },
        {
          icon: "Mail",
          title: "Accidental Email Exfiltration",
          text: "A single attachment sent to the wrong address can expose confidential business or customer information.",
          fix: addressed("email DLP"),
        },
        {
          icon: "Cloud",
          title: "Cloud Access Misconfigurations",
          text: "Incorrectly configured cloud permissions can expose critical files to unauthorized users.",
          fix: addressed("cloud & SaaS DLP"),
        },
        {
          icon: USB_ICON,
          title: "Unmonitored Removable Media",
          text: "Files copied to personal drives or USB devices can leave without authorization or visibility.",
          fix: addressed("endpoint DLP (USB control)"),
        },
        {
          icon: "Wifi",
          title: "Vulnerable Remote Networks",
          text: "Hybrid teams share sensitive files across locations, devices and networks.",
          fix: addressed("network & endpoint DLP"),
        },
        {
          icon: "TriangleAlert",
          title: "Manual Errors Repeated at Scale",
          text: "Everyday mistakes add up, increasing the risk of data reaching the wrong people.",
          fix: addressed("one policy across every channel"),
        },
      ],
    },
    {
      id: "offer",
      type: "flow",
      head: {
        tag: "Our DLP solutions",
        heading: "Data Protection Across\nEvery Channel",
        highlightLast: 2,
        subhead:
          "Targeted DLP controls on the channels your business uses to share, store and move data.",
      },
      items: [
        {
          icon: "Laptop",
          title: "Endpoint DLP",
          text: "Stops sensitive files leaving company laptops and desktops through USB drives, unapproved apps and copy, print or screenshot actions.",
        },
        {
          icon: "Mail",
          title: "Email DLP",
          text: "Scans outgoing messages and attachments to external recipients for sensitive content before they are sent.",
        },
        {
          icon: "Cloud",
          title: "Cloud & SaaS DLP",
          text: "Monitors shared links, permissions and uploads in supported cloud apps to keep data within approved limits.",
        },
        {
          icon: NETWORK_ICON,
          title: "Network DLP",
          text: "Inspects supported outbound web traffic and file transfers to unapproved destinations.",
        },
      ],
    },
    {
      id: "activity",
      type: "platform",
      head: {
        tag: "Policy in action",
        heading: "One Policy Across\nEvery Channel",
        highlightLast: 2,
        subhead:
          "Every transfer is checked against the same rules, and every action is logged for audit.",
      },
      image: {
        src: `${IMG}/dlp-policy.webp`,
        alt: "Grid of glowing padlock tiles with protected phone, tablet, laptop and desktop icons",
        width: 2080,
        height: 756,
      },
      imagePosition: "66% 50%",
      title: "What a DLP policy can do",
      text: "Depending on the configured policy, the platform can block a transfer, restrict it, send an alert or ask for approval before sensitive data leaves the business. Every action is recorded, so your team can review events and show auditors how data is handled.",
      button: {
        text: "Book your data risk audit",
        shortText: "Book a risk audit",
        href: FORM,
        hideUrl: true,
      },
      checks: [
        "Protects client records, financial details, IDs & confidential files",
        "Covers endpoints, email, cloud & SaaS apps and network traffic",
        "Blocks, restricts, alerts or requires approval",
        "Keeps activity records & reports for reviews and audits",
      ],
    },
    {
      id: "features",
      type: "cards",
      variant: "threats",
      head: {
        tag: "DLP software capabilities",
        heading: "Key Features of Our Data\nLoss Prevention Services",
        highlightLast: 3,
        subhead:
          "Detection and control capabilities that find sensitive information and apply your policies.",
      },
      items: [
        {
          icon: "Target",
          title: "Exact Data Matching",
          text: "Cross-references content against approved reference records, such as customer or financial records.",
        },
        {
          icon: "FileLock",
          title: "Data Fingerprinting",
          text: "Recognizes protected source files when copies are moved or shared through supported channels.",
        },
        {
          icon: "Eye",
          title: "Optical Character Recognition",
          text: "Scans supported images and screenshots for sensitive text that content inspection could miss.",
        },
        {
          icon: "ClipboardList",
          title: "Compliance Management",
          text: "Configures data handling policies and keeps records that support applicable data protection requirements.",
        },
        {
          icon: RADAR_ICON,
          title: "Insider Threat Detection",
          text: "Identifies unusual internal file access and sharing patterns that may need investigation.",
        },
        {
          icon: "Activity",
          title: "Behavioral Analytics",
          text: "Learns normal user activity to help spot unusual behavior and potential data risks.",
        },
        {
          icon: "Zap",
          title: "AI Triage Agent",
          text: "Uses AI-based analysis, where the platform supports it, to prioritize alerts and reduce manual review.",
        },
        {
          icon: USB_ICON,
          title: "USB & Device Control",
          text: "Blocks or restricts transfers to removable drives based on policy and administrator approval.",
        },
      ],
      note: "Feature availability depends on the selected DLP platform. We confirm which capabilities apply to your environment during discovery.",
    },
    {
      id: "process",
      type: "steps",
      head: {
        tag: "How we work",
        heading: "Our DLP Deployment\nProcedures",
        highlightLast: 1,
        subhead:
          "Eight steps from discovery to ongoing reporting, following established DLP best practice.",
      },
      items: [
        {
          number: "01",
          title: "Discovery & Classification",
          description:
            "Locates and classifies critical files by sensitivity and business importance.",
        },
        {
          number: "02",
          title: "Governance & Requirements",
          description:
            "Defines data protection policies, system ownership and access requirements before deployment.",
        },
        {
          number: "03",
          title: "User Awareness & Education",
          description:
            "Briefs staff on data handling policies and responsibilities to help prevent accidental exposure.",
        },
        {
          number: "04",
          title: "Deployment & Enforcement",
          description:
            "Deploys and activates protection policies across supported endpoints, cloud applications and email.",
        },
        {
          number: "05",
          title: "Tuning & Optimization",
          description:
            "Refines active policies using real usage and alert data to reduce false alerts and interruptions.",
        },
        {
          number: "06",
          title: "Monitoring & Response",
          description:
            "Reviews DLP alerts and policy violations to investigate and address potential exposure.",
        },
        {
          number: "07",
          title: "Reporting & Audit Trails",
          description:
            "Maintains activity records and reports for internal reviews and compliance audits.",
        },
        {
          number: "08",
          title: "Ongoing Support & Review",
          description:
            "Updates policies as your team, applications and business requirements change.",
        },
      ],
    },
    {
      id: "impact",
      type: "choices",
      columns: 3,
      head: {
        tag: "Business impact",
        heading: "What Changes Once\nDLP Is Running",
        highlightLast: 3,
        subhead:
          "Reliable data loss prevention turns data protection policies into practical controls.",
      },
      groups: [
        {
          items: [
            {
              image: {
                src: `${IMG}/dlp-impact4.webp`,
                alt: "Hand stopping a row of falling dominoes",
                width: 900,
                height: 575,
              },
              badge: "01",
              title: "Fewer Accidental Leaks",
              text: {
                text: "Everyday mistakes are identified and controlled by policy before sensitive information is exposed.",
              },
            },
            {
              image: {
                src: `${IMG}/dlp-impact5.webp`,
                alt: "Laptop, desktop, tablet and phones showing the same dashboard",
                width: 900,
                height: 575,
              },
              badge: "02",
              title: "Clear Audit Evidence",
              text: {
                text: "Policy actions and relevant activity are recorded, giving a useful trail for internal reviews and audits.",
              },
            },
            {
              image: {
                src: `${IMG}/dlp-impact1.webp`,
                alt: "Secured cloud with a shield and server icon over a network",
                width: 900,
                height: 575,
              },
              badge: "03",
              title: "Lower Breach Exposure",
              text: {
                text: "Better visibility and control over sensitive transfers reduce the risk of unauthorized exposure.",
              },
            },
            {
              image: {
                src: `${IMG}/dlp-impact2.webp`,
                alt: "Glowing warning alert symbol on a dark screen",
                width: 900,
                height: 575,
              },
              badge: "04",
              title: "Faster Incident Response",
              text: {
                text: "Security teams see policy violations and potential exposure, so incidents are investigated more efficiently.",
              },
            },
            {
              image: {
                src: `${IMG}/dlp-impact6.webp`,
                alt: "Business partners shaking hands with a thumbs up",
                width: 900,
                height: 575,
              },
              badge: "05",
              title: "Stronger Client Trust",
              text: {
                text: "Partners and clients gain confidence when a business shows responsible data handling.",
              },
            },
            {
              image: {
                src: `${IMG}/dlp-impact3.webp`,
                alt: "Relaxed employee leaning back at a home office desk",
                width: 900,
                height: 575,
              },
              badge: "06",
              title: "Reduced Compliance Effort",
              text: {
                text: "Central policies, activity records and reports cut the manual work in data protection reviews.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "partners",
      type: "partners",
      head: {
        tag: "Our partners",
        heading: "DLP Technology\nPartners",
        highlightLast: 1,
        subhead: "",
      },
      logos: [
        {
          src: `${IMG}/dlp-logo-microsoft.webp`,
          alt: "Microsoft logo",
          width: 308,
          height: 80,
        },
        {
          src: `${IMG}/dlp-logo-acronis.webp`,
          alt: "Acronis logo",
          width: 298,
          height: 80,
          href: "/acronis-dlp",
        },
        {
          // from cybersecurity/partner-safetica.svg, trimmed to the same 80px height as the other logos
          src: `${IMG}/dlp-logo-safetica.webp`,
          alt: "Safetica logo",
          width: 344,
          height: 80,
          href: "/safetica-dlp-solutions",
        },
        {
          src: `${IMG}/dlp-logo-sophos.webp`,
          alt: "Sophos logo",
          width: 357,
          height: 80,
        },
        {
          src: `${IMG}/dlp-logo-proofpoint.webp`,
          alt: "Proofpoint logo",
          width: 316,
          height: 80,
        },
        {
          src: `${IMG}/dlp-logo-symantec.webp`,
          alt: "Symantec logo",
          width: 258,
          height: 80,
        },
      ],
      links: [
        {
          title: "Acronis DLP",
          text: "Advanced DLP add-on for Acronis Cyber Protect Cloud.",
          href: "/acronis-dlp",
        },
        {
          title: "Safetica DLP",
          text: "Endpoint-focused DLP & insider risk protection.",
          href: "/safetica-dlp-solutions",
        },
      ],
    },
    {
      id: "why",
      type: "roles",
      head: {
        tag: "Why choose us",
        heading: "Strategic Data Loss\nPrevention Expertise in Dubai",
        highlightLast: 4,
        subhead:
          "What GS IT brings to a DLP deployment designed for businesses in the UAE.",
      },
      items: [
        {
          dark: true,
          icon: "SlidersHorizontal",
          title: "Policies Built Around Real Workflows",
          text: "Controls target high-risk activities while standard business workflows continue smoothly.",
        },
        {
          icon: POLICY_ICON,
          title: "UAE Compliance Alignment",
          text: "We consider applicable UAE data protection requirements and relevant international standards when planning policies.",
        },
        {
          icon: "RefreshCw",
          title: "Continuous Policy Refinement",
          text: "Regular reviews keep protection relevant while reducing unnecessary alerts and false positives.",
        },
        {
          icon: "Layers2",
          title: "All-Channel Threat Defense",
          text: "Endpoints, email, cloud applications and supported network traffic covered under one framework.",
        },
        {
          icon: "MapPin",
          title: "Engineers You Can Reach",
          text: "Dubai-based experts provide technical help, with on-site support when remote support is not enough.",
        },
        {
          icon: "ChartLine",
          title: "Advanced Security Insights",
          text: "Reports show data protection activity, policy violations and relevant incident history.",
        },
      ],
    },
    {
      type: "cta",
      id: "contact",
      tag: "Get started",
      heading: "Is your sensitive data\nactually under control?",
      image: `${IMG}/lively-team.webp`, // WebP of "Lively Team Collaboration Meeting (1).png" (2.2 MB), same size
      imageAlt: "Team members smiling and talking around a table during a meeting",
      highlightLast: 3,
      text: "Schedule a brief consultation to evaluate your current data paths. We’ll then build a deployment plan that fits your environment.",
      button: { text: "Request a data risk review", href: FORM, hideUrl: true },
      checks: [
        "Full data discovery assessment",
        "Policies mapped to your channels",
        "Compliance-supporting reporting",
        "Ongoing tuning support",
      ],
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Data protection & recovery",
        heading: "Related Data Protection\nServices",
        highlightLast: 1,
        subhead:
          "DLP stops data leaving. Encryption and backup protect it when devices are lost or systems fail.",
      },
      items: [
        {
          href: "/device-encryption",
          image: `${IMG}/encryption-related.webp`,
          title: "Device & Data Encryption",
          text: "Keep data on lost or stolen devices unreadable.",
        },
        {
          href: "/backup-as-a-service",
          image: `${IMG}/baas-related.webp`,
          title: "Backup as a Service",
          text: "Managed, monitored backups with tested restores.",
        },
        {
          href: "/business-continuity-disaster-recovery-dubai",
          image: `${IMG}/bcdr-related.webp`,
          title: "Business Continuity & Disaster Recovery",
          text: "Keep operations running and bring IT back after an incident.",
        },
      ],
    },
    {
      id: "faq",
      type: "faq",
      left: 5,
      head: {
        tag: "FAQs",
        heading: "Common Questions on\nDLP Solutions",
        highlightLast: 2,
        subhead: "",
        contact: true,
      },
      items: [
        {
          question: "What are DLP solutions & why does my business need them?",
          answer:
            "DLP solutions are tools and policies that help prevent sensitive data from leaving your business without authorization. Most companies in Dubai handle client records, financial details and confidential business information that need protecting. Data loss prevention solutions show you where that data moves and let you control risky transfers.",
        },
        {
          question:
            "How is data loss prevention different from a firewall or antivirus?",
          answer:
            "Data loss prevention focuses on the content being shared or transferred, rather than only on threats trying to enter your network. A firewall controls network traffic, and antivirus software identifies malicious files and programs. DLP inspects sensitive information shared through email, uploads and file transfers to help prevent unauthorized sharing.",
          links: [
            { text: "firewall", href: "/next-generation-firewall" },
            { text: "antivirus software", href: "/endpoint-security" },
          ],
        },
        {
          question: "What types of data can DLP tools detect?",
          answer:
            "DLP tools can detect structured data such as identification numbers and payment card details. They can also identify sensitive information in documents, spreadsheets and supported scanned images. Detection accuracy depends on the features and policies configured in the selected data loss prevention software.",
        },
        {
          question: "Will DLP software slow down how my team works day to day?",
          answer:
            "Well-configured data loss prevention software runs in the background and steps in only when a defined policy is triggered. GS IT tunes alert thresholds and policy settings during deployment to minimize unnecessary interruptions while keeping appropriate data protection controls in place.",
        },
        {
          question:
            "Can DLP solutions help with UAE data protection compliance?",
          answer:
            "Yes. DLP solutions support data protection practices by helping organizations monitor sensitive information, control unauthorized transfers and keep relevant activity records. These controls can contribute to meeting applicable UAE data protection requirements, but DLP alone does not guarantee regulatory compliance.",
        },
        {
          question: "What does GS IT do during a DLP deployment?",
          answer:
            "GS IT starts with data discovery to map where sensitive information lives and how it is used. We then design policies around your actual workflows, deploy the selected solution, configure protection rules and provide the agreed documentation, training and support.",
        },
        {
          question:
            "Is there a best DLP solution for small businesses, or is DLP only for large enterprises?",
          answer:
            "There is no single best DLP solution for every small business. The right setup depends on team size, data sensitivity, existing systems and security requirements. GS IT helps businesses of all sizes select and configure a solution based on their actual data protection needs.",
        },
        {
          question: "How long does it take to deploy DLP in Dubai?",
          answer:
            "A focused deployment covering core channels typically takes a few weeks from initial assessment to go-live. A full rollout across endpoint, email, cloud and network layers may take longer, depending on the number of users, systems, locations and integrations involved.",
        },
        {
          question: "What happens when a DLP policy flags a potential leak?",
          answer:
            "Depending on the configured policy, the system may block the action, restrict the transfer, generate an alert or require additional approval. The responsible security or IT team then reviews the event to decide the appropriate response.",
        },
        {
          question:
            "Does GS IT provide ongoing support after the DLP system goes live?",
          answer:
            "Yes. GS IT provides technical support and policy review services after deployment. Ongoing monitoring, policy tuning and incident response support depend on the selected solution and the agreed AMC or managed services scope.",
          links: [
            { text: "AMC", href: "/it-amc-dubai" },
            { text: "managed services", href: "/managed-it-services-dubai" },
          ],
        },
        {
          question: "What affects the cost of a DLP solution?",
          answer:
            "Cost depends on the number of users and devices, the channels covered (endpoint, email, cloud and network), the DLP platform and license tier, and how much discovery, policy design and tuning your data needs. GS IT itemizes platform, scope, timeline and support in the deployment plan and quote.",
        },
        {
          question: "Do we still need DLP if we already use Microsoft 365?",
          answer:
            "Microsoft 365 includes DLP policies through Microsoft Purview, and what they cover depends on your license. A dedicated platform such as Acronis DLP or Safetica can cover channels that your Microsoft 365 license does not. GS IT reviews your licenses and data channels during discovery and recommends the combination that fits.",
          links: [
            { text: "Microsoft Purview", href: "/microsoft-purview" },
            { text: "Acronis DLP", href: "/acronis-dlp" },
            { text: "Safetica", href: "/safetica-dlp-solutions" },
          ],
        },
      ],
    },
  ],
  // Closing form: photo layout with the copy and next steps over the hero photo
  contact: {
    tag: "Free consultation",
    heading: "Book Your Data\nRisk Audit",
    highlightLast: 2,
    text: "Tell us about your team, systems and the data you need to protect. We’ll map where it moves today and recommend a DLP setup that fits.",
    contacts: [
      {
        label: "Call us",
        text: contactData.phone,
        href: contactData.phoneHref,
      },
      {
        label: "Email us",
        text: contactData.email,
        href: contactData.emailHref,
      },
    ],
    formId: "get-in-touch",
    formTitle: "Request a Data Risk Review",
    formSub: "Tell us about your data and we’ll map where it moves today.",
    submit: "Request a Data Risk Review",
    image: `${IMG}/dlp-hero.webp`,
    narrowForm: true,
    steps: [
      {
        title: "Data discovery assessment",
        text: "We map where sensitive data lives and how it moves.",
      },
      {
        title: "Policies mapped to your channels",
        text: "Endpoint, email, cloud and network rules around real workflows.",
      },
      {
        title: "Deployment plan & quote",
        text: "Platform, scope, timeline and support, itemized.",
      },
    ],
  },
};
