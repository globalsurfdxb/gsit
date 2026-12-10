import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import type { SecurityPartnerData } from "../types";

const img = (file: string) => `/assets/images/security-partners/${file}`;

// Generated from the security partner pages handoff: pages/safetica-partner-dubai.html
export const safeticaPartnerDubai: SecurityPartnerData = {
  slug: "safetica-partner-dubai",
  heroStyle: "light",
  seo: {
    title: "Safetica Partner in Dubai | DLP and Insider Risk | GS IT",
    description: `GS IT is a Safetica partner in Dubai, supplying and managing Safetica DLP and insider risk protection for ${portfolioFormatted.clients}+ UAE clients. Talk to a security engineer.`,
    image: img("safetica/safetica-hero.webp"),
    imageAlt: "Safetica data protection with the Dubai skyline",
  },
  bannerData: {
    crumbs: [
      { label: "Cyber Security", href: "/cyber-security" },
      { label: "Safetica Partner" },
    ],
    tag: "Safetica Partner in Dubai",
    heading: "Safetica partner in Dubai\n for data loss prevention and insider risk",
    highlightLast: 7,
    description: "GS IT is a Safetica partner in Dubai, supplying and managing Safetica for organisations across the UAE. We license it, find where your sensitive data lives, and set policies that match how your teams actually work, so data stays inside the business without slowing anyone down.",
    backgroundImage: img("safetica/safetica-hero.webp"),
    mobbanner: img("safetica/safetica-hero.webp"),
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
    tag: "Why Safetica",
    heading: "Know where your data goes,\n before it leaves",
    highlightLast: 3,
    subhead: "Most data loss is not a hacker. It is a file emailed to the wrong person, copied to a USB stick, or pasted into an AI tool. Safetica makes that visible and stops what should not happen.",
    data: [
      {
        variant: "light",
        big: "2007",
        title: "Data security specialist",
        dim: "Built for mid-size teams",
        text: [
          "Safetica has focused on data loss prevention and insider risk since 2007. It is designed for organisations without a large security department.",
        ],
      },
      {
        variant: "light",
        title: "Visibility first",
        dim: "Then enforcement",
        text: [
          "Lightweight agents and ready-made policy templates show you how data moves before any rule blocks a user. You tighten control with evidence, not guesswork.",
        ],
      },
      {
        variant: "dark",
        title: "Endpoints, cloud and AI",
        dim: "One console",
        text: [
          "Safetica covers Windows and macOS devices, Microsoft 365, Google Drive and removable media from one console.",
          "It also governs what staff share with AI assistants, a gap most older DLP tools leave open.",
        ],
      },
    ],
  },
  rangeData: {
    tag: "Safetica products we supply",
    heading: "Safetica capabilities,\n set up for your risks",
    highlightLast: 5,
    subhead: "Safetica is one platform with modules you switch on as your needs grow. We group them by the job they do.",
    navLabel: "Safetica product groups",
    data: [
      {
        id: "dlp",
        jumpLabel: "Data loss prevention",
        image: img("safetica/safetica-data-loss-prevention.webp"),
        alt: "Safetica data loss prevention protecting confidential folders",
        tag: "Data protection",
        title: "Data loss prevention",
        lead: "Find sensitive data, label it, and control where it can go.",
        categories: [
          {
            title: "Data Loss Prevention",
            text: "Blocks, warns or logs when sensitive files leave by email, web, USB, print or cloud upload.",
          },
          {
            title: "Data Discovery and Classification",
            text: "Scans endpoints and file shares to find and label confidential data automatically.",
          },
          {
            title: "Device Control",
            text: "Controls USB drives, external disks and other peripherals by user, device or policy.",
          },
          { title: "Cloud Data Protection", text: "Extends the same policies to Microsoft 365 and Google Drive." },
        ],
        link: { text: "Learn more about Safetica DLP", href: "/safetica-dlp-solutions" },
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Data loss prevention", fields: { product_area: "Data loss prevention" } }),
        },
      },
      {
        id: "irm",
        jumpLabel: "Insider risk and compliance",
        image: img("safetica/safetica-insider-risk-and-compliance.webp"),
        alt: "Safetica insider risk protection across devices, documents and activity history",
        tag: "Insider risk",
        title: "Insider risk and compliance",
        lead: "Spot risky behaviour early and keep the evidence auditors ask for.",
        categories: [
          {
            title: "Insider Risk Management",
            text: "Flags unusual activity, such as mass downloads before a resignation, so you act before data walks out.",
          },
          {
            title: "User Activity and Workspace Audit",
            text: "Shows how applications, websites and devices are used across the business.",
          },
          {
            title: "Regulatory Compliance",
            text: "Reports and audit trails that support data protection obligations, including UAE PDPL.",
          },
          { title: "AI Protection", text: "Controls what employees paste into or upload to AI assistants." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Insider risk and compliance", fields: { product_area: "Insider risk management" } }),
        },
      },
      {
        id: "dep",
        jumpLabel: "Cloud or on-premises",
        image: img("safetica/safetica-cloud-or-on-premises.webp"),
        alt: "Safetica deployment in the cloud or on an on-premises server",
        tag: "Deployment",
        title: "Cloud or on-premises",
        lead: "The same protection, hosted where your data rules require.",
        categories: [
          { title: "Safetica Platform", text: "Cloud-managed. No servers to maintain, updates handled for you." },
          {
            title: "Safetica On-Prem",
            text: "Management server in your own data centre, for organisations with data-residency requirements.",
          },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Cloud or on-premises", fields: { product_area: "Safetica deployment" } }),
        },
      },
    ],
    platforms: {
      strong: "",
      text: "One console across every place your data lives.",
      chips: ["Windows", "macOS", "Microsoft 365", "Google Drive", "Removable media", "AI assistants"],
    },
  },
  licensingData: {
    tag: "Licensing and renewals",
    heading: "The right licence,\n renewed before it lapses",
    highlightLast: 4,
    subhead: "We match the modules to your real risk, so you are not paying for features you will never switch on.",
    data: [
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/>",
        title: "Start with discovery",
        text: "Begin with visibility and classification, then add enforcement once you know how data really moves.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>",
        title: "Add modules as you grow",
        text: "Insider risk, cloud data protection and AI protection can be added to the same deployment later.",
      },
      {
        icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 10h16M9 3v4M15 3v4\"/>",
        title: "Renewals tracked",
        text: "We track every renewal date and renew on time, so protection never lapses quietly.",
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
        description: "We review your environment, users and risks, then recommend the Safetica products and licence level that fit, nothing more.",
      },
      {
        icon: "Package",
        title: "Licensing and supply",
        description: "Genuine Safetica licences registered to your organisation, with every renewal date tracked.",
      },
      {
        icon: "Wrench",
        title: "Deployment and migration",
        description: "Our security engineers deploy and configure Safetica, migrate from your current product and tune policies. Policies are tuned in stages so staff are warned before they are blocked.",
      },
      {
        icon: "Headphones",
        title: "Managed support",
        description: "Monitoring, updates, policy reviews and renewals after go-live. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
      },
    ],
    related: {
      text: "Related: Safetica DLP in Dubai. Need more than Safetica? See our cyber security services in Dubai.",
      links: [
        { text: "Safetica DLP in Dubai", href: "/safetica-dlp-solutions" },
        { text: "cyber security services in Dubai", href: "/cyber-security" },
      ],
    },
  },
  whyGsitData: {
    tag: "Why GS IT",
    heading: "One Partner.\n Every Layer of Your IT.",
    highlightLast: 5,
    subhead: "Safetica protects one layer. We also run your network, cloud, servers and users, so a security issue has one owner instead of a chain of vendors.",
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
    heading: "Safetica questions\n answered",
    highlightLast: 1,
    faqData: [
      {
        question: "Is GS IT a Safetica partner in Dubai?",
        answer: "Yes. Yes. GS IT is a Safetica partner in Dubai. We supply Safetica licences, deploy and configure the platform, write policies that fit how your teams work, and manage it after go-live for organisations across the UAE, from single offices to multi-site businesses.",
      },
      {
        question: "What does Safetica actually protect?",
        answer: "Safetica protects sensitive data on Windows and macOS devices, in Microsoft 365 and Google Drive, and on removable media. It controls where data can go by email, web upload, USB, print and AI tools, and flags risky user behaviour. It also flags risky user behaviour, so you can act before data leaves.",
      },
      {
        question: "Should we choose Safetica Platform or Safetica On-Prem?",
        answer: "Choose Safetica Platform if you want a cloud console with no servers to run. Choose Safetica On-Prem if your policies require the management data to stay in your own data centre. Protection on the devices is the same either way, and we can help you choose.",
      },
      {
        question: "Does Safetica help with UAE data protection compliance?",
        answer: "Yes, it helps. Safetica shows where personal data is stored and who moves it, and keeps audit trails. That supports UAE PDPL and sector requirements, and gives auditors clear evidence. Compliance still needs policies and processes, which we help you define and document.",
      },
      {
        question: "Will DLP slow down our staff?",
        answer: "Not if it is rolled out well. We start in monitoring mode so you see how data really moves, then add warnings before any block. Staff see a short prompt when an action is risky, and normal work carries on without tickets or delays.",
      },
      {
        question: "Can you take over an existing Safetica deployment?",
        answer: "Yes. We renew existing Safetica licences, review the current policies and console settings, close any gaps we find, and take the deployment into ongoing support. This works whether Safetica was installed by another partner or by your own IT team.",
      },
    ],
  },
  enquiryData: {
    tag: "Get started",
    heading: "Plan your Safetica setup\n with a security engineer",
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
        title: "Request a Safetica quote",
        pickName: "New licences",
        doneName: "Safetica quote",
      },
      {
        value: "renewal",
        label: "Renewal",
        title: "Renew your Safetica licence",
        pickName: "Renewal",
        doneName: "licence renewal",
      },
      {
        value: "upgrade",
        label: "Upgrade or migration",
        title: "Plan your Safetica upgrade or migration",
        pickName: "Upgrade or migration",
        doneName: "upgrade or migration",
      },
      {
        value: "managed",
        label: "Managed support",
        title: "Ask about managed Safetica support",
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
    page: "safetica-partner-dubai",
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
