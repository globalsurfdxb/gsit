import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import type { SecurityPartnerData } from "../types";

const img = (file: string) => `/assets/images/security-partners/${file}`;

// Generated from the security partner pages handoff: pages/eset-partner-dubai.html
export const esetPartnerDubai: SecurityPartnerData = {
  slug: "eset-partner-dubai",
  heroStyle: "inset",
  seo: {
    title: "ESET Partner in Dubai | ESET PROTECT Licences | GS IT",
    description: "GS IT is an ESET partner in Dubai, supplying ESET PROTECT endpoint, XDR and MDR licences, with deployment, renewals and managed support across the UAE.",
    image: img("eset/eset-hero.webp"),
    imageAlt: "ESET endpoint protection on a laptop with the Dubai skyline",
  },
  bannerData: {
    crumbs: [
      { label: "Cyber Security", href: "/cyber-security" },
      { label: "ESET Partner" },
    ],
    tag: "ESET Partner in Dubai",
    heading: "ESET partner in Dubai\n for endpoint protection, XDR and MDR",
    highlightLast: 6,
    description: "GS IT is an ESET partner in Dubai, supplying ESET PROTECT licences across the UAE. We choose the right tier, deploy it to every device from one console and keep it updated and renewed, so protection stays strong without slowing your people down.",
    backgroundImage: img("eset/eset-hero.webp"),
    mobbanner: img("eset/eset-hero.webp"),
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
    tag: "Why ESET",
    heading: "Strong protection,\n light on every device",
    highlightLast: 4,
    subhead: "Security that slows laptops gets switched off. ESET is known for multilayered protection with a small footprint, so it stays on.",
    data: [
      {
        variant: "light",
        big: "30+",
        title: "Years in cybersecurity",
        dim: "European-based",
        text: [
          "ESET has built security software for more than three decades, with research and development centres across the world.",
        ],
      },
      {
        variant: "light",
        title: "One console",
        dim: "Cloud or on-premises",
        text: [
          "Manage every endpoint, server and mobile device from ESET PROTECT in the cloud, or ESET PROTECT On-Prem in your own data centre.",
        ],
      },
      {
        variant: "dark",
        title: "Grow by tier",
        dim: "From antivirus to MDR",
        text: [
          "Start with endpoint protection, then add encryption, email and cloud app security, XDR and 24/7 MDR.",
          "Same agent, same console. You change the tier, not the deployment.",
        ],
      },
    ],
  },
  rangeData: {
    tag: "ESET products we supply",
    heading: "ESET PROTECT tiers,\n from essentials to 24/7 MDR",
    highlightLast: 5,
    subhead: "ESET packages its protection into tiers. Each tier includes everything in the one below.",
    navLabel: "ESET product groups",
    data: [
      {
        id: "tiers",
        jumpLabel: "ESET PROTECT tiers",
        image: img("eset/eset-protect-tiers.webp"),
        alt: "ESET PROTECT tiers stacked from endpoint protection to MDR",
        tag: "Endpoint",
        title: "ESET PROTECT tiers",
        lead: "One subscription covers computers, servers and smartphones.",
        categories: [
          { title: "ESET PROTECT Entry", text: "Modern endpoint protection and server security, managed from one console." },
          {
            title: "ESET PROTECT Advanced",
            text: "Adds full disk encryption, cloud sandboxing against zero-day threats and mobile threat defence.",
          },
          {
            title: "ESET PROTECT Complete",
            text: "Adds mail server security, Microsoft 365 and Google Workspace protection and vulnerability and patch management.",
          },
          { title: "ESET PROTECT Elite", text: "Adds extended detection and response (XDR) and multi-factor authentication." },
          { title: "ESET PROTECT MDR", text: "Adds ESET's 24/7 managed detection and response service and premium support." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about ESET PROTECT tiers", fields: { product_area: "ESET PROTECT tiers" } }),
        },
      },
      {
        id: "mod",
        jumpLabel: "Protection modules",
        image: img("eset/eset-protection-modules.webp"),
        alt: "ESET protection modules for email, data, users and cloud",
        tag: "Modules",
        title: "Protection modules",
        lead: "The building blocks inside each tier.",
        categories: [
          {
            title: "Extended Detection and Response",
            text: "Investigation and response across endpoints, for teams that hunt threats.",
          },
          { title: "Full Disk Encryption", text: "Encrypts laptops and desktops, managed from the same console." },
          { title: "Mail Server Security", text: "Protects Microsoft Exchange servers from spam, phishing and malware." },
          { title: "Cloud App Protection", text: "Protects Microsoft 365 and Google Workspace email and storage." },
          { title: "Vulnerability and Patch Management", text: "Finds missing patches and deploys them automatically." },
          { title: "Multi-Factor Authentication", text: "Adds a second factor to sign-ins without extra hardware." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Protection modules", fields: { product_area: "ESET protection modules" } }),
        },
      },
      {
        id: "svc",
        jumpLabel: "ESET services",
        image: img("eset/eset-services.webp"),
        alt: "ESET managed detection and response team monitoring threats",
        tag: "Services",
        title: "ESET services",
        lead: "Expert help from ESET itself, alongside GS IT.",
        categories: [
          { title: "Managed Detection and Response", text: "ESET experts monitor and respond to threats 24/7." },
          { title: "Premium Support", text: "Priority support from ESET specialists." },
          { title: "Cybersecurity Awareness Training", text: "Online training that teaches staff to spot phishing and scams." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about ESET services", fields: { product_area: "ESET services" } }),
        },
      },
    ],
    platforms: {
      strong: "",
      text: "One subscription for computers, servers and mobile devices.",
      chips: ["Windows", "macOS", "Linux", "Android and iOS", "Servers", "Microsoft 365"],
    },
  },
  licensingData: {
    tag: "Licensing and renewals",
    heading: "The right ESET tier,\n renewed before it lapses",
    highlightLast: 4,
    subhead: "We match the tier to your devices and risk, then track renewal dates so protection never lapses.",
    data: [
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/>",
        title: "Advanced for most offices",
        text: "Endpoint protection plus encryption and zero-day sandboxing. The usual starting point.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>",
        title: "Complete, Elite or MDR",
        text: "Add email and cloud app protection, XDR or ESET's 24/7 MDR as your needs grow.",
      },
      {
        icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 10h16M9 3v4M15 3v4\"/>",
        title: "Renewals tracked",
        text: "We track every subscription and renew on time, including licences bought elsewhere.",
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
        description: "We review your environment, users and risks, then recommend the ESET products and licence level that fit, nothing more.",
      },
      {
        icon: "Package",
        title: "Licensing and supply",
        description: "Genuine ESET licences registered to your organisation, with every renewal date tracked.",
      },
      {
        icon: "Wrench",
        title: "Deployment and migration",
        description: "Our security engineers deploy and configure ESET, migrate from your current product and tune policies. We remove your old antivirus and deploy ESET device by device, with no unprotected gap.",
      },
      {
        icon: "Headphones",
        title: "Managed support",
        description: "Monitoring, updates, policy reviews and renewals after go-live. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
      },
    ],
    related: {
      text: "Need more than ESET? See our cyber security services in Dubai.",
      links: [
        { text: "cyber security services in Dubai", href: "/cyber-security" },
      ],
    },
  },
  whyGsitData: {
    tag: "Why GS IT",
    heading: "One Partner.\n Every Layer of Your IT.",
    highlightLast: 5,
    subhead: "ESET protects one layer. We also run your network, cloud, servers and users, so a security issue has one owner instead of a chain of vendors.",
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
    heading: "ESET questions\n answered",
    highlightLast: 1,
    faqData: [
      {
        question: "Is GS IT an ESET partner in Dubai?",
        answer: "Yes. GS IT is an ESET partner in Dubai. We supply ESET PROTECT licences, deploy and configure them on every device, and manage and renew them for organisations across the UAE, so protection stays current without your team chasing it.",
      },
      {
        question: "Which ESET PROTECT tier do we need?",
        answer: "ESET PROTECT Advanced suits most offices. Choose Complete if you need email and Microsoft 365 protection and patching, Elite if your team investigates threats, and MDR if you want ESET experts watching 24/7. We confirm the tier after a short review of your devices and team.",
      },
      {
        question: "Cloud console or on-premises?",
        answer: "ESET PROTECT in the cloud needs no server and is updated for you. ESET PROTECT On-Prem runs in your own data centre for organisations that must keep management data in-house. Protection on devices is the same either way, and you can move between them later.",
      },
      {
        question: "Does one licence cover mobile phones?",
        answer: "Yes. ESET PROTECT tiers cover computers, laptops and smartphones under one subscription, so you do not buy separate licences for each operating system. Android and iOS devices are managed from the same console as your Windows and macOS machines, under one licence.",
      },
      {
        question: "Can you renew ESET licences bought from another reseller?",
        answer: "Yes. We renew existing ESET subscriptions bought from another reseller. At the same time we review your console, policies and device coverage, fix any gaps, and take the deployment into ongoing support, with every renewal date tracked so cover never lapses.",
      },
      {
        question: "Can you move us to ESET from another antivirus?",
        answer: "Yes. We plan the switch, remove the old antivirus and deploy ESET device by device from one console, so nothing is left unprotected during the move. We then confirm every computer and server is reporting in before closing the project.",
      },
    ],
  },
  enquiryData: {
    tag: "Get started",
    heading: "Plan your ESET setup\n with a security engineer",
    highlightLast: 4,
    steps: [
      "Tell us your users, devices and what you need to protect.",
      "We review your environment and recommend the right ESET products and licences.",
      "You get a clear proposal with scope, licences, timeline and quote.",
    ],
    note: "Clicked a button elsewhere on this page? The form is already filled in with what you picked.",
    glance: {
      strong: "ESET partner in Dubai",
      text: `· ${Number(portfolioData.clients).toLocaleString("en-US")}+ UAE clients · ${portfolioData.years}+ years. Licensing, deployment and support from one accountable team.`,
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "new",
        label: "New licences",
        title: "Request a ESET quote",
        pickName: "New licences",
        doneName: "ESET quote",
      },
      {
        value: "renewal",
        label: "Renewal",
        title: "Renew your ESET licence",
        pickName: "Renewal",
        doneName: "licence renewal",
      },
      {
        value: "upgrade",
        label: "Upgrade or migration",
        title: "Plan your ESET upgrade or migration",
        pickName: "Upgrade or migration",
        doneName: "upgrade or migration",
      },
      {
        value: "managed",
        label: "Managed support",
        title: "Ask about managed ESET support",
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
          "ESET PROTECT tiers",
          "Encryption",
          "Email and cloud app security",
          "XDR or MDR",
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
    page: "eset-partner-dubai",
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
  footNote: "ESET and ESET PROTECT are trademarks of ESET, spol. s r.o.",
};
