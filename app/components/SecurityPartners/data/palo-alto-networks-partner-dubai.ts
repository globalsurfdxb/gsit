import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import type { SecurityPartnerData } from "../types";

const img = (file: string) => `/assets/images/security-partners/${file}`;

// Generated from the security partner pages handoff: pages/palo-alto-networks-partner-dubai.html
export const paloAltoNetworksPartnerDubai: SecurityPartnerData = {
  slug: "palo-alto-networks-partner-dubai",
  heroStyle: "inset",
  seo: {
    title: "Palo Alto Networks Partner in Dubai | NGFW and SASE | GS IT",
    description: "GS IT is a Palo Alto Networks partner in Dubai, supplying PA-Series firewalls, Prisma SASE and Cortex, with design, deployment and support across the UAE.",
    image: img("paloalto/paloalto-hero.webp"),
    imageAlt: "Palo Alto Networks firewall security protecting a network in Dubai",
  },
  bannerData: {
    crumbs: [
      { label: "Cyber Security", href: "/cyber-security" },
      { label: "Palo Alto Networks Partner" },
    ],
    tag: "Palo Alto Networks Partner in Dubai",
    heading: "Palo Alto Networks partner in Dubai\n for firewalls, SASE and security operations",
    highlightLast: 6,
    description: "GS IT is a Palo Alto Networks partner in Dubai, supplying PA-Series firewalls, Prisma SASE and Cortex across the UAE. We size each firewall to your real traffic, migrate your rules and keep subscriptions current, so your protection works as hard in year three as on day one.",
    backgroundImage: img("paloalto/paloalto-hero.webp"),
    mobbanner: img("paloalto/paloalto-hero.webp"),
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
    tag: "Why Palo Alto Networks",
    heading: "Policy by application and user,\n not by port",
    highlightLast: 3,
    subhead: "Port-based rules no longer tell you what is crossing your network. Palo Alto Networks firewalls identify the application, the user and the content, and apply policy to each.",
    data: [
      {
        variant: "light",
        title: "App-ID and User-ID",
        dim: "Rules people can read",
        text: [
          "Policies are written around applications and users, such as “finance can use this SaaS app”, rather than IP addresses and port numbers.",
        ],
      },
      {
        variant: "light",
        title: "Inline prevention",
        dim: "Cloud-delivered subscriptions",
        text: [
          "Advanced Threat Prevention, URL Filtering, WildFire and DNS Security stop threats in real time, with updates delivered from the cloud.",
        ],
      },
      {
        variant: "dark",
        title: "Three platforms",
        dim: "Strata, Prisma SASE, Cortex",
        text: [
          "Strata secures the network, Prisma SASE secures remote users, and Cortex runs security operations.",
          "Start with one. Add the others on the same vendor when you are ready.",
        ],
      },
    ],
  },
  rangeData: {
    tag: "Palo Alto Networks products we supply",
    heading: "Palo Alto Networks,\n from branch to data centre",
    highlightLast: 5,
    subhead: "Every Palo Alto Networks family we supply, grouped by the job it does. Current models only.",
    navLabel: "Palo Alto Networks product groups",
    data: [
      {
        id: "ngfw",
        jumpLabel: "PA-Series next-generation firewalls",
        image: img("paloalto/paloalto-pa-series-firewalls.webp"),
        alt: "Palo Alto Networks PA-Series next-generation firewall appliance",
        tag: "Network security",
        title: "PA-Series next-generation firewalls",
        lead: "Hardware firewalls sized to your users, sites and inspected throughput.",
        categories: [
          { title: "Branch", text: "PA-500 Series for branch offices and retail sites, with local logging on every model." },
          {
            title: "Large branch and small campus",
            text: "PA-1400 and PA-1500 Series. The PA-1500 adds Layer 2 switching and PoE in one box.",
          },
          { title: "Perimeter and campus", text: "PA-3400 and PA-3500 Series for head offices and internet edge." },
          { title: "Data centre", text: "PA-5400 and PA-5500 Series for high throughput and decryption at scale." },
          { title: "Chassis", text: "PA-7500 for the largest data centres and service providers." },
          { title: "Rugged and OT", text: "PA-400R and PA-50R Series for industrial and harsh sites." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about PA-Series next-generation firewalls", fields: { product_area: "PA-Series firewalls" } }),
        },
      },
      {
        id: "vm",
        jumpLabel: "Virtual and cloud firewalls",
        image: img("paloalto/paloalto-virtual-cloud-firewalls.webp"),
        alt: "Palo Alto Networks virtual and cloud firewalls connecting cloud, apps and devices",
        tag: "Cloud",
        title: "Virtual and cloud firewalls",
        lead: "The same policy model for private and public clouds.",
        categories: [
          { title: "VM-Series", text: "Virtual firewalls for VMware, Hyper-V and public cloud." },
          { title: "Cloud NGFW", text: "Managed firewall service for AWS and Azure, scaling with your cloud traffic." },
          { title: "CN-Series", text: "Container firewalls for Kubernetes environments." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Virtual and cloud firewalls", fields: { product_area: "Virtual and cloud firewalls" } }),
        },
      },
      {
        id: "sase",
        jumpLabel: "Prisma SASE",
        image: img("paloalto/paloalto-prisma-sase.webp"),
        alt: "Palo Alto Networks Prisma SASE securing users, devices and branches from the cloud",
        tag: "SASE",
        title: "Prisma SASE",
        lead: "Secure access for remote users and branches, delivered from the cloud.",
        categories: [
          {
            title: "Prisma Access",
            text: "Cloud-delivered security for remote and hybrid users, with the same policy as the office.",
          },
          { title: "Prisma SD-WAN", text: "Branch connectivity that routes traffic by application and link quality." },
          { title: "Prisma Browser", text: "A secure enterprise browser for unmanaged devices and contractors." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Prisma SASE", fields: { product_area: "Prisma SASE" } }),
        },
      },
      {
        id: "cortex",
        jumpLabel: "Cortex",
        image: img("paloalto/paloalto-cortex.webp"),
        alt: "Palo Alto Networks Cortex AI-driven security operations",
        tag: "Security operations",
        title: "Cortex",
        lead: "Detection, response and automation across endpoint, network and cloud.",
        categories: [
          {
            title: "Cortex XDR",
            text: "Endpoint protection with detection and response across endpoint, network and cloud data.",
          },
          { title: "Cortex XSIAM", text: "AI-driven security operations platform that combines SIEM, XDR and automation." },
          { title: "Cortex Cloud", text: "Cloud security, the next version of Prisma Cloud, with runtime protection." },
          { title: "Cortex XSOAR", text: "Playbook automation for repeatable response steps." },
        ],
        enquire: { text: "Ask about it", href: enq("new", { src: "Range: Ask about Cortex", fields: { product_area: "Cortex" } }) },
      },
      {
        id: "mgmt",
        jumpLabel: "Subscriptions and management",
        image: img("paloalto/paloalto-subscriptions-management.webp"),
        alt: "Palo Alto Networks security subscriptions and management console",
        tag: "Operations",
        title: "Subscriptions and management",
        lead: "What keeps each firewall current, and how you run many of them.",
        categories: [
          {
            title: "Security subscriptions",
            text: "Advanced Threat Prevention, Advanced URL Filtering, Advanced WildFire and Advanced DNS Security.",
          },
          {
            title: "Strata Cloud Manager",
            text: "Cloud-based management, visibility and AI-assisted operations for your firewalls.",
          },
          { title: "Panorama", text: "Central management for multiple firewalls, on-premises or virtual." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Subscriptions and management", fields: { product_area: "Subscriptions and management" } }),
        },
      },
    ],
    platforms: {
      strong: "",
      text: "One vendor from the firewall to the SOC, with one policy model.",
      chips: ["PAN-OS", "Strata", "Prisma SASE", "Cortex", "Unit 42"],
    },
  },
  licensingData: {
    tag: "Licensing and renewals",
    heading: "The right subscriptions,\n renewed before they lapse",
    highlightLast: 4,
    subhead: "A firewall without active subscriptions still passes traffic, but stops receiving new threat protection. We size the subscriptions and track every renewal.",
    data: [
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/>",
        title: "Security subscriptions",
        text: "Choose the protections your traffic needs: threat prevention, URL filtering, WildFire and DNS security.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>",
        title: "Support and hardware cover",
        text: "Vendor support and hardware replacement on 1-year or multi-year terms.",
      },
      {
        icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 10h16M9 3v4M15 3v4\"/>",
        title: "Renewals tracked",
        text: "We track every renewal date across every firewall and renew before cover ends.",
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
        description: "We review your environment, users and risks, then recommend the Palo Alto Networks products and licence level that fit, nothing more.",
      },
      {
        icon: "Package",
        title: "Licensing and supply",
        description: "Genuine Palo Alto Networks licences registered to your organisation, with every renewal date tracked.",
      },
      {
        icon: "Wrench",
        title: "Deployment and migration",
        description: "Our security engineers deploy and configure Palo Alto, migrate from your current product and tune policies. Rule migration from your existing firewall is tested before cutover, planned around your working hours.",
      },
      {
        icon: "Headphones",
        title: "Managed support",
        description: "Monitoring, updates, policy reviews and renewals after go-live. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
      },
    ],
    related: {
      text: "Need more than Palo Alto Networks? See our cyber security services in Dubai.",
      links: [
        { text: "cyber security services in Dubai", href: "/cyber-security" },
      ],
    },
  },
  whyGsitData: {
    tag: "Why GS IT",
    heading: "One Partner.\n Every Layer of Your IT.",
    highlightLast: 5,
    subhead: "Palo Alto Networks protects one layer. We also run your network, cloud, servers and users, so a security issue has one owner instead of a chain of vendors.",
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
    heading: "Palo Alto Networks questions\n answered",
    highlightLast: 1,
    faqData: [
      {
        question: "Is GS IT a Palo Alto Networks partner in Dubai?",
        answer: "Yes. GS IT is a Palo Alto Networks partner in Dubai. We supply Palo Alto Networks firewalls, subscriptions, Prisma SASE and Cortex, and we design, deploy and support them across the UAE. Our security engineers handle sizing, rule migration, subscriptions and renewals, so one team stays accountable from first assessment to ongoing support.",
      },
      {
        question: "Which PA-Series firewall do we need?",
        answer: "Size it on threat prevention throughput with decryption switched on, not the headline firewall number on the datasheet. We review your users, internet bandwidth, sites and the traffic you need to inspect, then recommend a PA-Series model with headroom for growth.",
      },
      {
        question: "Can you migrate our rules from another firewall to Palo Alto Networks?",
        answer: "Yes. Our security engineers convert your existing firewall rules into App-ID and User-ID based policy, remove rules that are no longer used, and test everything before cutover. The switch is planned around your working hours, so the business is not disrupted.",
      },
      {
        question: "What is the difference between Cortex XDR and Cortex XSIAM?",
        answer: "Cortex XDR focuses on endpoint protection with detection and response across endpoint, network and cloud data. Cortex XSIAM is a full security operations platform that adds SIEM, automation and wider data sources. Most mid-size teams start with Cortex XDR and add XSIAM later.",
      },
      {
        question: "Do we need Prisma Access if we already have firewalls?",
        answer: "Prisma Access protects users outside the office with the same security policy as your firewalls, without routing their traffic back to head office. It suits hybrid teams, travelling staff and businesses with several branches that want consistent protection everywhere they work.",
      },
      {
        question: "Can you renew subscriptions on a firewall we bought elsewhere?",
        answer: "Yes. We renew Palo Alto Networks security subscriptions and support on firewalls bought elsewhere. While we do it, we review the configuration and PAN-OS version, and flag any rules or settings that leave gaps in your protection, before the new term starts.",
      },
    ],
  },
  enquiryData: {
    tag: "Get started",
    heading: "Plan your Palo Alto Networks setup\n with a security engineer",
    highlightLast: 4,
    steps: [
      "Tell us your users, devices and what you need to protect.",
      "We review your environment and recommend the right Palo Alto Networks products and licences.",
      "You get a clear proposal with scope, licences, timeline and quote.",
    ],
    note: "Clicked a button elsewhere on this page? The form is already filled in with what you picked.",
    glance: {
      strong: "Palo Alto Networks partner in Dubai",
      text: `· ${Number(portfolioData.clients).toLocaleString("en-US")}+ UAE clients · ${portfolioData.years}+ years. Licensing, deployment and support from one accountable team.`,
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "new",
        label: "New licences",
        title: "Request a Palo Alto Networks quote",
        pickName: "New licences",
        doneName: "Palo Alto Networks quote",
      },
      {
        value: "renewal",
        label: "Renewal",
        title: "Renew your Palo Alto Networks licence",
        pickName: "Renewal",
        doneName: "licence renewal",
      },
      {
        value: "upgrade",
        label: "Upgrade or migration",
        title: "Plan your Palo Alto Networks upgrade or migration",
        pickName: "Upgrade or migration",
        doneName: "upgrade or migration",
      },
      {
        value: "managed",
        label: "Managed support",
        title: "Ask about managed Palo Alto Networks support",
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
          "PA-Series firewalls",
          "Virtual and cloud firewalls",
          "Prisma SASE",
          "Cortex",
          "Subscription renewal",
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
    page: "palo-alto-networks-partner-dubai",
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
  footNote: "Palo Alto Networks, PAN-OS, Prisma, Cortex, Strata and Unit 42 are trademarks of Palo Alto Networks, Inc.",
};
