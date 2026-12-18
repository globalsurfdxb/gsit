// Generated word for word from the design handoff (html/gsit-cybersecurity-handoff/pages/dlp-solutions.html).
// Images: public/assets/images/dlp-solutions. Icons: lucide names where lucide has the same icon, otherwise the design's SVG.
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";

const SLUG = "dlp-solutions";
const IMG = `/assets/images/${SLUG}`;
const URL = `${SITE}/${SLUG}`;
const NAME = "Data Loss Prevention (DLP)";
const TITLE = "DLP Solutions in Dubai | Data Loss Prevention Services | GS IT";
const DESCRIPTION =
  "Data loss prevention (DLP) solutions in Dubai: endpoint, email, cloud and network DLP, data discovery, policy tuning and audit-ready reporting from GS IT, protecting UAE businesses since 2013.";
const SHARE_TITLE = "DLP Solutions in Dubai | GS IT";
const SHARE_DESCRIPTION = "Endpoint, email, cloud and network data loss prevention for UAE businesses, with data discovery, policy tuning and audit-ready reporting.";
const HERO_ALT = "Laptop protected by a security shield with email, file, USB and cloud icons in a Dubai office";
const OG_IMAGE = `${IMG}/${SLUG}-og.jpg`;
const FORM = "#get-in-touch";

// No matching lucide icon: USB drive, three linked nodes, target with a sweep line, shield with two lines
const USB_ICON = '<path d="M9 2h6v6H9z"/><rect x="7" y="8" width="10" height="14" rx="2"/><path d="M11 4.5h.01M13 4.5h.01"/>';
const NETWORK_ICON =
  '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5 6.5 17M12 11.5l5.5 5.5"/>';
const RADAR_ICON = '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 18 6"/><circle cx="12" cy="12" r="1"/>';
const POLICY_ICON = '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="M9 11h6M9 14h4"/>';

const addressed = (text: string) => ({ label: "Addressed by:", text });

export const dlpSolutions: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots:
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogSiteName: "GS IT",
    ogLocale: "en_US",
    ogTitle: SHARE_TITLE,
    ogDescription: SHARE_DESCRIPTION,
    image: OG_IMAGE,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: HERO_ALT,
    twitterTitle: SHARE_TITLE,
    twitterDescription: SHARE_DESCRIPTION,
  },
  hero: {
    tag: "Data loss prevention services · Dubai, UAE · Since 2013",
    heading: "Know Where Your Data Goes:\nDLP Solutions in Dubai",
    highlightLast: 4,
    description:
      "Sensitive data moves through emails, laptops and cloud apps every working hour. GS IT keeps that movement visible and controlled under one consistent policy across your business, tuned after go-live to cut false alerts.",
    buttons: [
      { text: "Book your data risk audit", href: FORM, outline: false },
      { text: "Explore DLP channels", href: "#offer", outline: true },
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
        link: { text: "Book your data risk audit", href: FORM },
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
          "Eight steps in four phases, following established DLP best practice from discovery to ongoing reporting.",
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
        { text: "Safetica", href: "/safetica-dlp-solutions" },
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
          text: "Data loss prevention built into Acronis Cyber Protect.",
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
      image: `${IMG}/Lively-team.png`,
      highlightLast: 3,
      text: "Schedule a brief consultation to evaluate your current data paths. We’ll then build a deployment plan that fits your environment.",
      button: { text: "Request a data risk review", href: FORM },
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
        subhead: `Can’t find your question? Call ${contactData.phone} or email ${contactData.email}.`,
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
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      alternateName: "GS IT (Global Surf IT Infrastructure)",
      slogan: "One Partner. Every Layer of Your IT.",
      description:
        "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
      url: `${SITE}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/logo.svg`,
        width: 136,
        height: 41,
      },
      image: `${SITE}/assets/images/logo.svg`,
      telephone: contactData.phone,
      email: contactData.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        postalCode: "13653",
        addressCountry: "AE",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 25.117789,
        longitude: 55.390675,
      },
      hasMap:
        "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:30",
          closes: "17:30",
        },
      ],
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      sameAs: [
        "https://twitter.com/gsituae",
        "https://www.facebook.com/gsituae/",
        "https://www.linkedin.com/company/gsituae/",
        "https://www.instagram.com/gsituae/",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "GS IT",
        publisher: { "@id": `${SITE}/#organization` },
      },
      publisher: { "@id": `${SITE}/#organization` },
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      mainEntity: { "@id": `${URL}#service` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${URL}#primaryimage`,
        url: `${SITE}${OG_IMAGE}`,
        width: 1200,
        height: 630,
        caption: HERO_ALT,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cybersecurity",
          item: `${SITE}/cyber-security-solutions-dubai`,
        },
        { "@type": "ListItem", position: 3, name: NAME, item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Data Loss Prevention (DLP) Solutions in Dubai",
      serviceType: "Data loss prevention (DLP)",
      description:
        "Data discovery and classification, DLP policy design, deployment across endpoints, email, cloud and SaaS apps and network traffic, user awareness, policy tuning, monitoring and audit-ready reporting for businesses in Dubai and the UAE.",
      url: URL,
      image: `${SITE}${OG_IMAGE}`,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: { "@id": `${SITE}/#organization` },
      areaServed: {
        "@type": "City",
        name: "Dubai",
        containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
      },
      audience: {
        "@type": "BusinessAudience",
        name: "Businesses in Dubai and the UAE",
      },
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Device and data encryption",
          url: `${SITE}/device-encryption`,
        },
        {
          "@type": "Service",
          name: "Backup as a Service",
          url: `${SITE}/backup-as-a-service`,
        },
        {
          "@type": "Service",
          name: "Business continuity and disaster recovery",
          url: `${SITE}/business-continuity-disaster-recovery-dubai`,
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Data loss prevention services",
        itemListElement: [
          "Endpoint DLP",
          "Email DLP",
          "Cloud & SaaS DLP",
          "Network DLP",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      // mainEntity is rebuilt from the visible FAQ by solutionJsonLd, so the two always match
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      isPartOf: { "@id": `${URL}#webpage` },
      mainEntity: [],
    },
  ],
};
