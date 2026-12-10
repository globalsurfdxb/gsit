import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import type { SecurityPartnerData } from "../types";

const img = (file: string) => `/assets/images/security-partners/${file}`;

// Generated from the security partner pages handoff: pages/mimecast-partner-dubai.html
export const mimecastPartnerDubai: SecurityPartnerData = {
  slug: "mimecast-partner-dubai",
  heroStyle: "light",
  seo: {
    title: "Mimecast Partner in Dubai | Email Security | GS IT",
    description: "GS IT is a Mimecast partner in Dubai, supplying and managing Mimecast email security, archiving and awareness training for UAE businesses. Get a quote.",
    image: img("mimecast/mimecast-hero.webp"),
    imageAlt: "Employee working securely at her desk in a Dubai office",
  },
  bannerData: {
    crumbs: [
      { label: "Cyber Security", href: "/cyber-security" },
      { label: "Mimecast Partner" },
    ],
    tag: "Mimecast Partner in Dubai",
    heading: "Mimecast partner in Dubai\n for email security and human risk",
    highlightLast: 6,
    description: "GS IT is a Mimecast partner in Dubai, supplying Mimecast email and collaboration security across the UAE. We set it up alongside Microsoft 365 or Google Workspace, tune it to your mail flow and manage it day to day, so phishing and impersonation stop before they reach your people.",
    backgroundImage: img("mimecast/mimecast-hero.webp"),
    mobbanner: img("mimecast/mimecast-hero.webp"),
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
    tag: "Why Mimecast",
    heading: "Email is still how attacks start.\n Close that door first.",
    highlightLast: 4,
    subhead: "Phishing, invoice fraud and impersonation all arrive by email. Mimecast is built around that one channel, then extends to the tools and people around it.",
    data: [
      {
        variant: "light",
        title: "Gateway or API",
        dim: "Two ways to deploy",
        text: [
          "Run Mimecast as your email gateway, or connect it directly to Microsoft 365 by API with no mail-flow changes. We help you pick.",
        ],
      },
      {
        variant: "light",
        title: "Stops impersonation",
        dim: "Not just malware",
        text: [
          "Detects lookalike domains, executive impersonation and business email compromise, the attacks traditional filters miss.",
        ],
      },
      {
        variant: "dark",
        title: "Beyond the inbox",
        dim: "People, data and archive",
        text: [
          "Teams and SharePoint protection, security awareness training, insider risk and email archiving on one vendor.",
          "Fewer tools for your team to run.",
        ],
      },
    ],
  },
  rangeData: {
    tag: "Mimecast products we supply",
    heading: "Mimecast products,\n grouped by the risk they cover",
    highlightLast: 6,
    subhead: "Every Mimecast product we supply, grouped by the job it does.",
    navLabel: "Mimecast product groups",
    data: [
      {
        id: "email",
        jumpLabel: "Advanced Email Security",
        image: img("mimecast/mimecast-advanced-email-security.webp"),
        alt: "Employee reviewing protected email in Mimecast Advanced Email Security",
        tag: "Email security",
        title: "Advanced Email Security",
        lead: "Stop phishing, malware and impersonation before they reach the inbox.",
        categories: [
          {
            title: "Cloud Gateway",
            text: "Mimecast sits in front of your mail server and filters every inbound and outbound message.",
          },
          { title: "Cloud Integrated", text: "Connects to Microsoft 365 by API. No MX change, quick to deploy." },
          { title: "Email Incident Response", text: "24/7 analyst review of every email your users report as suspicious." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Advanced Email Security", fields: { product_area: "Email security" } }),
        },
      },
      {
        id: "collab",
        jumpLabel: "Collaboration and brand protection",
        image: img("mimecast/mimecast-collaboration-and-brand-protection.webp"),
        alt: "Team collaborating securely in a Dubai office",
        tag: "Collaboration and brand",
        title: "Collaboration and brand protection",
        lead: "Protect the tools beyond email and the domain your customers trust.",
        categories: [
          { title: "Collaboration Threat Protection", text: "Scans files and links shared in Teams, SharePoint and OneDrive." },
          { title: "DMARC Analyzer", text: "Shows who sends email using your domain and helps you block spoofing." },
          { title: "Brand Exploit Protect", text: "Finds and takes down lookalike websites that copy your brand." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", {
  src: "Range: Ask about Collaboration and brand protection",
  fields: { product_area: "Collaboration and brand protection" },
}),
        },
      },
      {
        id: "human",
        jumpLabel: "Awareness and insider risk",
        image: img("mimecast/mimecast-awareness-and-insider-risk.webp"),
        alt: "Employee completing Mimecast security awareness training",
        tag: "Human risk",
        title: "Awareness and insider risk",
        lead: "Reduce risk from the people side, inside and out.",
        categories: [
          {
            title: "Engage Security Awareness",
            text: "Short training and phishing simulations, targeted at the people who need them most.",
          },
          { title: "Incydr Data Protection", text: "Detects and responds to files leaving the business through insiders." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Awareness and insider risk", fields: { product_area: "Awareness and insider risk" } }),
        },
      },
      {
        id: "archive",
        jumpLabel: "Archiving and compliance",
        image: img("mimecast/mimecast-archiving-and-compliance.webp"),
        alt: "Compliance officer reviewing archived email records",
        tag: "Archive and governance",
        title: "Archiving and compliance",
        lead: "Keep, search and produce communications when you are asked to.",
        categories: [
          { title: "Email Archive", text: "Long-term, searchable email archive for compliance and investigations." },
          {
            title: "Aware Governance and Compliance",
            text: "Captures and reviews messages across collaboration tools such as Teams and Slack.",
          },
          { title: "Managed Threat Response", text: "Mimecast analysts investigate and remediate email threats for you." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Archiving and compliance", fields: { product_area: "Archiving and compliance" } }),
        },
      },
    ],
    platforms: {
      strong: "",
      text: "Works with the email and collaboration tools you already run.",
      chips: ["Microsoft 365", "Google Workspace", "Exchange", "Teams", "SharePoint and OneDrive"],
    },
  },
  licensingData: {
    tag: "Licensing and renewals",
    heading: "The right Mimecast plan,\n renewed on time",
    highlightLast: 3,
    subhead: "Mimecast packages its protection into plans. We match the plan and add-ons to your users, mail volume and compliance needs.",
    data: [
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/>",
        title: "Core email protection",
        text: "Phishing, malware, URL and attachment protection and impersonation defence for every mailbox.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>",
        title: "Add what you need",
        text: "Archiving, DMARC, awareness training and collaboration protection as add-ons or in higher plans.",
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
        description: "We review your environment, users and risks, then recommend the Mimecast products and licence level that fit, nothing more.",
      },
      {
        icon: "Package",
        title: "Licensing and supply",
        description: "Genuine Mimecast licences registered to your organisation, with every renewal date tracked.",
      },
      {
        icon: "Wrench",
        title: "Deployment and migration",
        description: "Our security engineers deploy and configure Mimecast, migrate from your current product and tune policies. Mail-flow changes are planned and tested so no legitimate email is lost during cutover.",
      },
      {
        icon: "Headphones",
        title: "Managed support",
        description: "Monitoring, updates, policy reviews and renewals after go-live. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
      },
    ],
    related: {
      text: "Need more than Mimecast? See our cyber security services in Dubai.",
      links: [
        { text: "cyber security services in Dubai", href: "/cyber-security" },
      ],
    },
  },
  whyGsitData: {
    tag: "Why GS IT",
    heading: "One Partner.\n Every Layer of Your IT.",
    highlightLast: 5,
    subhead: "Mimecast protects one layer. We also run your network, cloud, servers and users, so a security issue has one owner instead of a chain of vendors.",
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
    heading: "Mimecast questions\n answered",
    highlightLast: 1,
    faqData: [
      {
        question: "Is GS IT a Mimecast partner in Dubai?",
        answer: "Yes. GS IT is a Mimecast partner in Dubai. We supply Mimecast licences, set up and tune the service around your mail flow, and manage it day to day for organisations across the UAE that use Microsoft 365, Google Workspace or Exchange.",
      },
      {
        question: "Does Mimecast work with Microsoft 365?",
        answer: "Yes. Mimecast adds a protection layer on top of Microsoft 365. It can filter mail as a gateway, or connect to Microsoft 365 directly by API with no change to your mail routing. We recommend the right option after reviewing your current mail flow, compliance needs and how quickly you want to deploy.",
      },
      {
        question: "Cloud Gateway or Cloud Integrated: which should we choose?",
        answer: "Cloud Gateway suits organisations that want full control of mail flow, continuity and archiving. Cloud Integrated suits Microsoft 365 users who want fast deployment without changing MX records. We recommend one after reviewing your current mail flow, compliance needs and goals.",
      },
      {
        question: "What is DMARC and do we need it?",
        answer: "DMARC tells receiving mail servers how to treat email that claims to come from your domain but does not. It stops attackers spoofing your domain. Most organisations should have it, and DMARC Analyzer makes it safe to enforce without blocking legitimate mail.",
      },
      {
        question: "Can Mimecast archive our email for compliance?",
        answer: "Yes. Mimecast Email Archive keeps a searchable, tamper-resistant copy of your email for the retention period you set. When an auditor, regulator or investigation needs a message, your team can find and export it in minutes instead of days, without asking IT.",
      },
      {
        question: "Can you migrate us from another email security product?",
        answer: "Yes. We plan the move from your current email security product, run both in parallel where needed, and switch mail flow at a quiet time. Policies are recreated before cutover, so no legitimate email is lost and users notice no change.",
      },
    ],
  },
  enquiryData: {
    tag: "Get started",
    heading: "Plan your Mimecast setup\n with a security engineer",
    highlightLast: 4,
    steps: [
      "Tell us your users, devices and what you need to protect.",
      "We review your environment and recommend the right Mimecast products and licences.",
      "You get a clear proposal with scope, licences, timeline and quote.",
    ],
    note: "Clicked a button elsewhere on this page? The form is already filled in with what you picked.",
    glance: {
      strong: "Mimecast partner in Dubai",
      text: `· ${Number(portfolioData.clients).toLocaleString("en-US")}+ UAE clients · ${portfolioData.years}+ years. Licensing, deployment and support from one accountable team.`,
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "new",
        label: "New licences",
        title: "Request a Mimecast quote",
        pickName: "New licences",
        doneName: "Mimecast quote",
      },
      {
        value: "renewal",
        label: "Renewal",
        title: "Renew your Mimecast licence",
        pickName: "Renewal",
        doneName: "licence renewal",
      },
      {
        value: "upgrade",
        label: "Upgrade or migration",
        title: "Plan your Mimecast upgrade or migration",
        pickName: "Upgrade or migration",
        doneName: "upgrade or migration",
      },
      {
        value: "managed",
        label: "Managed support",
        title: "Ask about managed Mimecast support",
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
          "Email security",
          "Collaboration and brand protection",
          "Awareness training",
          "Archiving and compliance",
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
    page: "mimecast-partner-dubai",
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
  footNote: "Mimecast, Incydr, Engage and Aware are trademarks of Mimecast Limited.",
};
