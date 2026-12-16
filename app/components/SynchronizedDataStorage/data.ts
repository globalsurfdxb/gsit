import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { ProblemsDataType } from "@/app/components/common/Sections/ProblemSolution";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { BackupData } from "./Sections/SyncVsBackup";
import type { OptionsData } from "./Sections/OptionsTable";
import type { ResponsibilityData } from "./Sections/ResponsibilityTable";

// Synchronized data storage page (/synchronized-data-storage).
// TODO: hero photo. The handoff's synchronized-data-storage-hero.webp was not supplied,
// so the NAS storage banner stands in until it is added.
const BANNER = "/assets/images/synchronized-data-storage/banner.png";
const BANNER_MOB = "/assets/images/synchronized-data-storage/banner-mob2.jpg";

const SYNOLOGY = { text: "Synology", href: "/synology-partner-dubai" };
const QNAP = { text: "QNAP", href: "/qnap-partner-dubai" };
const ACRONIS = { text: "Acronis", href: "/acronis-partner-dubai" };
const VEEAM = { text: "Veeam", href: "/veeam-partner-dubai" };

export const seo = {
  title: "Synchronized Data Storage in Dubai | File Sync | GS IT",
  description:
    "Synchronized data storage for UAE businesses: one current version of every file across offices, devices and Microsoft 365, delivered by GS IT in Dubai.",
  ogTitle: "Synchronized Data Storage in Dubai | GS IT",
  ogDescription:
    "One current version of every file across your offices, devices and cloud. Designed, deployed and supported by GS IT in Dubai.",
  url: "https://www.gs-it.ae/synchronized-data-storage",
  image: BANNER,
};

export const bannerData: FeatureItem = {
  // crumbs: [
  //   { label: "Home", href: "/" },
  //   { label: "IT Infrastructure", href: "/network-infrastructure" },
  //   { label: "Synchronized Data Storage" },
  // ],
  tag: "Synchronized Storage Solutions · Dubai & UAE",
  heading: "Same Files, Every Office\nSynchronized Data Storage",
  highlightLast: 3,
  description:
    "Update a proposal in Dubai, and your Abu Dhabi team reviews the exact same version moments later. GS IT makes this cross-office work effortless via synchronized storage solutions built on Synology, QNAP, or Microsoft 365 across the UAE.",
  backgroundImage: BANNER,
  backgroundImageAlt: "Network storage servers in a server room",
  mobbanner: BANNER_MOB,
  buttons: [
    { text: "Book a storage assessment", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#start" },
    { text: "Compare sync options", icon: "", bgButton: "bg-white", dark: false, href: "#options" },
  ],
  points: [
    { value: `${portfolioData.years}+ Years`, desc: "Delivering IT in the UAE" },
    { value: `${portfolioFormatted.clients}+`, desc: "UAE clients" },
    { value: `${portfolioFormatted.employees}+`, desc: "IT specialists" },
    { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
  ],
};

export const problemsData: ProblemsDataType = {
  tag: "Common Challenges",
  heading: "Signs Your Storage Needs Sync",
  highlightLast: 2,
  subhead:
    "Scattered files across inboxes, laptops, and branch servers create version mix-ups and delays. GS IT's synchronized data storage services are designed to solve these exact issues.",
  problemLabel: "The Problem",
  solutionLabel: "Our solution",
  data: [
    {
      problem: {
        title: "“Which version is final?”",
        text: "Files are shared over email and USB drives, leaving each team with a different copy that must be merged manually.",
      },
      solution: {
        title: "One current version for everyone",
        text: "Teams work in one shared folder synced across sites and devices, with earlier drafts kept in version history.",
      },
    },
    {
      problem: {
        title: "Slow branch access",
        text: "Branch staff open large files from head office over a VPN, and saving a single drawing can take minutes.",
      },
      solution: {
        title: "Instant local access, no VPN lag",
        text: "Teams work directly from a synchronized local server at LAN speed instead of pulling heavy drawings over a slow VPN connection.",
      },
    },
    {
      problem: {
        title: "Files on personal laptops",
        text: "Work is saved on desktops and personal cloud accounts. When an employee leaves or a laptop fails, the files go too.",
      },
      solution: {
        title: "Central storage under your control",
        text: "Desktop and laptop folders sync straight to business storage, so files stay safe through device failures or staff changes.",
      },
    },
    {
      problem: {
        title: "An aging file server",
        text: "Years of critical company data live on an aging, out-of-warranty server that is running out of space and nearing failure.",
      },
      solution: {
        title: "A controlled server retirement",
        text: "We move folders and permissions to a supported NAS or Microsoft 365, test access with your teams, then retire the old server.",
      },
    },
  ],
};

// Each card's bottom line is the outcome for the business
export const deliverData: ServicesDataType = {
  tag: "What We Deliver",
  heading: "One Accurate Copy,\nNo Matter Where You Look",
  highlightLast: 5,
  subhead:
    "We scope each synchronized data deployment to your sites, users, and file types, helping teams access the latest files across offices, laptops, and Microsoft 365.",
  data: [
    {
      icon: "Building2",
      title: "Multi-Site File Sync",
      description: "We replicate shared folders between offices with Synology Drive ShareSync or QNAP Hybrid Backup Sync.",
      cost: { label: "Outcome:", text: "Each office opens files at local speed." },
    },
    {
      icon: "Laptop",
      title: "Device & Remote Sync",
      description: "Desktop and mobile apps give staff access to work files on laptops and phones, with chosen folders available offline.",
      cost: { label: "Outcome:", text: "Remote staff can reach files without a VPN." },
    },
    {
      icon: "CloudUpload",
      title: "Hybrid NAS & Cloud",
      description: "Your NAS handles daily work while its cloud tools sync selected folders to OneDrive or SharePoint.",
      cost: { label: "Outcome:", text: "LAN speed in the office, cloud access outside it." },
    },
    {
      icon: "UserCheck",
      title: "Access & Secure Sharing",
      description: "We map folder permissions to teams and set up share links with expiry dates and passwords where supported.",
      cost: { label: "Outcome:", text: "Fewer large files sent as email attachments." },
    },
    {
      icon: "History",
      title: "Version History",
      description: "Previous versions remain recoverable for a retention period agreed with you, subject to platform and capacity limits.",
      cost: { label: "Outcome:", text: "A bad edit can be reversed in minutes." },
    },
    {
      icon: "ListChecks",
      title: "Migration & Cut-Over",
      description: "Before cut-over, we move data, folders and permissions from the old server or cloud and check them with your teams.",
      cost: { label: "Outcome:", text: "Staff find their usual folders even after the switch." },
    },
  ],
};

export const backupData: BackupData = {
  tag: "Data Protection",
  heading: "Built for Speed.\nProtected by Design.",
  highlightLast: 3,
  subhead:
    "Real-time sync keeps your team moving, while automated backups protect your data from accidental deletions or ransomware. We architect both together and verify a full restore before handover.",
  cards: [
    {
      title: "What Sync Does",
      text: "Sync copies each change to every connected location quickly. That may include unwanted changes like an accidentally deleted folder, an overwritten file, or ransomware encryption.",
      points: [
        "Keeps people working from the same version",
        "Version history helps with single-file mistakes",
        "Built for live collaboration, not disaster recovery",
      ],
      note: "Sync runs on Synology, QNAP or Microsoft 365, depending on your design.",
      more: { text: "See our Synology and QNAP services.", links: [SYNOLOGY, QNAP] },
    },
    {
      title: "How We Protect It",
      accent: true,
      text: "A separate backup outside the sync path keeps point-in-time copies you can restore from. Where supported, we use immutable snapshots or backup storage that cannot be changed or deleted during a set retention period.",
      points: [
        "Snapshot schedules and retention agreed with you",
        "Off-site copies through Acronis or Veeam, including Microsoft 365 data",
        "Restore tests at handover, then on a schedule under AMC",
      ],
      note: "Already running a backup? We can connect to it.",
      more: { text: "See our Acronis and Veeam services.", links: [ACRONIS, VEEAM] },
    },
  ],
};

export const optionsData: OptionsData = {
  tag: "Platform Options",
  heading: "NAS, Microsoft 365 or Both",
  highlightLast: 2,
  subhead:
    "Choosing between synchronized storage solutions comes down to file size, site count, remote working and where your data needs to stay.",
  caption: "Comparison of synchronized data storage options",
  columns: [
    { label: "On-site NAS sync", sub: "Synology, QNAP" },
    { label: "Microsoft 365", sub: "OneDrive, SharePoint" },
    { label: "Hybrid", sub: "NAS plus cloud" },
  ],
  rows: [
    {
      label: "Best for",
      values: [
        "Large files, such as design, video and engineering work, across a few offices",
        "Office documents, remote teams and co-authoring",
        "Multi-site businesses that want local speed and a cloud copy",
      ],
    },
    {
      label: "Where data lives",
      values: ["On hardware you own, in your offices", "In your Microsoft 365 tenant", "On site, with a synced copy in Microsoft 365"],
    },
    {
      label: "Offline working",
      values: ["Full local access if the internet drops", "Files set to “Always keep on this device”", "Full local access in each office"],
    },
    {
      label: "Backup",
      values: [
        "NAS snapshots plus an off-site backup copy",
        "Recycle bin and version history, plus Acronis or Veeam backup",
        "Snapshots on site and a Microsoft 365 backup",
      ],
    },
    {
      label: "Cost profile",
      values: ["Hardware up front, then support", "Per-user licenses, which many businesses already have", "Hardware plus cloud storage"],
    },
    {
      label: "Main watch-out",
      values: [
        "Needs firmware updates and capacity planning over time",
        "Very large libraries need sync planning",
        "Two platforms to manage, so clear ownership matters",
      ],
    },
  ],
  footer: "We work with Synology, QNAP and Microsoft 365. Cloud storage is delivered on Microsoft platforms.",
  links: [SYNOLOGY, QNAP, { text: "Microsoft 365", href: "/microsoft-partner-dubai" }],
};

export const processData: ProcedureDataType = {
  tag: "How We Deliver",
  heading: "The Path to\nSynced Storage",
  highlightLast: 2,
  subhead:
    "A structured rollout for synchronized storage solutions from first assessment to a fully documented setup. Monitoring and support after handover are provided under a GS IT AMC.",
  data: [
    { title: "Assess", text: "A review of your sites, users, data volumes, link speeds and current storage." },
    { title: "Design", text: "We recommend a platform and plan the folder structure, permissions and backup." },
    { title: "Deploy & Migrate", text: "Once storage is configured, your data moves across and teams confirm access." },
    { title: "Handover", text: "Sign-off follows a tested sync, a full restore and handover of user guides." },
    { title: "AMC Support", text: "Under a GS IT AMC, our team monitors sync, capacity and backups and applies updates." },
  ],
};

export const responsibilityData: ResponsibilityData = {
  title: "Who Does What",
  text: "Our typical division of responsibilities, confirmed in each proposal.",
  caption: "Typical responsibilities between GS IT and your business",
  columns: ["Activity", "GS IT", "Your business"],
  rows: [
    ["Design, sizing and configuration", "Owns", "Approves"],
    ["Data migration and permission mapping", "Owns", "Confirms folder owners"],
    ["Deciding who can access which folders", "Advises", "Owns"],
    ["Monitoring sync health and capacity", "Owns, under AMC", "Reports issues"],
    ["Backup restore tests", "Runs at handover, then under AMC", "Reviews results"],
    ["Internet links between sites", "Advises", "Owns, via your ISP"],
  ],
};

export const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "One Partner for Synced\nStorage & Backups",
  highlightLast: 3,
  subhead:
    "Slow or failed sync often traces back to network links or backup settings. GS IT covers storage, networking and backup, so the cause is investigated by one team.",
  columns: 4,
  data: [
    { value: "20+", title: "Acronis-certified engineers for backup and recovery." },
    { value: `${portfolioFormatted.clients}+`, title: "UAE clients, including Dubai Municipality, Emaar and Nakheel." },
    { value: "98%", title: "Client retention, because we stay accountable after go-live." },
    { value: "10 min", title: "Remote response on critical issues for AMC clients." },
  ],
  related: {
    text: "Related partner pages: Synology partner in Dubai, QNAP partner in Dubai, Microsoft Gold Partner, Acronis Gold Service Provider and Veeam partner in Dubai.",
    links: [
      { text: "Synology partner in Dubai", href: SYNOLOGY.href },
      { text: "QNAP partner in Dubai", href: QNAP.href },
      { text: "Microsoft Gold Partner", href: "/microsoft-partner-dubai" },
      { text: "Acronis Gold Service Provider", href: ACRONIS.href },
      { text: "Veeam partner in Dubai", href: VEEAM.href },
    ],
  },
};

export const faqData = {
  tag: "FAQ",
  heading: "Common Questions About File Sync",
  highlightLast: 3,
  faqData: [
    {
      question: "Is file sync the same as backup?",
      answer:
        "No, because sync passes each change to all connected locations, including deletions and ransomware-encrypted files, while backup keeps point-in-time copies you can restore. Each synchronized data storage design we deliver includes a backup layer or connects to the one you already run.",
    },
    {
      question: "Can you keep files in sync between our Dubai and Abu Dhabi offices?",
      answer:
        "Yes. Each office works from a local copy of shared folders, and changes replicate between sites over your internet links or a site-to-site VPN. How close the setup comes to real time data synchronization depends on link speed, which is why we size the design from your file volumes and connections before recommending hardware.",
    },
    {
      question: "Do we need a NAS, or is Microsoft 365 enough?",
      answer:
        "That depends mainly on file size, user count and where your data needs to stay. OneDrive and SharePoint work well for Office documents and remote teams, whereas large design, video or engineering files tend to perform better on a NAS at each site. Many businesses combine both, and the assessment shows which mix of synchronized storage solutions fits.",
    },
    {
      question: "Can our files stay in the UAE?",
      answer:
        "Yes, in most setups. A NAS keeps files on hardware in your own offices, and Microsoft 365 tenants provisioned in the UAE store SharePoint and OneDrive files at rest in Microsoft's UAE datacenters. Older tenants may be hosted in another region, so we check the data location in your admin center during the assessment.",
    },
    {
      question: "What happens if our internet connection drops?",
      answer:
        "Staff keep working on local copies, and changes to your synchronized data upload once the connection is back. Offices with a NAS keep full access to shared folders over the local network, and OneDrive users can open any file stored on their device. If two people edit the same file offline, the platform saves both versions for review.",
    },
    {
      question: "How is database synchronization different from file sync?",
      answer:
        "Database synchronization works at the transaction level, which keeps records consistent while the database is in use. File sync copies whole files after they change, and copying a live database file that way can corrupt it. For that reason, we keep databases out of shared sync folders and replicate them with tools designed for the database engine.",
    },
    {
      question: "Can you keep a database in step across two servers?",
      answer:
        "Yes, by replicating it to a standby server that can take over if the primary fails. When clients ask us to sync database between two servers, we check the database engine, edition and link speed first, then recommend an option such as SQL Server Always On or Veeam replication to a standby host.",
    },
    {
      question: "Can you sync data between two databases at different sites?",
      answer:
        "Yes. Data synchronization between two databases at separate locations usually runs asynchronously, with each change reaching the second site after a short delay. A stable link between offices matters most here, and the assessment shows whether that delay suits your applications.",
    },
    {
      question: "Can you work with the storage we already have?",
      answer:
        "In many cases we can, provided the hardware is still supported and has room to grow. Our assessment covers your current NAS, file server, Microsoft 365 tenant and any database sync already in place, and sound components carry over into the new design. If a device is too small for sync or no longer supported, you get a clear view of the risks of keeping it and what an upgrade would involve.",
    },
    {
      question: "Who supports the system after go-live?",
      answer:
        "GS IT supports the system after go-live for clients on an AMC agreement. Under the AMC, our team monitors your synchronized data for sync health and storage capacity, applies firmware and security updates, and helps users locate missing files. Clients without an AMC can add one after handover.",
    },
  ],
};

export const ctaData: EnquiryTabsData = {
  tag: "Next Step",
  heading: "Get a Storage Recommendation",
  highlightLast: 1,
  intro:
    "A storage assessment is the quickest way to a clear recommendation on synchronized data storage. These details help us prepare:",
  ticks: [
    "Number of offices and users",
    "Rough data volume and file types",
    "Current server, NAS or cloud storage",
    "Microsoft 365 use and any shared databases",
  ],
  steps: [],
  note: "A GS IT specialist will contact you to arrange the assessment.",
  glance: {
    strong: "Synchronized data storage in Dubai",
    text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. Storage, networking and backup from one accountable partner.`,
  },
  legend: "What do you need?",
  tabs: [
    {
      value: "assessment",
      label: "Storage assessment",
      title: "Request a storage assessment",
      pickName: "Storage assessment",
      doneName: "storage assessment",
      submitText: "Request assessment",
    },
  ],
  formSub: "A GS IT specialist will contact you to arrange it.",
  fields: [
    {
      name: "sites",
      label: "Number of offices",
      type: "select",
      show: ["assessment"],
      empty: "Select",
      options: ["1", "2 to 3", "4 to 10", "More than 10"],
    },
    {
      name: "users",
      label: "Number of users",
      type: "select",
      show: ["assessment"],
      empty: "Select",
      options: ["Up to 25", "26 to 100", "101 to 500", "More than 500"],
    },
  ],
  detailsTitle: "Your details",
  messageLabel: "What do you need to solve?",
  messagePlaceholder: "For example: branch staff wait minutes to open drawings from head office.",
  page: "synchronized-data-storage",
  formKey: "service_tabbed_enquiry",
  endpoint: "/api/form-submissions",
  submitText: "Request assessment",
  sendingText: "Sending…",
  smallText: "By submitting, you agree GS IT may contact you about this enquiry.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "storage specialist",
  againText: "Send another request",
};
