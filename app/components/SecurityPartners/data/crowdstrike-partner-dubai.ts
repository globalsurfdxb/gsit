import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import type { SecurityPartnerData } from "../types";

const img = (file: string) => `/assets/images/security-partners/${file}`;

// Generated from the security partner pages handoff: pages/crowdstrike-partner-dubai.html
export const crowdstrikePartnerDubai: SecurityPartnerData = {
  slug: "crowdstrike-partner-dubai",
  heroStyle: "dark",
  seo: {
    title: "CrowdStrike Partner in Dubai | Falcon Endpoint | GS IT",
    description: "GS IT is a CrowdStrike partner in Dubai, supplying and managing CrowdStrike Falcon endpoint, identity and cloud security across the UAE. Get a quote.",
    image: img("crowdstrike/crowdstrike-hero.webp"),
    imageAlt: "CrowdStrike Falcon protecting laptops and cloud in Dubai",
  },
  bannerData: {
    crumbs: [
      { label: "Cyber Security", href: "/cyber-security" },
      { label: "CrowdStrike Partner" },
    ],
    tag: "CrowdStrike Partner in Dubai",
    heading: "CrowdStrike partner in Dubai\n for endpoint protection and 24/7 response",
    highlightLast: 6,
    description: "GS IT is a CrowdStrike partner in Dubai, supplying CrowdStrike Falcon licences across the UAE. We deploy the single lightweight agent, tune the policies and manage the platform day to day, so threats on your laptops, servers and cloud workloads are stopped, not just logged.",
    backgroundImage: img("crowdstrike/crowdstrike-hero.webp"),
    mobbanner: img("crowdstrike/crowdstrike-hero.webp"),
    buttons: [
      { text: "Explore products", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
      { text: "Get a quote", icon: "", bgButton: "bg-white", dark: false, href: enq("new", { src: "Hero: Get a quote" }) },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "delivering IT in the UAE" },
      { value: `${portfolioFormatted.clients}+`, desc: "clients served" },
      { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
      { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
    ],
  },
  whyData: {
    tag: "Why CrowdStrike",
    heading: "One agent,\n one platform, every endpoint",
    highlightLast: 4,
    subhead: "Most breaches start on a device nobody was watching. Falcon puts one lightweight sensor on every endpoint and sends everything to one cloud platform, so nothing runs unseen.",
    data: [
      {
        variant: "light",
        title: "Cloud-native",
        dim: "No on-site servers",
        text: [
          "Falcon is managed entirely from the cloud. The sensor installs in minutes and updates itself, with no management server to patch or back up.",
        ],
      },
      {
        variant: "light",
        title: "Intelligence built in",
        dim: "Detections shaped by real attacks",
        text: [
          "CrowdStrike tracks active adversary groups and feeds what it learns straight into Falcon detections and threat hunting.",
        ],
      },
      {
        variant: "dark",
        title: "Endpoint to SIEM",
        dim: "Same data, same console",
        text: [
          "Endpoint, identity, cloud and Next-Gen SIEM run on the same Falcon platform and the same agent data.",
          "Add a module when you need it. Nothing new to deploy on the device.",
        ],
      },
    ],
  },
  rangeData: {
    tag: "CrowdStrike products we supply",
    heading: "CrowdStrike Falcon,\n sized to your business",
    highlightLast: 4,
    subhead: "From a 20-device office to a multi-site enterprise. Every Falcon area we supply, grouped by the job it does.",
    navLabel: "CrowdStrike product groups",
    data: [
      {
        id: "ep",
        jumpLabel: "Falcon endpoint bundles",
        image: img("crowdstrike/crowdstrike-falcon-endpoint-bundles.webp"),
        alt: "CrowdStrike Falcon endpoint protection across servers, laptops and desktops",
        tag: "Endpoint",
        title: "Falcon endpoint bundles",
        lead: "Next-gen antivirus, device control and detection and response, packaged by size.",
        categories: [
          { title: "Falcon Go", text: "AI-powered antivirus for small businesses, built to stop ransomware and breaches." },
          { title: "Falcon Pro", text: "Fuller protection that deploys quickly, with simplified policy enforcement." },
          {
            title: "Falcon Enterprise",
            text: "Unified endpoint security with real-time detection and response and threat hunting.",
          },
          { title: "Falcon Flex", text: "Access to the wider Falcon portfolio, with modules you can swap annually." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Falcon endpoint bundles", fields: { product_area: "Falcon endpoint" } }),
        },
      },
      {
        id: "id",
        jumpLabel: "Identity and cloud security",
        image: img("crowdstrike/crowdstrike-identity-and-cloud-security.webp"),
        alt: "CrowdStrike identity and cloud security protecting users and devices",
        tag: "Identity and cloud",
        title: "Identity and cloud security",
        lead: "Protect the accounts and cloud workloads attackers go after next.",
        categories: [
          {
            title: "Next-Gen Identity Security",
            text: "Detects attacks on human, service and AI identities, such as stolen credentials and lateral movement.",
          },
          { title: "Cloud Security", text: "Cloud workload and posture protection, with agent and agentless coverage." },
          { title: "SaaS Security", text: "Finds risky settings and access in business SaaS applications." },
          {
            title: "Exposure Management",
            text: "Shows which vulnerabilities and assets matter most, so patching follows real risk.",
          },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Identity and cloud security", fields: { product_area: "Identity and cloud security" } }),
        },
      },
      {
        id: "soc",
        jumpLabel: "Next-Gen SIEM and AI",
        image: img("crowdstrike/crowdstrike-next-gen-siem-and-ai.webp"),
        alt: "CrowdStrike Falcon Next-Gen SIEM and AI security operations dashboards",
        tag: "Security operations",
        title: "Next-Gen SIEM and AI",
        lead: "Log, investigate and respond from the same platform that protects your endpoints.",
        categories: [
          { title: "Falcon Next-Gen SIEM", text: "Collects and searches logs from Falcon and third-party tools in one place." },
          { title: "Charlotte AI", text: "An AI analyst that triages detections and answers investigation questions." },
          { title: "Agentic SOAR", text: "Automates routine response steps, such as isolating a device or resetting a user." },
          { title: "Threat Intelligence and Hunting", text: "Adversary context and proactive hunts across your environment." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Next-Gen SIEM and AI", fields: { product_area: "Next-Gen SIEM" } }),
        },
      },
      {
        id: "mdr",
        jumpLabel: "Falcon Complete MDR",
        image: img("crowdstrike/crowdstrike-falcon-complete-mdr.webp"),
        alt: "CrowdStrike Falcon Complete 24/7 managed detection and response",
        tag: "Managed",
        title: "Falcon Complete MDR",
        lead: "CrowdStrike analysts watching and responding around the clock.",
        categories: [
          {
            title: "Falcon Complete",
            text: "24/7 managed detection and response, with CrowdStrike experts acting on threats for you.",
          },
          {
            title: "GS IT alongside",
            text: "We handle onboarding, policy, exceptions and reporting, and stay your local point of contact.",
          },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Falcon Complete MDR", fields: { product_area: "Falcon Complete MDR" } }),
        },
      },
    ],
    platforms: {
      strong: "",
      text: "One agent from the laptop to the SOC, so your team runs one system.",
      chips: ["Falcon platform", "Single agent", "Cloud console", "Threat intelligence", "24/7 MDR"],
    },
  },
  licensingData: {
    tag: "Licensing and renewals",
    heading: "The right Falcon bundle,\n renewed on time",
    highlightLast: 3,
    subhead: "Over-licensing wastes budget and under-licensing leaves gaps. We size the bundle to your devices, team and risk.",
    data: [
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/>",
        title: "Go, Pro or Enterprise",
        text: "Pick the endpoint bundle by how much detection and response your team needs, not by the longest feature list.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>",
        title: "Add modules later",
        text: "Identity, cloud, SIEM and MDR attach to the same agent. You grow the licence, not the deployment.",
      },
      {
        icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 10h16M9 3v4M15 3v4\"/>",
        title: "Renewals tracked",
        text: "We track every subscription and renew before cover ends.",
      },
    ],
    button: {
      text: "Get a licence quote",
      icon: "ArrowRight",
      bgButton: "bg-primary",
      dark: true,
      href: enq("new", { src: "Licensing: Get a licence quote" }),
    },
    secondaryButton: {
      text: "Renew a licence",
      icon: "",
      bgButton: "bg-white",
      dark: false,
      href: enq("renewal", { src: "Licensing: Renew a licence" }),
    },
  },
  servicesData: {
    tag: "What GS IT delivers",
    heading: "From first assessment\n to support after go-live",
    highlightLast: 4,
    subhead: "Security tools only protect you when they are set up and looked after properly. We handle the licence, the setup and the day-to-day.",
    data: [
      {
        icon: "Search",
        title: "Assessment and sizing",
        description: "We review your environment, users and risks, then recommend the CrowdStrike products and licence level that fit, nothing more.",
      },
      {
        icon: "Package",
        title: "Licensing and supply",
        description: "Genuine CrowdStrike licences registered to your organisation, with every renewal date tracked.",
      },
      {
        icon: "Wrench",
        title: "Deployment and migration",
        description: "Our security engineers deploy and configure CrowdStrike, migrate from your current product and tune policies. We replace your existing antivirus without leaving devices unprotected during the switch.",
      },
      {
        icon: "Headphones",
        title: "Managed support",
        description: "Monitoring, updates, policy reviews and renewals after go-live. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
      },
    ],
    related: {
      text: "Need more than CrowdStrike? See our cyber security services in Dubai.",
      links: [
        { text: "cyber security services in Dubai", href: "/cyber-security" },
      ],
    },
  },
  whyGsitData: {
    tag: "Why GS IT",
    heading: "One Partner.\n Every Layer of Your IT.",
    highlightLast: 5,
    subhead: "CrowdStrike protects one layer. We also run your network, cloud, servers and users, so a security issue has one owner instead of a chain of vendors.",
    data: [
      { value: "98%", title: "Client retention", text: "Most clients stay with us after the first project." },
      {
        value: "10 min",
        title: "Critical response on AMC",
        text: "Remote response time on critical issues for clients on a GS IT AMC contract.",
      },
      {
        value: `${portfolioData.employees}+`,
        title: "Specialists in-house",
        text: "Security, network, cloud and support teams under one roof.",
      },
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CrowdStrike questions\n answered",
    highlightLast: 1,
    faqData: [
      {
        question: "Is GS IT a CrowdStrike partner in Dubai?",
        answer: "Yes. GS IT is a CrowdStrike partner in Dubai. We supply CrowdStrike Falcon licences, deploy the agent to every device, tune policies to your environment and support the platform after go-live for organisations of every size across the UAE, from small offices to enterprises.",
      },
      {
        question: "Which Falcon bundle do we need?",
        answer: "It depends on your team. Falcon Go suits small businesses that need strong antivirus. Falcon Pro adds broader protection. Falcon Enterprise adds full detection and response and threat hunting. We recommend one after a short review of your devices and team.",
      },
      {
        question: "Can CrowdStrike replace our current antivirus?",
        answer: "Yes. Falcon includes next-gen antivirus, so it replaces traditional antivirus completely. We plan the switch device by device, so nothing is left unprotected while the old product is removed, and we confirm every laptop and server reports into the Falcon console.",
      },
      {
        question: "Do we need a server on-site?",
        answer: "No. Falcon is managed entirely from the cloud. Each device runs one lightweight sensor that reports to the Falcon console, so there is no management server to buy, patch or back up, and remote laptops stay protected wherever they connect.",
      },
      {
        question: "What is the difference between Falcon Complete and GS IT support?",
        answer: "Falcon Complete is CrowdStrike's own 24/7 managed detection and response team, which investigates and acts on threats. GS IT handles everything around it: licensing, rollout, policy changes, exceptions, reporting and local support, so you have one partner on the ground in the UAE.",
      },
      {
        question: "Can you renew Falcon licences bought elsewhere?",
        answer: "Yes. We renew existing Falcon subscriptions bought from another reseller. At the same time we review your policies and check sensor coverage, so any device that dropped out of protection is found and fixed before the renewal goes through, with no gap in cover.",
      },
    ],
  },
  enquiryData: {
    tag: "Get started",
    heading: "Plan your CrowdStrike setup\n with a security engineer",
    highlightLast: 4,
    steps: [
      "Tell us your users, devices and what you need to protect.",
      "We review your environment and recommend the right CrowdStrike products and licences.",
      "You get a clear proposal with scope, licences, timeline and quote.",
    ],
    note: "Clicked a button elsewhere on this page? The form is already filled in with what you picked.",
    glance: {
      strong: "CrowdStrike partner in Dubai",
      text: `· ${Number(portfolioData.clients).toLocaleString("en-US")}+ UAE clients · ${portfolioData.years}+ years. Licensing, deployment and support from one accountable team.`,
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "new",
        label: "New licences",
        title: "Request a CrowdStrike quote",
        pickName: "New licences",
        doneName: "CrowdStrike quote",
      },
      {
        value: "renewal",
        label: "Renewal",
        title: "Renew your CrowdStrike licence",
        pickName: "Renewal",
        doneName: "licence renewal",
      },
      {
        value: "upgrade",
        label: "Upgrade or migration",
        title: "Plan your CrowdStrike upgrade or migration",
        pickName: "Upgrade or migration",
        doneName: "upgrade or migration",
      },
      {
        value: "managed",
        label: "Managed support",
        title: "Ask about managed CrowdStrike support",
        pickName: "Managed support",
        doneName: "managed support",
      },
    ],
    fields: [
      {
        name: "product_area",
        label: "Product area",
        type: "select",
        show: ["new", "renewal", "upgrade", "managed"],
        empty: "Not sure yet",
        options: [
          "Falcon endpoint",
          "Identity and cloud security",
          "Next-Gen SIEM",
          "Falcon Complete MDR",
          "Licence renewal",
        ],
      },
      {
        name: "seats",
        label: "Users or devices",
        type: "select",
        show: ["new", "renewal", "upgrade", "managed"],
        empty: "Select",
        options: ["Up to 25", "26 to 100", "101 to 500", "501 to 2,000", "Over 2,000"],
      },
    ],
    linkFields: ["product_area"],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Current product, renewal date, timeline",
    page: "crowdstrike-partner-dubai",
    formKey: "security_partner_enquiry",
    endpoint: "/api/lets-talk",
    submitText: "Send request",
    sendingText: "Sending…",
    smallText: "A GS IT security engineer will review your request and reply with next steps.",
    errorText: "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thank you. Your request is in.",
    engineer: "security engineer",
    againText: "Send another request",
  },
  footNote: "CrowdStrike, Falcon and Charlotte AI are trademarks of CrowdStrike, Inc.",
};
