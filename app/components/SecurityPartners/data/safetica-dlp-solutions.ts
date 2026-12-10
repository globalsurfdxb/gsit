import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import type { SecurityPartnerData } from "../types";

const img = (file: string) => `/assets/images/security-partners/${file}`;

// Generated from the security partner pages handoff: pages/safetica-dlp-solutions.html
export const safeticaDlpSolutions: SecurityPartnerData = {
  slug: "safetica-dlp-solutions",
  heroStyle: "light",
  seo: {
    title: "Safetica DLP in Dubai | Data Loss Prevention | GS IT",
    description: "Safetica DLP from GS IT in Dubai: find sensitive data, stop it leaving by device, cloud or AI tool, and keep audit trails. Licensing, setup and support.",
    image: img("safetica/safetica-dlp-hero.webp"),
    imageAlt: "Safetica DLP data protection shield",
  },
  bannerData: {
    crumbs: [
      { label: "Cyber Security", href: "/cyber-security" },
      { label: "Safetica Partner", href: "/safetica-partner-dubai" },
      { label: "Safetica DLP" },
    ],
    tag: "Safetica DLP in Dubai",
    heading: "Safetica DLP in Dubai\n stop sensitive data leaving the business",
    highlightLast: 6,
    description: "Safetica DLP finds your confidential files, classifies them and controls where they can go, across laptops, cloud apps, external devices and AI assistants. GS IT supplies Safetica DLP in Dubai and across the UAE, sets policies that fit how your teams work, and manages it after go-live.",
    backgroundImage: img("safetica/safetica-dlp-hero.webp"),
    mobbanner: img("safetica/safetica-dlp-hero.webp"),
    buttons: [
      {
        text: "Get a DLP quote",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: enq("new", { src: "Hero: Get a DLP quote" }),
      },
      { text: "How it works", icon: "", bgButton: "bg-white", dark: false, href: "#how" },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "delivering IT in the UAE" },
      { value: `${portfolioFormatted.clients}+`, desc: "clients served" },
      { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
      { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
    ],
  },
  howData: {
    tag: "How Safetica DLP works",
    heading: "Find it. Label it.\n Control where it goes.",
    highlightLast: 4,
    subhead: "You cannot protect data you cannot see. Safetica DLP starts with visibility, then adds control in steps your people can live with.",
    data: [
      {
        icon: "Search",
        title: "Discover",
        description: "Scan endpoints and file shares to find where confidential data actually lives, including files nobody knew existed.",
      },
      {
        icon: "Tags",
        title: "Classify",
        description: "Label data by its content, origin and properties, using predefined classifications or rules built for your business.",
      },
      {
        icon: "ShieldCheck",
        title: "Protect",
        description: "Monitor, restrict or block risky actions in real time, with on-screen guidance that tells the user why.",
      },
    ],
    platforms: {
      strong: "",
      text: "Safetica DLP covers data wherever your people work with it.",
      chips: [
        "Laptops and desktops",
        "Offline devices",
        "USB and external drives",
        "Cloud applications",
        "Collaboration tools",
        "AI assistants",
      ],
    },
  },
  featuresData: {
    tag: "Key features",
    heading: "Data loss prevention features\n that staff will not fight",
    highlightLast: 5,
    subhead: "DLP fails when it blocks normal work. Safetica's features balance control with guidance, so protection stays switched on.",
    data: [
      {
        title: "Data flow visibility",
        description: "See which files move where, by which user and application, before you enforce a single rule.",
      },
      {
        title: "Real-time protection",
        description: "Monitor, restrict or block risky actions as they happen, including when a laptop is offline.",
      },
      {
        title: "User guidance",
        description: "On-screen notifications explain the policy at the moment of risk, so staff learn instead of working around it.",
      },
      {
        title: "Device control",
        description: "Decide which USB drives and external devices can connect, and what can be copied to them.",
      },
      {
        title: "Cloud and collaboration",
        description: "Apply the same policies to data in cloud applications and collaboration tools.",
      },
      {
        title: "AI assistant control",
        description: "Stop sensitive files, pasted text and prompts from being shared with AI assistants.",
      },
      {
        title: "Audit trails",
        description: "Detailed records of who did what with which file, ready for investigations and auditors.",
      },
      {
        title: "Insider risk built in",
        description: "Behaviour context from Safetica Insider Risk Management, so alerts show intent, not just events.",
      },
    ],
  },
  deploymentData: {
    tag: "Deployment and add-ons",
    heading: "Cloud or on-premises,\n with room to grow",
    highlightLast: 4,
    subhead: "Choose where Safetica is managed from, then extend DLP with insider risk and compliance modules on the same deployment.",
    navLabel: "Safetica DLP options",
    data: [
      {
        id: "safetica-platform-or-safetica-on-prem",
        image: img("safetica/safetica-dlp-deployment.webp"),
        alt: "Safetica Platform or Safetica On-Prem deployment",
        tag: "Deployment",
        title: "Safetica Platform or Safetica On-Prem",
        lead: "The same protection on every device. Only the management location changes.",
        categories: [
          { title: "Safetica Platform", text: "Cloud-managed. No servers to maintain, updates handled for you." },
          { title: "Safetica On-Prem", text: "Management server in your own data centre, for data-residency requirements." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Deployment: Ask about it", fields: { product_area: "Safetica deployment" } }),
        },
      },
      {
        id: "insider-risk-and-compliance",
        image: img("safetica/safetica-dlp-beyond-dlp.webp"),
        alt: "Beyond DLP: Safetica insider risk and compliance",
        tag: "Beyond DLP",
        title: "Insider risk and compliance",
        lead: "Add behaviour context and audit-ready reporting to the same console.",
        categories: [
          { title: "Insider Risk Management", text: "Flags unusual activity, such as mass downloads before a resignation." },
          { title: "Regulatory Compliance", text: "Supports GDPR, HIPAA, PCI DSS, ISO/IEC 27001 and UAE PDPL evidence." },
        ],
        link: { text: "Safetica partner in Dubai", href: "/safetica-partner-dubai" },
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Beyond DLP: Ask about it", fields: { product_area: "Insider risk management" } }),
        },
      },
    ],
  },
  servicesData: {
    tag: "What GS IT delivers",
    heading: "From data discovery\n to tuned, managed DLP",
    highlightLast: 4,
    subhead: "DLP is only as good as its policies. We set them around how your teams really work, then keep them current.",
    data: [
      {
        icon: "Search",
        title: "Data discovery workshop",
        description: "We map where sensitive data lives, who uses it and which channels matter most, before any rule is written.",
      },
      {
        icon: "Package",
        title: "Licensing and supply",
        description: "Genuine Safetica licences registered to your organisation, with every renewal date tracked.",
      },
      {
        icon: "Wrench",
        title: "Policy design and rollout",
        description: "Monitoring first, then guidance, then blocks. Our security engineers tune each stage with your team.",
      },
      {
        icon: "Headphones",
        title: "Managed DLP",
        description: "Alert review, policy updates, reporting and renewals after go-live. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
      },
    ],
    related: {
      text: "Part of our cyber security services in Dubai.",
      links: [
        { text: "cyber security services in Dubai", href: "/cyber-security" },
      ],
    },
  },
  whyGsitData: {
    tag: "Why GS IT",
    heading: "One Partner.\n Every Layer of Your IT.",
    highlightLast: 5,
    subhead: "Data leaves through email, cloud, devices and networks. We run all of them, so DLP is set up with the full picture, not in isolation.",
    data: [
      { value: "98%", title: "Client retention", text: "Most GS IT clients stay with us after the first project." },
      {
        value: "10 min",
        title: "Critical response on AMC",
        text: "Remote response on critical issues for clients on a GS IT AMC contract.",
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
    heading: "Safetica DLP questions\n answered",
    highlightLast: 1,
    faqData: [
      {
        question: "What is Safetica DLP?",
        answer: "Safetica DLP is data loss prevention software. It finds and classifies sensitive data, then monitors, restricts or blocks risky actions such as copying files to USB, uploading to cloud apps or sharing with AI assistants. It also keeps audit trails for investigations.",
      },
      {
        question: "Why does a business in Dubai need DLP?",
        answer: "Most data loss comes from everyday mistakes and departing staff, not hackers. DLP shows where sensitive data goes and stops what should not leave. It also gives you evidence for clients, auditors and UAE data protection obligations such as PDPL.",
      },
      {
        question: "What data can Safetica DLP protect?",
        answer: "Any data you classify as sensitive: customer and employee records, financial files, contracts, designs and source code. Classification uses file content, origin and properties, with predefined classifications to start from. We then add rules for the data types that matter most in your business, so protection matches your real risk.",
      },
      {
        question: "Which compliance frameworks does Safetica DLP support?",
        answer: "Safetica supports evidence for GDPR, HIPAA, PCI DSS, GLBA, CCPA and ISO/IEC 27001. For UAE organisations it supports PDPL obligations by showing where personal data is and who moves it. Compliance still needs policies and processes, which we help you define.",
      },
      {
        question: "Will Safetica DLP slow down our staff?",
        answer: "Not when it is rolled out in stages. We start in monitoring mode, then use on-screen guidance before any block. Staff see a short message when an action is risky, and normal work carries on without delays or extra tickets for IT.",
      },
      {
        question: "Cloud or on-premises: which should we choose?",
        answer: "Safetica Platform is cloud-managed, with no servers to maintain. Safetica On-Prem keeps the management server in your own data centre for data-residency requirements. Protection on the devices is the same either way, and we help you choose based on your data-residency rules and IT capacity.",
      },
    ],
  },
  enquiryData: {
    tag: "Get started",
    heading: "Plan your Safetica DLP rollout\n with a security engineer",
    highlightLast: 4,
    steps: [
      "Tell us your users, devices and what you need to protect.",
      "We review your environment and recommend the right Safetica products and licences.",
      "You get a clear proposal with scope, licences, timeline and quote.",
    ],
    note: "Clicked a button elsewhere on this page? The form is already filled in with what you picked.",
    glance: {
      strong: "Safetica partner in Dubai",
      text: `· ${Number(portfolioData.clients).toLocaleString("en-US")}+ UAE clients · ${portfolioData.years}+ years. Licensing, deployment and support from one accountable team.`,
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "new",
        label: "New licences",
        title: "Request a Safetica DLP quote",
        pickName: "New licences",
        doneName: "Safetica DLP quote",
      },
      {
        value: "renewal",
        label: "Renewal",
        title: "Renew your Safetica DLP licence",
        pickName: "Renewal",
        doneName: "licence renewal",
      },
      {
        value: "upgrade",
        label: "Upgrade or migration",
        title: "Plan your Safetica DLP upgrade or migration",
        pickName: "Upgrade or migration",
        doneName: "upgrade or migration",
      },
      {
        value: "managed",
        label: "Managed support",
        title: "Ask about managed Safetica DLP support",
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
        options: ["Data loss prevention", "Insider risk management", "Cloud data protection", "Licence renewal"],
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
    page: "safetica-dlp-solutions",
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
  footNote: "Safetica is a trademark of Safetica Technologies.",
};
