import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import type { SecurityPartnerData } from "../types";

const img = (file: string) => `/assets/images/security-partners/${file}`;

// Generated from the security partner pages handoff: pages/sentinelone-partner-dubai.html
export const sentinelonePartnerDubai: SecurityPartnerData = {
  slug: "sentinelone-partner-dubai",
  heroStyle: "light",
  seo: {
    title: "SentinelOne Partner in Dubai | Singularity EDR | GS IT",
    description: "GS IT is a SentinelOne partner in Dubai, supplying and managing Singularity endpoint, cloud and identity security for UAE businesses. Talk to an engineer.",
    image: img("sentinelone/sentinelone-hero.webp"),
    imageAlt: "SentinelOne Singularity security over the Dubai skyline",
  },
  bannerData: {
    crumbs: [
      { label: "Cyber Security", href: "/cyber-security" },
      { label: "SentinelOne Partner" },
    ],
    tag: "SentinelOne Partner in Dubai",
    heading: "SentinelOne partner in Dubai\n for autonomous endpoint, cloud and identity security",
    highlightLast: 7,
    description: "GS IT is a SentinelOne partner in Dubai, supplying SentinelOne Singularity licences across the UAE. We deploy the agent, set response policies that fit your business and manage the platform, so attacks are stopped and rolled back on the device, even when nobody is watching.",
    backgroundImage: img("sentinelone/sentinelone-hero.webp"),
    mobbanner: img("sentinelone/sentinelone-hero.webp"),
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
    tag: "Why SentinelOne",
    heading: "Stops the attack on the device,\n then undoes the damage",
    highlightLast: 4,
    subhead: "Speed decides how much an attack costs you. SentinelOne's agent detects and responds on the device itself, without waiting for a person or a cloud lookup.",
    data: [
      {
        variant: "light",
        title: "Autonomous response",
        dim: "Detect, stop, roll back",
        text: [
          "On-device AI stops malicious activity as it happens and can roll affected files back to their state before the attack.",
        ],
      },
      {
        variant: "light",
        title: "One Singularity platform",
        dim: "Endpoint, cloud, identity",
        text: [
          "Endpoint, cloud workload and identity protection share one agent, one console and one data store.",
        ],
      },
      {
        variant: "dark",
        title: "Purple AI",
        dim: "Investigate in plain language",
        text: [
          "Ask questions like “which devices ran this file?” and get answers without writing queries.",
          "Smaller teams investigate like a full security operations centre.",
        ],
      },
    ],
  },
  rangeData: {
    tag: "SentinelOne products we supply",
    heading: "SentinelOne Singularity,\n from endpoint to SOC",
    highlightLast: 4,
    subhead: "Every SentinelOne area we supply, grouped by the job it does. Packages scale from core protection to full security operations.",
    navLabel: "SentinelOne product groups",
    data: [
      {
        id: "ep",
        jumpLabel: "Singularity endpoint packages",
        image: img("sentinelone/sentinelone-singularity-endpoint-packages.webp"),
        alt: "SentinelOne Singularity endpoint protection on laptop, desktop and tablet",
        tag: "Endpoint",
        title: "Singularity endpoint packages",
        lead: "Protection, detection and response for laptops, desktops and servers.",
        categories: [
          {
            title: "Singularity Complete",
            text: "Endpoint and cloud workload protection with real-time detection and response and an AI security assistant.",
          },
          {
            title: "Singularity Commercial",
            text: "Everything in Complete, plus identity detection and response, longer data retention and managed threat hunting.",
          },
          {
            title: "Singularity Enterprise",
            text: "Everything in Commercial, plus an agentic AI SOC analyst, deep forensics and expert-led onboarding.",
          },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Singularity endpoint packages", fields: { product_area: "Singularity endpoint" } }),
        },
      },
      {
        id: "cl",
        jumpLabel: "Cloud and identity security",
        image: img("sentinelone/sentinelone-cloud-and-identity-security.webp"),
        alt: "SentinelOne cloud and identity security",
        tag: "Cloud and identity",
        title: "Cloud and identity security",
        lead: "Cover the workloads and accounts beyond the laptop.",
        categories: [
          { title: "Singularity Cloud", text: "Protects cloud workloads and containers and finds risky cloud configurations." },
          {
            title: "Singularity Identity",
            text: "Detects attacks on Active Directory and Entra ID, such as credential theft and privilege escalation.",
          },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Cloud and identity security", fields: { product_area: "Cloud and identity security" } }),
        },
      },
      {
        id: "soc",
        jumpLabel: "AI SIEM and Purple AI",
        image: img("sentinelone/sentinelone-ai-siem-and-purple-ai.webp"),
        alt: "SentinelOne AI SIEM and Purple AI security data platform",
        tag: "Security operations",
        title: "AI SIEM and Purple AI",
        lead: "Bring your security data together and investigate faster.",
        categories: [
          { title: "Singularity AI-SIEM", text: "Collects and analyses security data from SentinelOne and third-party tools." },
          { title: "Purple AI", text: "AI analyst that answers investigation questions in plain language." },
          { title: "Prompt Security", text: "Controls how employees use generative AI tools, so sensitive data is not shared." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about AI SIEM and Purple AI", fields: { product_area: "AI SIEM and Purple AI" } }),
        },
      },
      {
        id: "mdr",
        jumpLabel: "Managed detection and response",
        image: img("sentinelone/sentinelone-managed-detection-and-response.webp"),
        alt: "SentinelOne managed detection and response monitoring screens",
        tag: "Managed",
        title: "Managed detection and response",
        lead: "SentinelOne analysts and GS IT engineers covering different parts of the job.",
        categories: [
          { title: "SentinelOne MDR", text: "24/7 monitoring and response by SentinelOne's own analysts." },
          { title: "GS IT alongside", text: "Rollout, policy, exclusions, reporting and local support from our security team." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Managed detection and response", fields: { product_area: "Managed detection and response" } }),
        },
      },
    ],
    platforms: {
      strong: "",
      text: "One agent and one console from the device to the cloud.",
      chips: ["Singularity platform", "Single agent", "Windows, macOS, Linux", "Cloud workloads", "Purple AI"],
    },
  },
  licensingData: {
    tag: "Licensing and renewals",
    heading: "The right Singularity package,\n renewed on time",
    highlightLast: 3,
    subhead: "We size the package to your devices, your team's capacity and how long you need to keep data for investigations.",
    data: [
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/>",
        title: "Complete for most offices",
        text: "Protection, detection and response with rollback. The usual starting point.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>",
        title: "Commercial or Enterprise",
        text: "Add identity protection, longer retention and AI-assisted SOC work as your needs grow.",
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
        description: "We review your environment, users and risks, then recommend the SentinelOne products and licence level that fit, nothing more.",
      },
      {
        icon: "Package",
        title: "Licensing and supply",
        description: "Genuine SentinelOne licences registered to your organisation, with every renewal date tracked.",
      },
      {
        icon: "Wrench",
        title: "Deployment and migration",
        description: "Our security engineers deploy and configure SentinelOne, migrate from your current product and tune policies. We switch you from your current antivirus device by device, with no unprotected gap.",
      },
      {
        icon: "Headphones",
        title: "Managed support",
        description: "Monitoring, updates, policy reviews and renewals after go-live. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
      },
    ],
    related: {
      text: "Need more than SentinelOne? See our cyber security services in Dubai.",
      links: [
        { text: "cyber security services in Dubai", href: "/cyber-security" },
      ],
    },
  },
  whyGsitData: {
    tag: "Why GS IT",
    heading: "One Partner.\n Every Layer of Your IT.",
    highlightLast: 5,
    subhead: "SentinelOne protects one layer. We also run your network, cloud, servers and users, so a security issue has one owner instead of a chain of vendors.",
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
    heading: "SentinelOne questions\n answered",
    highlightLast: 1,
    faqData: [
      {
        question: "Is GS IT a SentinelOne partner in Dubai?",
        answer: "Yes. GS IT is a SentinelOne partner in Dubai. We supply SentinelOne Singularity licences, deploy the agent to every device, set response policies that fit your business and support the platform after go-live for organisations of every size across the UAE.",
      },
      {
        question: "Which Singularity package do we need?",
        answer: "Singularity Complete suits most offices. Singularity Commercial adds identity protection, longer data retention and managed threat hunting. Singularity Enterprise adds AI-assisted SOC work and forensics. We recommend one after reviewing your devices, your team's capacity and how long you need to keep investigation data.",
      },
      {
        question: "What does ransomware rollback mean?",
        answer: "If ransomware changes files on a protected Windows device, SentinelOne can restore them to their state before the attack, often in minutes. It complements backup and shortens recovery, but it does not replace a proper backup plan with offsite copies.",
      },
      {
        question: "Does SentinelOne work offline?",
        answer: "Yes. Detection and response run on the device itself, so protection continues when a laptop is offline or travelling. Threats are still stopped locally, and the events sync to the SentinelOne console as soon as the device reconnects, so nothing is lost.",
      },
      {
        question: "Which operating systems are supported?",
        answer: "SentinelOne protects Windows, macOS and Linux laptops, desktops and servers, plus cloud workloads and containers. All of them are managed from one console, so your team sets policy once and sees every device in the same place, wherever it runs.",
      },
      {
        question: "Can you renew SentinelOne licences bought elsewhere?",
        answer: "Yes. We renew existing Singularity subscriptions bought from another reseller. At the same time we review your policies and check agent coverage, so any device that dropped out of protection is found and fixed before the renewal goes through, with no gap in cover.",
      },
    ],
  },
  enquiryData: {
    tag: "Get started",
    heading: "Plan your SentinelOne setup\n with a security engineer",
    highlightLast: 4,
    steps: [
      "Tell us your users, devices and what you need to protect.",
      "We review your environment and recommend the right SentinelOne products and licences.",
      "You get a clear proposal with scope, licences, timeline and quote.",
    ],
    note: "Clicked a button elsewhere on this page? The form is already filled in with what you picked.",
    glance: {
      strong: "SentinelOne partner in Dubai",
      text: `· ${Number(portfolioData.clients).toLocaleString("en-US")}+ UAE clients · ${portfolioData.years}+ years. Licensing, deployment and support from one accountable team.`,
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "new",
        label: "New licences",
        title: "Request a SentinelOne quote",
        pickName: "New licences",
        doneName: "SentinelOne quote",
      },
      {
        value: "renewal",
        label: "Renewal",
        title: "Renew your SentinelOne licence",
        pickName: "Renewal",
        doneName: "licence renewal",
      },
      {
        value: "upgrade",
        label: "Upgrade or migration",
        title: "Plan your SentinelOne upgrade or migration",
        pickName: "Upgrade or migration",
        doneName: "upgrade or migration",
      },
      {
        value: "managed",
        label: "Managed support",
        title: "Ask about managed SentinelOne support",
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
          "Singularity endpoint",
          "Cloud and identity security",
          "AI SIEM and Purple AI",
          "Managed detection and response",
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
    page: "sentinelone-partner-dubai",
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
  footNote: "SentinelOne, Singularity and Purple AI are trademarks of SentinelOne, Inc.",
};
