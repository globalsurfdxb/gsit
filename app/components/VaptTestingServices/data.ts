import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { CyberPageData } from "@/app/components/CyberServices/types";

// Page content for /vapt-testing-services. Head tags and JSON-LD are in ./seo.ts.
// fillPortfolio fills the {phone} / {phone_href} tokens.
const data = fillPortfolio<CyberPageData>({
  slug: "vapt-testing-services",
  hero: {
    tag: "Cybersecurity · Detect & Respond",
    heading: "VAPT Services\nin Dubai",
    highlightLast: 2,
    subheading: "Identify security weaknesses. Test your defenses. Understand your risks.",
    description: "Security weaknesses in networks, applications and IT infrastructure can expose your business to cyber threats. GS IT helps businesses in Dubai define their VAPT requirements and explore suitable specialist providers for authorized security testing.",
    backgroundImage: "/assets/images/cybersecurity/security-pages/vapt-assessment-dashboard.webp",
    backgroundImageAlt: "Security assessment dashboard with risk alerts beside a shield and magnifying glass",
    mobbanner: "/assets/images/cybersecurity/security-pages/vapt-assessment-dashboard.webp",
    mobbannerAlt: "Security assessment dashboard with risk alerts beside a shield and magnifying glass",
    buttons: [
      {
        text: "Discuss Your Requirements",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#vp-quote",
      },
      {
        text: "Call {phone}",
        icon: "ArrowRight",
        bgButton: "bg-white",
        dark: false,
        href: "{phone_href}",
      },
    ],
    points: [],
  },
  sections: [
    {
      id: "vp-overview",
      head: {
        tag: "Overview",
        heading: "Vulnerability Assessment\n& Penetration Testing",
        highlightLast: 3,
        subhead: "VAPT identifies and evaluates security weaknesses across IT systems, networks and applications.",
      },
      type: "overview",
      paragraphs: [
        "A vulnerability assessment identifies and prioritizes known security weaknesses. Penetration testing goes further by safely testing selected weaknesses through an authorized engagement to understand their potential impact.",
      ],
      list: [
        {
          n: "01",
          kicker: "GS IT’s role",
          title: "Clear requirements. Suitable specialist providers.",
          text: "GS IT helps businesses understand their testing requirements, define the assessment scope and explore suitable specialist providers for delivery.",
        },
      ],
      callout: {
        strong: "Important:",
        text: "GS IT does not conduct VAPT testing in-house. Testing is delivered by a selected third-party provider under a separately agreed engagement.",
      },
      image: {
        src: "/assets/images/cybersecurity/security-pages/vapt-hero-pen-tester.webp",
        alt: "Penetration tester reviewing code and a network map across several screens",
        width: 1600,
        height: 900,
      },
    },
    {
      id: "vp-risks",
      head: {
        tag: "Business risks",
        heading: "What Can Unidentified Security\nWeaknesses Put at Risk?",
        highlightLast: 4,
        subhead: "Without a defined assessment, security gaps can remain hidden across the systems your business depends on.",
      },
      type: "cards",
      items: [
        {
          icon: "<rect x=\"9\" y=\"2\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7v5M5 17v-3h14v3\"/>",
          title: "Exposed Network Services",
          text: "Internet-facing systems and internal network components may contain weaknesses that are not visible without a defined security assessment.",
        },
        {
          icon: "<path d=\"M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16\"/>",
          title: "Application Security Gaps",
          text: "Web applications, mobile apps and APIs may contain weaknesses affecting authentication, access control and data handling.",
        },
        {
          icon: "<path d=\"M5 21V4M5 4h11l-2 4 2 4H5\"/>",
          title: "Unclear Security Priorities",
          text: "Without validated findings and risk ratings, teams may struggle to identify which security issues need attention first.",
        },
        {
          icon: "<path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><path d=\"M14 3v6h6M8 13h8M8 17h5\"/>",
          title: "Limited Testing Evidence",
          text: "Organizations may lack documented findings and technical evidence to support security reviews and improvement decisions.",
        },
      ],
    },
    {
      id: "vp-services",
      head: {
        tag: "Testing services",
        heading: "VAPT Testing Across\nYour IT Environment",
        highlightLast: 3,
        subhead: "Assess different parts of your business technology environment through authorized security testing based on your requirements.",
      },
      note: "Testing coverage depends on the assets, applications and environments included in the authorized engagement.",
      type: "cards",
      items: [
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"7\" rx=\"1.5\"/><path d=\"M7 6.5h.01M7 17.5h.01\"/>",
          title: "Network & Infrastructure Testing",
          text: "Assess agreed internal and external networks, servers, firewalls, routers and exposed network services for security weaknesses.",
        },
        {
          icon: "<path d=\"M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16\"/>",
          title: "Web Application Testing",
          text: "Test web applications for weaknesses involving authentication, access control, input validation and application security.",
        },
        {
          icon: "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>",
          title: "Mobile Application Testing",
          text: "Assess agreed Android and iOS applications and their supporting services for potential security weaknesses.",
        },
        {
          icon: "<path d=\"M4 7h16M4 12h16M4 17h10\"/><circle cx=\"18\" cy=\"17\" r=\"2\"/>",
          title: "API Penetration Testing",
          text: "Evaluate APIs for security issues involving access controls, authentication, data exposure and request handling.",
        },
        {
          icon: "<path d=\"M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 8a4.5 4.5 0 0 1-.5 10z\"/>",
          title: "Cloud Penetration Testing",
          text: "Assess agreed cloud environments, configurations, access controls and exposed services for security risks.",
        },
        {
          icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01\"/>",
          title: "Wireless Network Testing",
          text: "Evaluate business Wi-Fi networks, authentication methods, encryption and wireless configurations.",
        },
      ],
    },
    {
      id: "vp-scope",
      head: {
        tag: "Assessment scope",
        heading: "Internal & External\nSecurity Testing",
        highlightLast: 2,
        subhead: "VAPT can assess both internal and external environments, depending on your organization’s requirements and the agreed testing scope.",
      },
      note: "Systems, testing methods, exclusions and access conditions must be documented and authorized before testing begins.",
      type: "scope",
      cards: [
        {
          dark: false,
          label: "Inside the network",
          title: "Internal",
          muted: "testing",
          text: "Examines selected systems and network components from within the organization’s network.",
        },
        {
          dark: true,
          label: "Internet-facing",
          title: "External",
          muted: "testing",
          text: "Evaluates approved internet-facing systems, services and network assets.",
        },
      ],
    },
    {
      id: "vp-process",
      head: {
        tag: "Engagement process",
        heading: "How a VAPT\nEngagement Works",
        highlightLast: 2,
        subhead: "A structured engagement helps ensure that security testing is authorized, controlled and aligned with your business requirements.",
      },
      type: "steps",
      items: [
        {
          number: "01",
          title: "Scope definition",
          description: "Identify the systems, networks, applications and assets to be assessed.",
        },
        {
          number: "02",
          title: "Authorization",
          description: "Agree on permissions, methods, timelines, limitations and escalation contacts.",
        },
        {
          number: "03",
          title: "Security testing",
          description: "The selected specialist provider conducts the agreed assessment and testing.",
        },
        {
          number: "04",
          title: "Findings & reporting",
          description: "Review validated findings, technical evidence, severity and potential business impact.",
        },
        {
          number: "05",
          title: "Recommendations",
          description: "Receive corrective actions and arrange optional retesting where agreed.",
        },
      ],
    },
    {
      id: "vp-report",
      head: {
        tag: "Reporting",
        heading: "What Does a VAPT\nReport Include?",
        highlightLast: 2,
        subhead: "A VAPT report helps your organization understand identified security weaknesses and determine which actions should be prioritized.",
      },
      note: "Report format and deliverables vary by provider and the agreed engagement scope.",
      type: "numbered",
      items: [
        {
          title: "Executive summary",
          text: "Overview of the assessment, scope and key findings.",
        },
        {
          title: "Identified vulnerabilities",
          text: "Security weaknesses discovered within the agreed scope.",
        },
        {
          title: "Risk ratings",
          text: "Severity classifications to help prioritize findings.",
        },
        {
          title: "Technical evidence",
          text: "Supporting details for validated findings.",
        },
        {
          title: "Business impact",
          text: "Potential consequences of identified weaknesses.",
        },
        {
          title: "Recommendations",
          text: "Suggested actions to address the findings.",
        },
        {
          title: "Retest results",
          text: "Verification status where retesting is included.",
        },
      ],
    },
    {
      id: "vp-support",
      head: {
        tag: "GS IT support",
        heading: "Finding the Right VAPT\nAssessment for Your Business",
        highlightLast: 4,
        subhead: "GS IT helps businesses understand their assessment requirements and explore suitable third-party providers for service delivery.",
      },
      note: "The delivery team, testing approach and engagement responsibilities are confirmed during scoping. Testing is carried out by qualified security professionals under written authorization and the agreed engagement scope.",
      type: "steps",
      items: [
        {
          number: "01",
          title: "Understand requirements",
          description: "Identify the systems, applications and infrastructure that need security testing.",
        },
        {
          number: "02",
          title: "Define the scope",
          description: "Clarify testing areas, engagement boundaries and expected deliverables.",
        },
        {
          number: "03",
          title: "Explore providers",
          description: "Consider third-party providers based on their testing capabilities and your requirements.",
        },
        {
          number: "04",
          title: "Support coordination",
          description: "Help discuss scope, timelines, reporting and retesting arrangements with the selected provider.",
        },
      ],
      proc: {
        image: {
          src: "/assets/images/cybersecurity/security-pages/vapt-scoping-meeting.webp",
          alt: "GS IT consultant reviewing a network diagram with a client to define the VAPT scope",
          width: 1536,
          height: 1024,
        },
        caption: "Scope first, then testing.",
        title: "Discuss your VAPT requirements with GS IT",
        text: "Understand which systems need testing and explore suitable specialist providers for your vulnerability assessment and penetration testing requirements.",
        buttons: [
          {
            text: "Discuss Your Requirements",
            href: "#vp-quote",
            outline: false,
          },
          {
            text: "Call {phone}",
            href: "{phone_href}",
            outline: true,
          },
        ],
        checks: [
          "Systems & apps to test",
          "Scope & deliverables defined",
          "Suitable providers explored",
          "Retesting arrangements agreed",
        ],
      },
    },
    {
      id: "vp-providers",
      head: {
        tag: "Provider research",
        heading: "Explore Specialist\nVAPT Providers",
        highlightLast: 2,
        subhead: "",
      },
      note: "",
      type: "providers",
      cards: [
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-help-ag.webp",
            alt: "Help AG logo",
            width: 119,
            height: 36,
          },
          vendor: "Help AG",
          title: "External & Internal VAPT",
          blocks: [
            {
              text: "Assesses internet-facing assets and internal infrastructure. Separate web and mobile assessments are also available.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-ncc-group.webp",
            alt: "NCC Group logo",
            width: 110,
            height: 36,
          },
          vendor: "NCC Group",
          title: "Penetration Testing Services",
          blocks: [
            {
              text: "Combines automated checks with manual testing across applications and infrastructure. Reports findings with recommendations for remediation.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-rapid7.webp",
            alt: "Rapid7 logo",
            width: 212,
            height: 36,
          },
          vendor: "Rapid7",
          title: "Penetration Testing Services",
          blocks: [
            {
              text: "Offers point-in-time assessments of internal and external networks, web applications and wireless networks, with recommendations for improving security controls.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-trustwave-spiderlabs.webp",
            alt: "Trustwave SpiderLabs logo",
            width: 127,
            height: 36,
          },
          vendor: "Trustwave SpiderLabs",
          title: "Enterprise Penetration Testing",
          blocks: [
            {
              text: "Supports large testing programs across networks, applications and devices, with centralized findings and remediation tracking.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-clouds-dubai.webp",
            alt: "Clouds Dubai logo",
            width: 92,
            height: 36,
          },
          vendor: "Clouds Dubai",
          title: "VAPT Services",
          blocks: [
            {
              text: "Offers assessments for internal and external networks, web applications and APIs. Its network assessment includes risk-rated findings and recommended fixes.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-wattlecorp.webp",
            alt: "Wattlecorp logo",
            width: 40,
            height: 36,
          },
          vendor: "Wattlecorp",
          title: "Penetration Testing & VAPT Services",
          blocks: [
            {
              text: "Offers assessments for web and mobile applications, APIs, networks and cloud applications. Lists secure code review and an annual testing program separately.",
            },
          ],
        },
      ],
      cols: 3,
    },
    {
      id: "vp-outcomes",
      head: {
        tag: "Business outcomes",
        heading: "Understand & Evaluate\nYour Security Risks",
        highlightLast: 3,
        subhead: "",
      },
      type: "cards",
      items: [
        {
          icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-4-4\"/>",
          title: "Identify Weaknesses",
          text: "Understand potential vulnerabilities across networks, applications and infrastructure.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
          title: "Validate Selected Risks",
          text: "Use controlled testing to evaluate the potential impact of selected weaknesses.",
        },
        {
          icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
          title: "Protect Applications",
          text: "Assess applications and services that support business operations and handle information.",
        },
        {
          icon: "<path d=\"M3 17l6-6 4 4 8-8M15 7h6v6\"/>",
          title: "Guide Improvements",
          text: "Use technical findings and recommendations to guide corrective actions.",
        },
        {
          icon: "<path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><path d=\"M14 3v6h6M8 13h8M8 17h5\"/>",
          title: "Support Security Reviews",
          text: "Maintain documented findings for applicable internal, customer and regulatory reviews.",
        },
      ],
    },
    {
      id: "vp-uae",
      head: {
        tag: "Dubai & UAE",
        heading: "VAPT for Businesses in\nDubai & the UAE",
        highlightLast: 4,
        subhead: "",
      },
      type: "text",
      paragraphs: [
        "Businesses across the UAE rely on networks, cloud platforms, business applications and connected IT infrastructure. Security testing can help assess weaknesses in these environments and support better-informed security decisions.",
        "For organizations subject to applicable UAE cybersecurity requirements, VAPT may form part of wider security assessment activities. Requirements depend on the organization, sector and relevant regulatory framework.",
      ],
      buttons: [
        {
          text: "Discuss Your Requirements",
          href: "#vp-quote",
          outline: false,
        },
      ],
    },
    {
      id: "vp-related",
      head: {
        tag: "Related services",
        heading: "Related\nSecurity Services",
        highlightLast: 2,
        subhead: "Other GS IT cybersecurity services that work alongside this one.",
      },
      type: "related",
      items: [
        {
          href: "/xdr-solutions-dubai",
          image: "/assets/images/cybersecurity/security-pages/xdr-hero-data-hub.webp",
          title: "XDR solutions",
          text: "Correlated detection across endpoints, identity, email & cloud.",
        },
        {
          href: "/soc-as-a-service",
          image: "/assets/images/cybersecurity/security-pages/soc-hero-shield.webp",
          title: "Managed SOC & MDR",
          text: "Monitoring, investigation & response support.",
        },
        {
          href: "/vulnerability-management",
          image: "/assets/images/cybersecurity/security-pages/vm-hero-risk-desk.webp",
          title: "Vulnerability management",
          text: "Find, prioritize & track security weaknesses.",
        },
      ],
    },
    {
      id: "vp-faq",
      head: {
        tag: "FAQs",
        heading: "VAPT\nQuestions",
        highlightLast: 1,
        subhead: "",
        contact: true,
      },
      type: "faq",
      items: [
        {
          question: "What is VAPT in cybersecurity?",
          answer: "VAPT stands for Vulnerability Assessment and Penetration Testing. It combines the identification of security weaknesses with controlled testing of selected vulnerabilities to understand their potential impact.",
        },
        {
          question: "What is the difference between vulnerability assessment and penetration testing?",
          answer: "A vulnerability assessment identifies and prioritizes security weaknesses. Penetration testing goes further by attempting to validate selected weaknesses through controlled and authorized testing.",
        },
        {
          question: "What systems can be tested through VAPT?",
          answer: "Depending on the agreed scope, VAPT can cover internal and external networks, servers, web applications, mobile applications, APIs, cloud environments and wireless networks.",
        },
        {
          question: "How does a VAPT assessment work?",
          answer: "The engagement begins with scope definition and written authorization. The provider then conducts the agreed testing, validates findings and prepares a report with risk ratings and remediation recommendations.",
        },
        {
          question: "What is included in a VAPT report?",
          answer: "A VAPT report typically includes an executive summary, identified vulnerabilities, severity ratings, technical evidence, potential business impact and recommended corrective actions. Retest results may be included if agreed.",
        },
        {
          question: "How often should a business conduct VAPT?",
          answer: "Frequency depends on the organization’s risk profile, applicable compliance requirements, system changes and security policies. Some frameworks specify assessment intervals or require testing after significant changes.",
        },
        {
          question: "Is VAPT mandatory for businesses in Dubai?",
          answer: "Requirements depend on the organization, industry and applicable regulatory framework. Certain regulated or government-related environments have specific security assessment requirements. There is no single requirement that applies to every business.",
        },
        {
          question: "Does GS IT perform VAPT testing directly?",
          answer: "No. GS IT does not perform VAPT in-house. We help businesses understand their testing requirements and explore suitable specialist third-party providers for assessment delivery.",
        },
      ],
    },
  ],
  cta: {
    id: "vp-quote",
    image: "/assets/images/cybersecurity/security-pages/vapt-assessment-dashboard.webp",
    tag: "Free consultation",
    heading: "Discuss Your VAPT\nRequirements With GS IT",
    highlightLast: 4,
    lead: "Understand which systems need testing and explore suitable specialist providers for your vulnerability assessment and penetration testing requirements.",
    steps: [
      {
        title: "Tell us what to test",
        text: "Networks, applications, APIs, cloud or Wi-Fi.",
      },
      {
        title: "Define the scope",
        text: "Testing areas, boundaries and expected deliverables.",
      },
      {
        title: "Explore providers",
        text: "Suitable specialist providers for your requirements.",
      },
    ],
    contacts: [
      {
        href: "{phone_href}",
        text: "{phone}",
      },
      {
        href: "mailto:hello@gs-it.ae",
        text: "hello@gs-it.ae",
      },
    ],
    formTitle: "Discuss Your VAPT Requirements",
    formSub: "Tell us which systems need testing and any deadlines or compliance drivers.",
    select: {
      name: "Service",
      label: "What do you need?",
      empty: "Select a service",
      options: [
        "Network or infrastructure testing",
        "Web or mobile application testing",
        "API or cloud testing",
        "Retest after remediation",
        "Other",
      ],
    },
    messageLabel: "What needs testing?",
    messagePlaceholder: "Customer portal, 2 APIs and external network, needed before an audit in…",
    submit: "Get a Free Consultation",
  },
});

export default data;
