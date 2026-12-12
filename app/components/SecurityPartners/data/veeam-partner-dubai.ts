import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import type { SecurityPartnerData } from "../types";

const img = (file: string) => `/assets/images/security-partners/${file}`;

// Generated from the security partner pages handoff: pages/veeam-partner-dubai.html
export const veeamPartnerDubai: SecurityPartnerData = {
  slug: "veeam-partner-dubai",
  heroStyle: "light",
  seo: {
    title: "Veeam Partner in Dubai | Backup and Recovery | GS IT",
    description: "GS IT is a Veeam partner in Dubai, supplying Veeam Data Platform and Microsoft 365 backup, with design, restore testing and managed support across the UAE.",
    image: img("veeam/veeam-hero.webp"),
    imageAlt: "Veeam backup and recovery storage with cloud copy",
  },
  bannerData: {
    crumbs: [
      { label: "Cyber Security", href: "/cyber-security" },
      { label: "Veeam Partner" },
    ],
    tag: "Veeam Partner in Dubai",
    heading: "Veeam partner in Dubai\n for backup and recovery you can prove",
    highlightLast: 7,
    description: "GS IT is a Veeam partner in Dubai, supplying Veeam licences and managing backup for organisations across the UAE. We design where every copy lives, lock backups against ransomware and test restores on a schedule, so recovery is a known process, not a hope.",
    backgroundImage: img("veeam/veeam-hero.webp"),
    mobbanner: img("veeam/veeam-hero.webp"),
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
    tag: "Why Veeam",
    heading: "A backup only counts\n if it restores",
    highlightLast: 3,
    subhead: "Most backup failures are found during a restore, when it is too late. Veeam is built around recovery, and we prove it works before you need it.",
    data: [
      {
        variant: "light",
        big: "550,000+",
        title: "Organisations protected",
        dim: "Including 80% of the Fortune 500",
        text: [
          "Veeam is one of the most widely used backup platforms, so skills, integrations and support are easy to find.",
        ],
      },
      {
        variant: "light",
        title: "Immutable backups",
        dim: "Ransomware cannot touch them",
        text: [
          "Backups can be locked so they cannot be changed or deleted for a set period, even by an attacker with admin rights.",
        ],
      },
      {
        variant: "dark",
        title: "Every workload",
        dim: "One platform",
        text: [
          "Virtual machines, physical servers, cloud, Microsoft 365, file shares and Kubernetes, from one console.",
          "Recover a single file, a mailbox or a whole site.",
        ],
      },
    ],
  },
  rangeData: {
    tag: "Veeam products we supply",
    heading: "Veeam products,\n matched to what you run",
    highlightLast: 5,
    subhead: "Every Veeam product we supply, grouped by the job it does.",
    navLabel: "Veeam product groups",
    data: [
      {
        id: "vdp",
        jumpLabel: "Veeam Data Platform",
        image: img("veeam/veeam-data-platform.webp"),
        alt: "Veeam Data Platform backup and recovery",
        tag: "Platform",
        title: "Veeam Data Platform",
        lead: "Backup, recovery and monitoring for your servers and virtual machines, in three editions.",
        categories: [
          { title: "Foundation", text: "Backup and recovery for every workload, with immutable copies and malware detection." },
          { title: "Advanced", text: "Adds monitoring, analytics, threat insights and proactive threat detection." },
          { title: "Premium", text: "Adds orchestrated recovery and compliance reporting for full disaster recovery plans." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Veeam Data Platform", fields: { product_area: "Veeam Data Platform" } }),
        },
      },
      {
        id: "saas",
        jumpLabel: "Microsoft 365 and cloud backup",
        image: img("veeam/veeam-microsoft-365-cloud-backup.webp"),
        alt: "Veeam Microsoft 365 and cloud backup",
        tag: "SaaS and cloud",
        title: "Microsoft 365 and cloud backup",
        lead: "Your cloud data is your responsibility to back up. These products cover it.",
        categories: [
          {
            title: "Veeam Backup for Microsoft 365",
            text: "Backs up Exchange Online, SharePoint, OneDrive and Teams, with item-level restore.",
          },
          {
            title: "Veeam Data Cloud",
            text: "Backup as a service for Microsoft 365, Entra ID and Salesforce, with nothing to host.",
          },
          { title: "Cloud-native backup", text: "Veeam Backup for AWS, Microsoft Azure and Google Cloud workloads." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Microsoft 365 and cloud backup", fields: { product_area: "Microsoft 365 and cloud backup" } }),
        },
      },
      {
        id: "store",
        jumpLabel: "Secure storage and appliances",
        image: img("veeam/veeam-secure-storage-appliances.webp"),
        alt: "Veeam secure backup storage and appliances",
        tag: "Storage",
        title: "Secure storage and appliances",
        lead: "Somewhere safe for the copies attackers look for first.",
        categories: [
          { title: "Veeam Data Cloud Vault", text: "Cloud storage for backups with immutability on by default." },
          {
            title: "Veeam Software Appliance",
            text: "Pre-hardened, ready-to-run backup appliance that reduces setup and attack surface.",
          },
          { title: "Kasten", text: "Backup and recovery for Kubernetes applications." },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Secure storage and appliances", fields: { product_area: "Secure storage" } }),
        },
      },
      {
        id: "ops",
        jumpLabel: "Monitoring and orchestrated recovery",
        image: img("veeam/veeam-monitoring-orchestrated-recovery.webp"),
        alt: "Veeam monitoring and orchestrated recovery",
        tag: "Recovery",
        title: "Monitoring and orchestrated recovery",
        lead: "Know every job ran, and recover in the right order.",
        categories: [
          { title: "Veeam ONE", text: "Monitoring and reporting for backup jobs and the infrastructure they protect." },
          {
            title: "Veeam Recovery Orchestrator",
            text: "Automated, documented recovery plans that you can test without disruption.",
          },
        ],
        enquire: {
          text: "Ask about it",
          href: enq("new", { src: "Range: Ask about Monitoring and orchestrated recovery", fields: { product_area: "Monitoring and recovery" } }),
        },
      },
    ],
    platforms: {
      strong: "",
      text: "One backup platform across the workloads you actually run.",
      chips: ["VMware", "Hyper-V", "Physical servers", "Microsoft 365", "AWS, Azure, Google Cloud", "Kubernetes"],
    },
  },
  licensingData: {
    tag: "Licensing and renewals",
    heading: "The right Veeam edition,\n renewed before it lapses",
    highlightLast: 4,
    subhead: "We size licences to your real workloads and retention needs, so you protect everything that matters without paying for what you do not use.",
    data: [
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/>",
        title: "Foundation, Advanced or Premium",
        text: "Choose by how much monitoring and recovery orchestration you need, not by default.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>",
        title: "Licences that move",
        text: "Veeam licences are counted per workload, so you can protect virtual, physical or cloud workloads with the same licence pool.",
      },
      {
        icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 10h16M9 3v4M15 3v4\"/>",
        title: "Renewals tracked",
        text: "We track every renewal and renew on time, so support and updates never lapse.",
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
        description: "We review your environment, users and risks, then recommend the Veeam products and licence level that fit, nothing more.",
      },
      {
        icon: "Package",
        title: "Licensing and supply",
        description: "Genuine Veeam licences registered to your organisation, with every renewal date tracked.",
      },
      {
        icon: "Wrench",
        title: "Deployment and migration",
        description: "Our security engineers deploy and configure Veeam, migrate from your current product and tune policies. Restore tests run on a schedule, with a short report you can show auditors.",
      },
      {
        icon: "Headphones",
        title: "Managed support",
        description: "Monitoring, updates, policy reviews and renewals after go-live. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
      },
    ],
    related: {
      text: "Need more than Veeam? See our cyber security services in Dubai.",
      links: [
        { text: "cyber security services in Dubai", href: "/cyber-security" },
      ],
    },
  },
  whyGsitData: {
    tag: "Why GS IT",
    heading: "One Partner.\n Every Layer of Your IT.",
    highlightLast: 5,
    subhead: "Veeam protects one layer. We also run your network, cloud, servers and users, so a security issue has one owner instead of a chain of vendors.",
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
    heading: "Veeam questions\n answered",
    highlightLast: 1,
    faqData: [
      {
        question: "Is GS IT a Veeam partner in Dubai?",
        answer: "Yes. GS IT is a Veeam partner in Dubai. We supply Veeam licences, design and deploy your backup, and then manage it and test restores on a schedule for organisations across the UAE, from single servers to large multi-site environments.",
      },
      {
        question: "Which Veeam Data Platform edition do we need?",
        answer: "Foundation covers backup and recovery for most organisations. Advanced adds monitoring, analytics and threat detection. Premium adds orchestrated disaster recovery and compliance reporting. We recommend an edition after reviewing your workloads and how quickly you need to recover after an outage.",
      },
      {
        question: "Do we need to back up Microsoft 365?",
        answer: "Yes. Microsoft keeps the service running, but recovering deleted or encrypted data is your responsibility under its shared model. Veeam Backup for Microsoft 365 or Veeam Data Cloud gives you independent copies you control, stored where you choose, with item-level restore for mail, files and Teams data.",
      },
      {
        question: "How does Veeam protect backups from ransomware?",
        answer: "Veeam can write backups to immutable storage, which cannot be changed or deleted for a set period. Combined with an offsite copy and malware scanning on restore, it gives you a clean copy to recover from, even if your main systems are compromised.",
      },
      {
        question: "Can you upgrade our existing Veeam to the latest version?",
        answer: "Yes. We plan and run upgrades, including to Veeam Backup and Replication v13. We check compatibility with your hypervisor and storage first, schedule the upgrade outside working hours and confirm every backup job runs cleanly afterwards, with no gap in protection.",
      },
      {
        question: "Can you take over a Veeam setup another provider installed?",
        answer: "Yes. We audit existing Veeam deployments, fix failing jobs and gaps in retention, and check that backups are protected against ransomware. Then we take the setup into ongoing support, with restore tests on a schedule and reports you can share.",
      },
    ],
  },
  enquiryData: {
    tag: "Get started",
    heading: "Plan your Veeam setup\n with a security engineer",
    highlightLast: 4,
    steps: [
      "Tell us your users, devices and what you need to protect.",
      "We review your environment and recommend the right Veeam products and licences.",
      "You get a clear proposal with scope, licences, timeline and quote.",
    ],
    note: "Clicked a button elsewhere on this page? The form is already filled in with what you picked.",
    glance: {
      strong: "Veeam partner in Dubai",
      text: `· ${Number(portfolioData.clients).toLocaleString("en-US")}+ UAE clients · ${portfolioData.years}+ years. Licensing, deployment and support from one accountable team.`,
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "new",
        label: "New licences",
        title: "Request a Veeam quote",
        pickName: "New licences",
        doneName: "Veeam quote",
      },
      {
        value: "renewal",
        label: "Renewal",
        title: "Renew your Veeam licence",
        pickName: "Renewal",
        doneName: "licence renewal",
      },
      {
        value: "upgrade",
        label: "Upgrade or migration",
        title: "Plan your Veeam upgrade or migration",
        pickName: "Upgrade or migration",
        doneName: "upgrade or migration",
      },
      {
        value: "managed",
        label: "Managed support",
        title: "Ask about managed Veeam support",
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
          "Veeam Data Platform",
          "Microsoft 365 and cloud backup",
          "Secure storage",
          "Disaster recovery",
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
    page: "veeam-partner-dubai",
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
  footNote: "Veeam and Kasten are trademarks of Veeam Software.",
};
