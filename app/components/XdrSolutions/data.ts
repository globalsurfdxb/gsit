import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { CyberPageData } from "@/app/components/CyberServices/types";

// Page content for /xdr-solutions-dubai. Head tags and JSON-LD are in ./seo.ts.
// fillPortfolio fills the {phone} / {phone_href} tokens.
const data = fillPortfolio<CyberPageData>({
  slug: "xdr-solutions-dubai",
  hero: {
    tag: "Extended Detection & Response · Dubai, UAE",
    heading: "XDR Solutions for Connected\nThreat Detection",
    highlightLast: 2,
    subheading: "Connect security signals. Investigate incidents. Coordinate response.",
    description: "Extended Detection and Response (XDR) helps security teams detect and investigate threats that span endpoints, identities, email, networks or cloud services. For organizations in Dubai and across the UAE, platform selection should account for existing security tools, supported integrations, licensing and response requirements.",
    backgroundImage: "/assets/images/cybersecurity/security-pages/xdr-hero-data-hub.webp",
    backgroundImageAlt: "XDR hub connecting endpoint, identity, email, network and cloud security signals",
    mobbanner: "/assets/images/cybersecurity/security-pages/mob-xdr-hero-data-hub.webp",
    mobbannerAlt: "XDR hub connecting endpoint, identity, email, network and cloud security signals",
    buttons: [
      {
        text: "Discuss Your Requirements",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#xd-quote",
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
      id: "xd-overview",
      head: {
        tag: "XDR overview",
        heading: "What Is Extended Detection\n& Response (XDR)?",
        highlightLast: 3,
        subhead: "XDR connects security signals from different systems so teams can investigate a threat as one incident rather than separate alerts.",
      },
      type: "overview",
      paragraphs: [
        "XDR correlates related alerts and activity from supported sources into a single incident so analysts can see which systems and accounts are affected. Teams can take approved containment actions, such as isolating an affected device, where the product and permissions allow.",
      ],
      list: [
        {
          n: "01",
          kicker: "What it is used for",
          title: "Detect & investigate cross-environment threats",
          text: "Helps security teams identify threats that may involve more than one device, account, application or infrastructure layer.",
        },
        {
          n: "02",
          kicker: "How it helps",
          title: "Bring related security activity together",
          text: "Correlates alerts and activity from supported sources into incidents, helping analysts investigate with broader context.",
        },
      ],
      callout: {
        strong: "In simple terms:",
        text: "XDR connects security signals from different systems so teams can investigate a threat as one incident rather than separate alerts.",
      },
      image: {
        src: "/assets/images/cybersecurity/security-pages/xdr-incident-dashboard.webp",
        alt: "XDR incident dashboard correlating alerts from email, endpoint and identity into one incident",
        width: 1600,
        height: 874,
      },
    },
    {
      id: "xd-signals",
      head: {
        tag: "Connected security signals",
        heading: "Which Security Areas\nCan XDR Connect?",
        highlightLast: 3,
        subhead: "XDR can correlate activity across multiple security layers, depending on the platform, integrations and licensed modules.",
      },
      note: "The available data sources and response actions vary by XDR product, configuration, connector support and licensing.",
      type: "cards",
      items: [
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>",
          title: "Endpoints",
          text: "Device activity, endpoint alerts and suspicious processes.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21v-1a8 8 0 0 1 16 0v1\"/>",
          title: "Identities",
          text: "Account activity, authentication events and identity risks.",
        },
        {
          icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 6 9-6\"/>",
          title: "Email",
          text: "Suspicious messages, links, attachments and email threats.",
        },
        {
          icon: "<rect x=\"9\" y=\"2\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7v5M5 17v-3h14v3\"/>",
          title: "Networks",
          text: "Network activity, firewall events and related indicators.",
        },
        {
          icon: "<path d=\"M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 8a4.5 4.5 0 0 1-.5 10z\"/>",
          title: "Cloud Services",
          text: "Supported cloud workloads, applications and activity.",
        },
      ],
    },
    {
      id: "xd-how",
      head: {
        tag: "Operational flow",
        heading: "How XDR\nWorks",
        highlightLast: 1,
        subhead: "XDR connects related security activity and helps analysts move from separate alerts to a more complete incident investigation.",
      },
      type: "steps",
      items: [
        {
          number: "01",
          title: "Collect security signals",
          description: "Gather telemetry and alerts from supported endpoint, identity, email, network and cloud sources.",
        },
        {
          number: "02",
          title: "Correlate related activity",
          description: "Link related alerts and events to identify activity that may belong to the same security incident.",
        },
        {
          number: "03",
          title: "Investigate the incident",
          description: "Review the connected timeline and identify affected systems, users and potential incident scope.",
        },
        {
          number: "04",
          title: "Coordinate response",
          description: "Use approved containment or remediation actions where supported by the product, configuration and permissions.",
        },
      ],
      proc: {
        image: {
          src: "/assets/images/cybersecurity/security-pages/xdr-analyst-office.webp",
          alt: "Security analyst reviewing a correlated incident on an XDR console",
          width: 1386,
          height: 1135,
        },
        caption: "From separate alerts to one incident.",
        title: "Assess the right XDR approach for your business",
        text: "Discuss your existing security platforms, required integrations and threat investigation needs. GS IT can help you understand the XDR options relevant to your environment.",
        buttons: [
          {
            text: "Discuss Your Requirements",
            href: "#xd-quote",
            outline: false,
          },
          {
            text: "Call {phone}",
            href: "{phone_href}",
            outline: true,
          },
        ],
        checks: [
          "Review your current security stack",
          "Check connector & licensing fit",
          "Define response permissions",
          "Plan who runs the platform",
        ],
      },
    },
    {
      id: "xd-capabilities",
      head: {
        tag: "Key capabilities",
        heading: "Core XDR\nCapabilities",
        highlightLast: 1,
        subhead: "The value of XDR comes from connecting security context across supported tools and helping teams investigate and respond with better visibility.",
      },
      type: "cards",
      items: [
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 12l6-6M12 3v3M12 12a4 4 0 1 0 4 4\"/>",
          title: "Cross-Layer Detection",
          text: "Identify suspicious activity across connected endpoints, identities, email, networks and cloud services.",
        },
        {
          icon: "<path d=\"M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1\"/><path d=\"M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1\"/>",
          title: "Alert Correlation",
          text: "Connect related alerts and activity into a consolidated incident view.",
        },
        {
          icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-4-4\"/>",
          title: "Incident Investigation",
          text: "Give analysts broader context to understand affected systems, accounts and event relationships.",
        },
        {
          icon: "<path d=\"M5 21V4M5 4h11l-2 4 2 4H5\"/>",
          title: "Threat Prioritization",
          text: "Help teams focus investigation on incidents based on available risk and threat context.",
        },
        {
          icon: "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>",
          title: "Automated Investigation",
          text: "Use supported product workflows to enrich or investigate alerts automatically where configured.",
        },
        {
          icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
          title: "Response & Containment",
          text: "Support approved actions, such as isolating an affected device, where product features and permissions allow.",
        },
      ],
    },
    {
      id: "xd-platforms",
      head: {
        tag: "XDR platform options",
        heading: "XDR Shortlist for\nthe UAE Market",
        highlightLast: 3,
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
          title: "Sophos XDR",
          blocks: [
            {
              text: "Combines signals from Sophos and supported third-party endpoint, firewall, identity, email and cloud tools to support investigation and response.",
            },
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
          title: "Microsoft Defender XDR",
          blocks: [
            {
              text: "Correlates signals from licensed and enabled Defender products across endpoints, identities, email and cloud apps. Supports automated investigation and response.",
            },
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
          title: "Falcon Insight XDR",
          blocks: [
            {
              text: "Extends Falcon endpoint detection and response with context from supported identity, cloud and mobile modules to help teams investigate and contain incidents.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-cortex.webp",
            alt: "Cortex by Palo Alto Networks logo",
            width: 213,
            height: 36,
          },
          vendor: "Palo Alto Networks",
          title: "Cortex XDR",
          blocks: [
            {
              text: "Links endpoint data with supported network, cloud, identity and email signals to help analysts investigate incidents and coordinate response.",
            },
          ],
        },
      ],
    },
    {
      id: "xd-selection",
      head: {
        tag: "Platform selection",
        heading: "Choosing an XDR Platform\nfor Your Environment",
        highlightLast: 3,
        subhead: "Start with your current security stack and the data you need to connect. The platform with the most features is not automatically the best fit.",
      },
      type: "numbered",
      items: [
        {
          title: "Review existing security tools",
          text: "Identify your current endpoint, firewall, identity, email and cloud security products before evaluating integrations.",
        },
        {
          title: "Check connector coverage",
          text: "Confirm which data sources are supported and whether connectors provide visibility only or also enable response actions.",
        },
        {
          title: "Confirm licensing & modules",
          text: "Check the required product plan, add-on modules, workload eligibility and any separate licensing dependencies.",
        },
        {
          title: "Define response permissions",
          text: "Agree which actions can be automated, which require analyst approval and who is authorized to initiate containment.",
        },
        {
          title: "Assess investigation needs",
          text: "Consider incident correlation, investigation context, alert prioritization and the workflows your security team needs.",
        },
        {
          title: "Plan for operations",
          text: "Consider who will monitor incidents, investigate findings, manage integrations and coordinate remediation.",
        },
      ],
    },
    {
      id: "xd-compare",
      head: {
        tag: "Related security services",
        heading: "How XDR Fits With\nEDR, MDR & SIEM",
        highlightLast: 4,
        subhead: "These security approaches can work together, but they address different parts of threat detection and response.",
      },
      type: "define",
      items: [
        {
          highlight: false,
          acronym: "EDR",
          title: "Endpoint Detection & Response",
          text: "Focuses on detecting, investigating and responding to suspicious activity on endpoints such as laptops and servers.",
        },
        {
          highlight: true,
          acronym: "XDR",
          title: "Extended Detection & Response",
          text: "Expands detection and investigation across multiple supported security layers, correlating related activity into incidents.",
        },
        {
          highlight: false,
          acronym: "MDR",
          title: "Managed Detection & Response",
          text: "A managed service where security specialists monitor, investigate and respond to threats, potentially using XDR technology.",
        },
        {
          highlight: false,
          acronym: "SIEM",
          title: "Security Information & Event Management",
          text: "Collects and analyzes security logs and events from connected sources to support monitoring, correlation, investigation and reporting.",
        },
      ],
      duo: [
        {
          title: "How they can work together",
          text: "An organization may use EDR or XDR technology internally, while a managed SOC or MDR provider supports monitoring and incident response.",
        },
        {
          title: "Define the required outcome",
          text: "Choose based on whether you need endpoint protection, cross-layer threat correlation, specialist managed response or centralized log analysis.",
        },
      ],
    },
    {
      id: "xd-related",
      head: {
        tag: "Related services",
        heading: "Related\nSecurity Services",
        highlightLast: 2,
        subhead: "Other GS IT cybersecurity services that work alongside this one.",
      },
      type: "related",
      items: [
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
        {
          href: "/vapt-testing-services",
          image: "/assets/images/cybersecurity/security-pages/vapt-assessment-dashboard.webp",
          title: "VAPT services",
          text: "Authorized testing of networks, apps & APIs.",
        },
      ],
    },
    {
      id: "xd-faq",
      head: {
        tag: "FAQs",
        heading: "XDR Solutions\nQuestions",
        highlightLast: 1,
        subhead: "",
        contact: true,
      },
      type: "faq",
      items: [
        {
          question: "What is XDR in cybersecurity?",
          answer: "Extended Detection and Response (XDR) helps security teams detect and investigate threats that span endpoints, identities, email, networks or cloud services. It correlates related activity from supported sources to provide a more connected incident view.",
        },
        {
          question: "How does XDR work?",
          answer: "XDR correlates related alerts and activity from supported sources into a single incident so analysts can see which systems and accounts are affected. Teams can take approved containment actions, such as isolating an affected device, where the product and permissions allow.",
        },
        {
          question: "What is the difference between EDR and XDR?",
          answer: "EDR focuses on detecting and responding to threats on endpoints. XDR extends correlation and investigation across additional supported sources such as identity, email, network and cloud services.",
        },
        {
          question: "What is the difference between XDR and MDR?",
          answer: "XDR is a technology approach that correlates security signals across supported sources. MDR is a managed service in which security specialists monitor, investigate and respond to threats. An MDR provider may use an XDR platform as part of service delivery.",
        },
        {
          question: "Which security sources can XDR connect?",
          answer: "Depending on the platform, connectors and licensed modules, XDR may correlate signals from endpoints, identities, email, networks, firewalls and cloud services.",
        },
        {
          question: "Can XDR automatically contain threats?",
          answer: "Some XDR products support automated investigation and response actions, such as isolating an affected device. Available actions depend on the product, configuration, integrations, licensing and granted permissions.",
        },
        {
          question: "Which XDR solution is suitable for my business?",
          answer: "The suitable solution depends on your existing security tools, required data sources, endpoint standard, integrations, licensing and response requirements. Review the capabilities and supported connectors of each platform before selection.",
        },
        {
          question: "Does XDR replace a SIEM platform?",
          answer: "Not necessarily. XDR focuses on correlating and investigating security activity across supported sources. SIEM platforms provide broader log collection, analysis, correlation and reporting capabilities. Some products overlap, and the right architecture depends on operational and compliance requirements.",
        },
        {
          question: "Is XDR suitable for small and medium-sized businesses?",
          answer: "XDR may be suitable where a business needs visibility across multiple security layers. The appropriate option depends on the size and complexity of the environment, existing tools, licensing costs and who will operate the platform.",
        },
        {
          question: "What should I check before choosing an XDR platform?",
          answer: "Review connector availability, supported workloads, licensing, response capabilities, integration requirements, data retention and the operational skills needed to investigate and respond to incidents.",
        },
      ],
    },
  ],
  cta: {
    id: "xd-quote",
    image: "/assets/images/cybersecurity/security-pages/xdr-hero-data-hub.webp",
    tag: "Free consultation",
    heading: "Assess the Right XDR Approach\nfor Your Business",
    highlightLast: 3,
    lead: "Discuss your existing security platforms, required integrations and threat investigation needs. GS IT can help you understand the XDR options relevant to your environment.",
    steps: [
      {
        title: "Share your security stack",
        text: "Endpoint, firewall, identity, email and cloud tools you use today.",
      },
      {
        title: "Requirements review",
        text: "We map the data sources, integrations and response needs.",
      },
      {
        title: "Platform options",
        text: "A shortlist of XDR options that fit your environment.",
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
    formTitle: "Discuss Your XDR Requirements",
    formSub: "Tell us about your environment and we’ll come back with the XDR options that fit.",
    select: {
      name: "Service",
      label: "What do you need?",
      empty: "Select a service",
      options: [
        "XDR platform selection",
        "XDR with managed SOC or MDR",
        "Replace or extend existing EDR",
        "Other",
      ],
    },
    messageLabel: "Tell us about your environment",
    messagePlaceholder: "About 250 endpoints, Microsoft 365, FortiGate firewalls, current EDR is…",
    submit: "Get a Free Consultation",
  },
});

export default data;
