import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { CyberPageData } from "@/app/components/CyberServices/types";

// Page content for /soc-as-a-service. Head tags and JSON-LD are in ./seo.ts.
// fillPortfolio fills the {phone} / {phone_href} tokens.
const data = fillPortfolio<CyberPageData>({
  slug: "soc-as-a-service",
  hero: {
    tag: "Managed SOC & MDR Services · Dubai, UAE",
    heading: "Managed SOC & MDR\nServices in Dubai",
    highlightLast: 3,
    subheading: "24/7 security monitoring, threat detection & incident response.",
    description: "Strengthen your business security with Managed Security Operations Center (SOC) and Managed Detection and Response (MDR) services from GS IT. Extend your security capabilities with continuous monitoring, expert-led investigation and structured incident escalation, without building a complete in-house SOC team.",
    backgroundImage: "/assets/images/cybersecurity/security-pages/soc-hero-shield.webp",
    backgroundImageAlt: "Glowing security shield over a network of data signals",
    mobbanner: "/assets/images/cybersecurity/security-pages/soc-hero-shield.webp",
    mobbannerAlt: "Glowing security shield over a network of data signals",
    keypoints: [],
    buttons: [
      {
        text: "Discuss Your Requirements",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#sm-quote",
      },
      {
        text: "Call {phone}",
        icon: "ArrowRight",
        bgButton: "bg-white",
        dark: false,
        href: "{phone_href}",
      },
    ],
    points: [
      {
        value: "Security monitoring",
        desc: "Visibility across connected systems",
      },
      {
        value: "Threat investigation",
        desc: "Analysis of suspicious activity",
      },
      {
        value: "Response coordination",
        desc: "Escalation and approved actions",
      },
    ],
  },
  sections: [
    {
      id: "sm-overview",
      head: {
        tag: "What we do",
        heading: "Managed Security Operations\nfor Your Business",
        highlightLast: 3,
        subhead: "A managed SOC monitors security information and reviews alerts; MDR adds threat investigation, threat hunting and response support.",
      },
      type: "overview",
      paragraphs: [
        "A Managed Security Operations Center (SOC) monitors security information from connected systems, reviews alerts and helps identify potential security incidents. Managed Detection and Response (MDR) extends this capability through threat investigation, threat hunting and response support.",
        "GS IT helps businesses monitor agreed security data sources, validate alerts and investigate suspicious activity. The service can be aligned with your existing IT environment, security tools and response requirements.",
      ],
      list: [
        {
          n: "01",
          title: "Managed SOC",
          text: "Focuses on security monitoring, event review, alert triage and incident escalation across connected and agreed data sources.",
        },
        {
          n: "02",
          title: "Managed Detection & Response",
          text: "Adds managed threat investigation, proactive threat hunting and response support to help assess and address potential threats.",
        },
        {
          n: "03",
          title: "Coordinated security operations",
          text: "Brings monitoring, investigation, escalation and approved response actions into a defined operational process.",
        },
      ],
      cycle: {
        title: "Security operations lifecycle",
        steps: [
          {
            title: "Monitor",
            text: "Review events from connected sources",
          },
          {
            title: "Investigate",
            text: "Validate alerts and assess threats",
          },
          {
            title: "Escalate",
            text: "Notify the right customer contacts",
          },
          {
            title: "Respond",
            text: "Coordinate authorized response actions",
          },
        ],
      },
      image: {
        src: "/assets/images/cybersecurity/security-pages/soc-analyst-console.webp",
        alt: "Security analyst triaging alerts on a security operations console",
        width: 1448,
        height: 1086,
      },
      centered: true,
    },
    {
      id: "sm-problem",
      head: {
        tag: "The problem",
        heading: "The Risks of Unmonitored\nSecurity Events",
        highlightLast: 2,
        subhead: "Without continuous monitoring and investigation, suspicious activity can remain unnoticed or take longer to assess. Businesses with limited security resources may also struggle to manage alerts across multiple platforms.",
      },
      type: "cards",
      items: [
        {
          icon: "<path d=\"M12 3l10 18H2z\"/><path d=\"M12 10v5M12 18h.01\"/>",
          title: "Missed Security Alerts",
          text: "Important events can go unnoticed when alerts are not regularly reviewed and prioritized.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
          title: "Delayed Investigation",
          text: "Suspicious activity needs analysis to understand its source, scope and potential impact.",
        },
        {
          icon: "<path d=\"M12 3l9 5-9 5-9-5z\"/><path d=\"M3 13l9 5 9-5\"/>",
          title: "Fragmented Visibility",
          text: "Security information spread across systems can make related activity harder to identify.",
        },
        {
          icon: "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2 20v-1a7 7 0 0 1 14 0v1M16 4a3.5 3.5 0 0 1 0 7M22 20v-1a6 6 0 0 0-4-5.6\"/>",
          title: "Limited Security Resources",
          text: "Continuous monitoring and incident investigation require dedicated skills and operational time.",
        },
        {
          icon: "<path d=\"M5 21V4M5 4h11l-2 4 2 4H5\"/>",
          title: "Unclear Response Procedures",
          text: "Without defined escalation paths, teams may be uncertain about who should act.",
        },
      ],
    },
    {
      id: "sm-services",
      head: {
        tag: "What we offer",
        heading: "Managed SOC &\nMDR Services",
        highlightLast: 2,
        subhead: "Strengthen security operations with managed monitoring, threat investigation and incident response support aligned with your business requirements.",
      },
      type: "cards",
      items: [
        {
          icon: "<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
          title: "24/7 Security Monitoring",
          text: "Maintain visibility over connected IT environments through continuous monitoring based on the agreed service coverage. Review security events from supported systems to identify unusual activity and potential threats.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 12l6-6M12 3v3M12 12a4 4 0 1 0 4 4\"/>",
          title: "Threat Detection & Alert Triage",
          text: "Assess security alerts, validate suspicious activity and prioritize events according to their severity, context and potential business impact.",
        },
        {
          icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-4-4\"/>",
          title: "Threat Investigation & Hunting",
          text: "Investigate suspicious events to understand their origin, scope and potential impact. Proactive threat hunting can help identify malicious indicators across available security data.",
        },
        {
          icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
          title: "Incident Response & Containment",
          text: "Coordinate responses to confirmed incidents. Depending on the agreement and pre-approved permissions, actions may include isolating affected endpoints or coordinating remediation.",
        },
        {
          icon: "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2 20v-1a7 7 0 0 1 14 0v1M16 4a3.5 3.5 0 0 1 0 7M22 20v-1a6 6 0 0 0-4-5.6\"/>",
          title: "Security Escalation & Coordination",
          text: "Communicate incident details, severity, recommended actions and next steps to designated customer contacts through defined escalation procedures.",
        },
        {
          icon: "<path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><path d=\"M14 3v6h6M8 13h8M8 17h5\"/>",
          title: "Security Reporting & Recommendations",
          text: "Review monitoring activity, investigated incidents and security findings through agreed reporting to identify recurring issues and improvement opportunities.",
        },
      ],
    },
    {
      id: "sm-coverage",
      head: {
        tag: "Coverage",
        heading: "Security Environments Covered\nby Managed SOC",
        highlightLast: 3,
        subhead: "Managed SOC and MDR services can provide visibility across multiple parts of your IT environment, subject to supported integrations and the agreed service scope.",
      },
      note: "Monitoring coverage depends on deployed products, integration compatibility, available telemetry, licensing and the agreed service scope.",
      type: "cards",
      items: [
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"7\" rx=\"1.5\"/><path d=\"M7 6.5h.01M7 17.5h.01\"/>",
          title: "Endpoints & Servers",
          text: "Review endpoint and server alerts for suspicious behavior and potential indicators of compromise.",
        },
        {
          icon: "<rect x=\"9\" y=\"2\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7v5M5 17v-3h14v3\"/>",
          title: "Networks & Firewalls",
          text: "Assess available network and firewall events for unusual connections and suspicious traffic.",
        },
        {
          icon: "<path d=\"M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 8a4.5 4.5 0 0 1-.5 10z\"/>",
          title: "Cloud & Microsoft 365",
          text: "Investigate supported security activity across connected cloud services and workloads.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21v-1a8 8 0 0 1 16 0v1\"/>",
          title: "Identity & Access",
          text: "Review supported authentication and access events for unusual sign-in activity.",
        },
        {
          icon: "<path d=\"M12 3l9 5-9 5-9-5z\"/><path d=\"M3 13l9 5 9-5\"/>",
          title: "Security Platforms",
          text: "Bring compatible security alerts and information into monitoring and investigation workflows.",
        },
      ],
    },
    {
      id: "sm-flow",
      head: {
        tag: "Operational flow",
        heading: "How Managed SOC\n& MDR Works",
        highlightLast: 3,
        subhead: "A structured workflow helps ensure security events are monitored, investigated and escalated appropriately.",
      },
      type: "steps",
      items: [
        {
          number: "01",
          title: "Connect security data sources",
          description: "Integrate supported endpoints, servers, firewalls, networks, cloud platforms and other agreed security tools.",
        },
        {
          number: "02",
          title: "Monitor security events",
          description: "Review available alerts and events to identify unusual activity, suspicious behavior and potential threats.",
        },
        {
          number: "03",
          title: "Validate & investigate",
          description: "Assess relevant alerts, gather context and investigate suspicious activity to determine whether further action is required.",
        },
        {
          number: "04",
          title: "Escalate potential incidents",
          description: "Communicate identified incidents to designated customer contacts according to agreed severity levels and procedures.",
        },
        {
          number: "05",
          title: "Coordinate response actions",
          description: "Recommend or carry out authorized containment actions within the agreed service permissions.",
        },
        {
          number: "06",
          title: "Report & improve",
          description: "Provide agreed reports, incident summaries and recommendations to support ongoing security improvement.",
        },
      ],
      proc: {
        image: {
          src: "/assets/images/cybersecurity/security-pages/soc-operations-isometric.webp",
          alt: "Security operations team monitoring connected servers, cloud, laptops and data",
          width: 1536,
          height: 1024,
        },
        caption: "Monitored, investigated, escalated.",
        title: "Strengthen your business security operations",
        text: "Discuss your monitoring requirements, threat investigation needs and incident response expectations with GS IT. Identify a managed SOC and MDR approach aligned with your IT environment.",
        buttons: [
          {
            text: "Discuss Your Requirements",
            href: "#sm-quote",
            outline: false,
          },
          {
            text: "Call {phone}",
            href: "{phone_href}",
            outline: true,
          },
        ],
        checks: [
          "Data sources & coverage",
          "Escalation contacts defined",
          "Response permissions agreed",
          "Reporting you can review",
        ],
      },
    },
    {
      id: "sm-capabilities",
      head: {
        tag: "Key capabilities",
        heading: "Core Managed SOC\n& MDR Capabilities",
        highlightLast: 3,
        subhead: "Technologies, integrations and investigation processes support the monitoring and response activities delivered through a managed security service.",
      },
      note: "Specific capabilities depend on the selected service, available integrations and contractual scope.",
      type: "numbered",
      items: [
        {
          title: "SIEM integration & event analysis",
          text: "Collect and analyze security information from supported systems through compatible Security Information and Event Management platforms.",
        },
        {
          title: "Threat intelligence",
          text: "Use available threat intelligence and indicators of compromise to help assess suspicious events and potential malicious activity.",
        },
        {
          title: "Security event correlation",
          text: "Analyze related events across connected data sources to identify patterns that may indicate a broader security incident.",
        },
        {
          title: "Proactive threat hunting",
          text: "Search available security data for indicators of malicious activity that may not have triggered conventional alerts.",
        },
        {
          title: "Incident prioritization",
          text: "Assess investigated events according to severity, potential impact and urgency to help determine appropriate next steps.",
        },
        {
          title: "Response coordination & reporting",
          text: "Follow defined escalation procedures and provide agreed reporting on incidents, investigations and recommendations.",
        },
      ],
    },
    {
      id: "sm-providers",
      head: {
        tag: "Managed SOC & MDR providers",
        heading: "Managed Detection & Response\nService Options",
        highlightLast: 2,
        subhead: "",
      },
      note: "",
      type: "providers",
      cards: [
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-sophos.webp",
            alt: "Sophos logo",
            width: 376,
            height: 36,
          },
          vendor: "Sophos",
          title: "Sophos MDR",
          blocks: [
            { 
              text: "Provides 24/7 monitoring, threat hunting and investigation across supported tools. Response actions depend on the service tier and selected response mode.",
            } 
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-crowdstrike.webp",
            alt: "CrowdStrike logo",
            width: 81,
            height: 36,
          },
          vendor: "CrowdStrike",
          title: "Falcon Complete Next-Gen MDR",
          blocks: [
            { 
              text: "Provides 24/7 detection, investigation and hands-on remediation across covered endpoint, identity and cloud sources, plus supported third-party data via Falcon Next-Gen SIEM.",
            } 
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-microsoft-defender.webp",
            alt: "Microsoft Defender logo",
            width: 72,
            height: 36,
          },
          vendor: "Microsoft",
          title: "Defender Experts MDR",
          blocks: [
            { 
              text: "Microsoft analysts triage and investigate Defender incidents, recommend actions and can act with permission. Plan 2 extends triage and investigation to supported Sentinel data sources.",
            } 
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-fortinet.webp",
            alt: "Fortinet logo",
            width: 272,
            height: 36,
          },
          vendor: "Fortinet",
          title: "FortiGuard Managed Detection & Response Service",
          blocks: [
            { 
              text: "Provides 24/7 alert triage, threat hunting and response guidance for supported FortiEDR and FortiXDR environments. Fortinet lists its broader incident response service separately.",
            } 
          ],
        },
      ],
    },
    {
      id: "sm-why",
      head: {
        tag: "Why choose us",
        heading: "Managed Security Operations\nBuilt Around Your Business",
        highlightLast: 4,
        subhead: "A useful managed security service should fit your existing environment, clarify responsibilities and provide visibility into the work being carried out.",
      },
      type: "cards",
      items: [
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
          title: "Security Scope Based on Your Environment",
          text: "Assess existing infrastructure and security tools to define an appropriate monitoring and response scope.",
        },
        {
          icon: "<path d=\"M12 3l9 5-9 5-9-5z\"/><path d=\"M3 13l9 5 9-5\"/>",
          title: "Support for Existing Security Investments",
          text: "Build on compatible security platforms already deployed across your organization, subject to integration requirements.",
        },
        {
          icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-4-4\"/>",
          title: "Structured Monitoring & Investigation",
          text: "Use an organized approach to reviewing security events, investigating suspicious activity and prioritizing incidents.",
        },
        {
          icon: "<path d=\"M5 21V4M5 4h11l-2 4 2 4H5\"/>",
          title: "Defined Escalation Procedures",
          text: "Establish communication channels, customer responsibilities and response permissions before service commencement.",
        },
        {
          icon: "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>",
          title: "Security Visibility & Reporting",
          text: "Understand monitoring activity, investigated incidents and recommendations through agreed reporting.",
        },
        {
          icon: "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2 20v-1a7 7 0 0 1 14 0v1M16 4a3.5 3.5 0 0 1 0 7M22 20v-1a6 6 0 0 0-4-5.6\"/>",
          title: "A Managed Approach to Security Operations",
          text: "Extend internal IT capabilities with managed monitoring and investigation support without operating every security function independently.",
        },
      ],
    },
    {
      id: "sm-related",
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
          href: "/vulnerability-management",
          image: "/assets/images/cybersecurity/security-pages/vm-hero-risk-desk.webp",
          title: "Vulnerability management",
          text: "Find, prioritize & track security weaknesses.",
        },
        {
          href: "/vapt-testing-services",
          image: "/assets/images/cybersecurity/security-pages/vapt-assessment-dashboard.webp",
          title: "VAPT services",
          text: "Authorized testing of networks, apps & APIs.",
        },
      ],
    },
    {
      id: "sm-faq",
      head: {
        tag: "FAQs",
        heading: "Managed SOC & MDR\nQuestions",
        highlightLast: 1,
        subhead: "",
        contact: true,
      },
      type: "faq",
      items: [
        {
          question: "What is a Managed SOC service?",
          answer: "A Managed Security Operations Center (SOC) is an outsourced service that monitors connected IT systems, reviews security alerts, identifies suspicious activity and escalates potential incidents for investigation. It helps businesses maintain security visibility without operating a complete SOC internally.",
        },
        {
          question: "What is Managed Detection and Response (MDR)?",
          answer: "Managed Detection and Response (MDR) is a cybersecurity service that combines security monitoring with threat investigation, threat hunting and response support. Security specialists investigate suspicious activity and help organizations take appropriate action against potential threats.",
        },
        {
          question: "What is the difference between SOC as a Service and MDR?",
          answer: "SOC as a Service provides outsourced security operations, including monitoring, alert triage and incident escalation. MDR places greater emphasis on managed threat detection, investigation and response. The actual capabilities included depend on the provider and service agreement.",
        },
        {
          question: "Does Managed SOC provide 24/7 security monitoring?",
          answer: "Managed SOC services can provide continuous security monitoring, including 24/7 coverage. Monitoring hours, analyst availability and escalation arrangements depend on the selected service package and agreement.",
        },
        {
          question: "What systems can a Managed SOC monitor?",
          answer: "Depending on available integrations and the agreed service scope, a Managed SOC can monitor security information from endpoints, servers, firewalls, networks, cloud environments, identity systems and supported security platforms.",
        },
        {
          question: "Does MDR include threat hunting and incident response?",
          answer: "MDR services commonly include threat investigation and proactive threat hunting, with varying levels of incident response. Some providers can carry out containment actions, while others provide recommendations or coordinate response with the customer’s IT team.",
        },
        {
          question: "Can Managed SOC services work with existing security tools?",
          answer: "Yes. Managed SOC services can often integrate with existing security platforms, provided the tools are supported and the required security data can be accessed. Compatibility and integration requirements should be assessed before onboarding.",
        },
        {
          question: "What is the difference between MDR and XDR?",
          answer: "MDR is a managed service delivered by security specialists to detect, investigate and respond to threats. XDR is a technology approach that correlates security data across multiple layers to help identify and investigate threats. MDR providers may use XDR platforms as part of their service delivery.",
        },
        {
          question: "Does my business still need an internal IT team if it uses MDR?",
          answer: "Yes. MDR can extend your security capabilities, but your internal IT team may still manage business systems, infrastructure, access and remediation activities outside the agreed MDR response scope.",
        },
        {
          question: "Can Managed SOC monitor Microsoft 365 and cloud environments?",
          answer: "Supported Microsoft 365 and cloud security data can be integrated into monitoring and investigation workflows, depending on deployed products, licensing, permissions and available integrations.",
        },
        {
          question: "How are security incidents investigated and escalated?",
          answer: "Security analysts review alerts, validate suspicious activity, investigate relevant security data and assess potential impact. Incidents are escalated to designated customer contacts according to agreed severity levels and procedures. Approved response actions depend on the service agreement.",
        },
        {
          question: "How much do Managed SOC and MDR services cost in Dubai?",
          answer: "Pricing depends on the number of endpoints, servers and other monitored assets, security platforms, monitoring coverage, investigation requirements, response responsibilities and reporting needs. A service assessment helps determine the appropriate scope and pricing.",
        },
      ],
    },
  ],
  cta: {
    id: "sm-quote",
    image: "/assets/images/cybersecurity/security-pages/soc-hero-shield.webp",
    tag: "Free consultation",
    heading: "Talk to a Security Expert\nAbout Managed SOC & MDR",
    highlightLast: 5,
    lead: "Discuss your monitoring requirements, threat investigation needs and incident response expectations. Identify a managed SOC and MDR approach aligned with your IT environment.",
    steps: [
      {
        title: "Share your environment",
        text: "Endpoints, servers, cloud and the security tools you use.",
      },
      {
        title: "Scope review",
        text: "Coverage, escalation contacts and response permissions.",
      },
      {
        title: "Service options",
        text: "A managed SOC or MDR approach that fits your team.",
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
    formTitle: "Talk to a Security Expert",
    formSub: "Tell us what you need monitored and how you handle incidents today.",
    select: {
      name: "Service",
      label: "What do you need?",
      empty: "Select a service",
      options: [
        "Managed SOC monitoring",
        "MDR with threat hunting & response",
        "Microsoft 365 & cloud monitoring",
        "Other",
      ],
    },
    messageLabel: "Tell us about your environment",
    messagePlaceholder: "150 endpoints, 20 servers, Microsoft 365 E3, small IT team, no SOC today…",
    submit: "Get a Free Consultation",
  },
});

export default data;
