import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { FilterCatalogueData } from "@/app/components/common/Sections/FilterCatalogue";
import type { OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { ST_IMG, ST_STORE } from "@/app/components/HuaweiProduct/products/storage-shared";
import { contactData } from "@/app/components/common/data";

// Generated from huawei-partner-dubai/huawei-data-storage-solutions/index.html

const BANNER = "/assets/images/huawei/storage-hero.webp";
const store = (slug: string) => `${ST_STORE}/${slug}`;
const img = (slug: string) => `${ST_IMG}/${slug}.webp`;

export const seo = {
  title: "Huawei Data Storage in Dubai | OceanStor | GS IT",
  description: "Huawei OceanStor all-flash, AI, scale-out and hybrid storage plus OceanProtect backup, from GS IT in Dubai with sizing, installation and support.",
  image: "/assets/images/huawei/og/og-huawei-data-storage-solutions.jpg", // 1200 x 630 social card
  imageAlt: "Huawei OceanStor storage and OceanProtect backup, GS IT",
};

export const bannerData = {
  badge: { label: "Huawei partner in Dubai", logo: "/assets/images/huawei/huawei-logo.svg", alt: "Huawei" },
  crumbs: [{ label: "GS IT Store", href: "/" }, { label: "Data storage" }, { label: "Huawei" }],
  tag: "Huawei data storage",
  heading: "Huawei OceanStor storage\n and OceanProtect backup",
  highlightLast: 3,
  description: "Current Huawei all-flash, AI, scale-out and hybrid storage, plus backup appliances that protect it. GS IT sizes the system to your workloads, installs it, migrates your data and supports it after go-live.",
  backgroundImage: BANNER,
  mobbanner: BANNER,
  buttons: [
    { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Get a quote", icon: "", bgButton: "bg-white", dark: false, href: enq("quote", { src: "Hero: Get a quote" }) },
  ],
  points: [
    { value: "0.03 ms", desc: "all-flash latency" },
    { value: "8 nines", desc: "system availability" },
    { value: "Leader", desc: "2025 Gartner Magic Quadrant" },
  ],
};

export const whyData: BentoData = {
  tag: "Why Huawei storage",
  heading: "Fast data, kept safe,\n at any scale",
  highlightLast: 3,
  subhead: "Slow storage shows up everywhere: in reports that take minutes, VMs that lag and backups that overrun the night. OceanStor keeps applications fast, and OceanProtect gets data back when something goes wrong.",
  data: [
    {
      variant: "light",
      big: "Leader",
      title: "2025 Gartner Magic Quadrant",
      dim: "Enterprise Storage Platforms",
      text: ["Gartner named Huawei a Leader in its 2025 Magic Quadrant for Enterprise Storage Platforms."],
    },
    {
      variant: "light",
      title: "SAN and NAS in one",
      dim: "One system for blocks and files",
      text: ["Current Dorado models serve databases, VMs and file shares from the same array, with active-active controllers."],
    },
    {
      variant: "dark",
      title: "Backup built for recovery",
      dim: "Restore in hours, not days",
      text: ["OceanProtect appliances back up at up to 218 TB and restore at up to 198 TB per hour, with ransomware detection built in.", "Figures for the new X9100, per Huawei."],
    },
  ],
};

export const catalogueData: FilterCatalogueData = {
  tag: "OceanStor range",
  heading: "Huawei storage\n and backup series",
  highlightLast: 3,
  subhead: "Filter by storage type, scale and workload. Current series only: earlier generations such as Dorado V6 and OceanStor V5 are left out, and we recommend their replacements.",
  sidebarTitle: "Filter storage systems",
  noun: "Huawei storage series",
  emptyText: "No storage systems match these filters.",
  linkLabel: "View product",
  helpCard: {
    tag: "Need help?",
    title: "Not sure which storage?",
    text: "Tell us your capacity, workloads and growth. A GS IT storage engineer will size the system, with headroom for growth and backup.",
    button: { text: "Talk to an expert", href: enq("quote", { src: "Listing: Talk to an expert" }) },
  },
  quick: {
    group: "type",
    label: "Storage type",
    all: "All",
    options: [
      { value: "af", label: "All-flash" },
      { value: "ai", label: "AI" },
      { value: "so", label: "Scale-out" },
      { value: "hy", label: "Hybrid" },
      { value: "bk", label: "Backup" },
    ],
  },
  groups: [
    {
      key: "type",
      title: "Storage type",
      options: [
        { value: "af", label: "All-flash" },
        { value: "ai", label: "AI storage" },
        { value: "so", label: "Scale-out" },
        { value: "hy", label: "Hybrid flash" },
        { value: "bk", label: "Backup appliance" },
      ],
    },
    {
      key: "scale",
      title: "Scale",
      options: [
        { value: "entry", label: "Entry" },
        { value: "mid", label: "Midrange" },
        { value: "high", label: "High-end" },
      ],
    },
    {
      key: "wl",
      title: "Workload",
      options: [
        { value: "db", label: "Databases and VMs" },
        { value: "file", label: "File sharing" },
        { value: "ai", label: "AI and analytics" },
        { value: "bk", label: "Backup and recovery" },
      ],
    },
  ],
  products: [
    {
      tag: "Entry NAS",
      title: "OceanStor Dorado 2100",
      description: "Entry all-flash file storage for file sharing, remote offices and backup targets, with NAS and S3 in one box.",
      image: img("oceanstor-dorado-2100"),
      href: store("oceanstor-dorado-2100"),
      specs: [{ label: "Protocols", value: "NFS, SMB/CIFS, NDMP, S3" }, { label: "Controllers", value: "Up to 8" }, { label: "Ports", value: "1, 10 and 25GE" }, { label: "Max SSDs", value: "400" }],
      filters: { type: ["af"], scale: ["entry"], wl: ["file", "bk"] },
      enquireHref: enq("quote", { model: "OceanStor Dorado 2100", src: "Card: OceanStor Dorado 2100" }),
    },
    {
      tag: "Entry all-flash",
      title: "OceanStor Dorado 3000",
      description: "Entry converged all-flash for SMEs and branches, running databases, VMs and file shares on one system.",
      image: img("oceanstor-dorado-2100"),
      href: store("oceanstor-dorado-3000"),
      specs: [{ label: "Protocols", value: "FC, iSCSI, NVMe/RoCE, NVMe/TCP, NFS, SMB, S3" }, { label: "Controllers", value: "Up to 16" }, { label: "Cache", value: "128 to 256 GB per enclosure" }, { label: "RAID", value: "5, 6, 10, RAID-TP" }],
      filters: { type: ["af"], scale: ["entry"], wl: ["db", "file"] },
      enquireHref: enq("quote", { model: "OceanStor Dorado 3000", src: "Card: OceanStor Dorado 3000" }),
    },
    {
      tag: "Midrange all-flash",
      title: "OceanStor Dorado 5000 and 6000",
      description: "Midrange all-flash for core databases and virtualisation, with SAN and NAS active-active.",
      image: img("oceanstor-dorado-5000-6000"),
      href: store("oceanstor-dorado-5000-6000"),
      specs: [{ label: "Controllers", value: "Up to 32" }, { label: "Cache", value: "256 GB to 2 TB per enclosure" }, { label: "Front-end ports", value: "Up to 48 per enclosure" }, { label: "SSDs", value: "Up to 30.72 TB NVMe" }],
      filters: { type: ["af"], scale: ["mid"], wl: ["db", "file"] },
      enquireHref: enq("quote", { model: "OceanStor Dorado 5000 and 6000", src: "Card: OceanStor Dorado 5000 and 6000" }),
    },
    {
      tag: "High-end all-flash",
      title: "OceanStor Dorado 8000 and 18000",
      description: "High-end all-flash for mission-critical banking, telecom and government systems.",
      image: img("oceanstor-dorado-8000-18000"),
      href: store("oceanstor-dorado-8000-18000"),
      specs: [{ label: "Performance", value: "Over 100 million IOPS" }, { label: "Latency", value: "0.03 ms" }, { label: "Controllers", value: "Up to 64 / 128" }, { label: "Front end", value: "Up to 64G FC, 100GE" }],
      filters: { type: ["af"], scale: ["high"], wl: ["db"] },
      enquireHref: enq("quote", { model: "OceanStor Dorado 8000 and 18000", src: "Card: OceanStor Dorado 8000 and 18000" }),
    },
    {
      tag: "AI storage",
      title: "OceanStor A600",
      description: "AI storage for model training and inference, with a KV cache layer that speeds up responses.",
      image: img("oceanstor-a600"),
      href: store("oceanstor-a600"),
      specs: [{ label: "Per 2U enclosure", value: "160 GB/s, 3.6 million IOPS" }, { label: "Enclosure", value: "2U, 36 NVMe, 1.1 PB raw" }, { label: "Scale", value: "2 to 32 controllers" }, { label: "Inference", value: "Up to 78% lower time to first token" }],
      filters: { type: ["ai"], scale: ["mid"], wl: ["ai"] },
      enquireHref: enq("quote", { model: "OceanStor A600", src: "Card: OceanStor A600" }),
    },
    {
      tag: "AI flagship",
      title: "OceanStor A800",
      description: "High-performance AI storage for large training clusters, scaling to exabytes.",
      image: img("oceanstor-a800"),
      href: store("oceanstor-a800"),
      specs: [{ label: "Bandwidth", value: "500 GB/s per enclosure" }, { label: "Enclosure", value: "8U, 64 NVMe SSDs" }, { label: "Controllers", value: "Up to 512" }, { label: "Scale", value: "Exabyte level" }],
      filters: { type: ["ai"], scale: ["high"], wl: ["ai"] },
      enquireHref: enq("quote", { model: "OceanStor A800", src: "Card: OceanStor A800" }),
    },
    {
      tag: "Scale-out all-flash",
      title: "OceanStor Pacific 9928",
      description: "Flagship scale-out all-flash for HPC, AI data lakes and high-throughput file workloads.",
      image: img("oceanstor-pacific-9900"),
      href: store("oceanstor-pacific-9928"),
      specs: [{ label: "Per node", value: "150 GB/s, 3 million IOPS" }, { label: "Node", value: "2U, 36 SSD slots" }, { label: "Nodes", value: "Up to 4,096" }, { label: "SSDs", value: "Up to 61.44 TB" }],
      filters: { type: ["so"], scale: ["high"], wl: ["ai", "file"] },
      enquireHref: enq("quote", { model: "OceanStor Pacific 9928", src: "Card: OceanStor Pacific 9928" }),
    },
    {
      tag: "High-density flash",
      title: "OceanStor Pacific 9926",
      description: "High-density scale-out all-flash for large data lakes, archives and backup, at low power per terabyte.",
      image: img("oceanstor-pacific-9900"),
      href: store("oceanstor-pacific-9926"),
      specs: [{ label: "Raw capacity", value: "552.96 to 2,211.84 TB per node" }, { label: "Node", value: "2U, 36 SSD slots" }, { label: "Power", value: "0.25 W per TB" }, { label: "Rebuild", value: "1 TB in 10 minutes" }],
      filters: { type: ["so"], scale: ["high"], wl: ["ai", "file", "bk"] },
      enquireHref: enq("quote", { model: "OceanStor Pacific 9926", src: "Card: OceanStor Pacific 9926" }),
    },
    {
      tag: "Scale-out hybrid",
      title: "OceanStor Pacific 9540",
      description: "Scale-out hybrid storage for video, archives and large file sets that need capacity over speed.",
      image: img("oceanstor-pacific-9540"),
      href: store("oceanstor-pacific-9540"),
      specs: [{ label: "Capacity", value: "216 to 864 TB per node" }, { label: "Node", value: "4U" }, { label: "Erasure coding", value: "Up to 22+2" }, { label: "Utilisation", value: "Up to 91.6%" }],
      filters: { type: ["so", "hy"], scale: ["mid", "high"], wl: ["file", "bk"] },
      enquireHref: enq("quote", { model: "OceanStor Pacific 9540", src: "Card: OceanStor Pacific 9540" }),
    },
    {
      tag: "Hybrid flash",
      title: "OceanStor hybrid flash storage",
      description: "Current hybrid flash that mixes SSDs and HDDs in one system, for general workloads that need capacity at a lower cost per terabyte.",
      image: img("oceanstor-hybrid-flash"),
      href: store("oceanstor-hybrid-flash"),
      specs: [{ label: "Entry", value: "OceanStor 5120, 5220" }, { label: "Midrange", value: "OceanStor 5310, 5510, 5610" }, { label: "High-end", value: "OceanStor 6810, 18510, 18810" }, { label: "Replaces", value: "OceanStor V5 series" }],
      filters: { type: ["hy"], scale: ["entry", "mid", "high"], wl: ["db", "file"] },
      enquireHref: enq("quote", { model: "OceanStor hybrid flash storage", src: "Card: OceanStor hybrid flash storage" }),
    },
    {
      tag: "Backup appliance",
      title: "OceanProtect X series",
      description: "All-flash backup appliances that back up and restore fast, with ransomware detection and immutable copies.",
      image: img("oceanprotect-x-series"),
      href: store("oceanprotect-x-series"),
      specs: [{ label: "Models", value: "X8100, X9100 (new); X3000 to X9000" }, { label: "Backup", value: "Up to 218 TB per hour" }, { label: "Data reduction", value: "Up to 90:1 (X8100, X9100)" }, { label: "Ransomware", value: "Detection, WORM and air gap" }],
      filters: { type: ["bk"], scale: ["entry", "mid", "high"], wl: ["bk"] },
      enquireHref: enq("quote", { model: "OceanProtect X series", src: "Card: OceanProtect X series" }),
    },
  ],
};

export const managementData: OptionCardsData = {
  tag: "Management",
  heading: "Run your storage\n the way your team works",
  highlightLast: 5,
  subhead: "How you manage storage depends on how many systems you run. We set up the option that fits and document it for your team.",
  data: [
    { kicker: "Single system", title: "DeviceManager", text: "Each OceanStor system has a web console for capacity, performance, snapshots and alerts." },
    { kicker: "Many systems", title: "iMasterCloud DME IQ", text: "Huawei's intelligent cloud O&M platform monitors storage across sites from one place, using insight from over 190,000 Huawei devices." },
    { kicker: "Ongoing", title: "Managed by GS IT", text: "Health checks, firmware updates and capacity planning under a GS IT AMC contract." },
  ],
};

export const useCasesData: FeatureGridData = {
  tag: "Use cases",
  heading: "Where Huawei storage\n fits your business",
  highlightLast: 3,
  subhead: "Most projects start with one workload and grow to cover the rest.",
  data: [
    { icon: "<ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"/>", title: "Databases", description: "All-flash for ERP, finance and core systems that cannot wait." },
    { icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>", title: "Virtualisation", description: "Shared storage for VMware, Hyper-V and private cloud." },
    { icon: "<path d=\"M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"/>", title: "File sharing", description: "NAS for departments, branches and remote offices." },
    { icon: "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4\"/>", title: "AI and analytics", description: "Data lakes and AI storage for training and inference." },
    { icon: "<path d=\"M4 4v6h6\"/><path d=\"M4.5 15a8 8 0 1 0 1.9-8.3L4 10\"/>", title: "Backup and recovery", description: "Fast backup and restore, with ransomware protection." },
    { icon: "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>", title: "Disaster recovery", description: "Replication and active-active between two sites." },
  ],
};

export const procedureData = {
  tag: "How we deliver",
  heading: "From storage sizing\n to supported system",
  highlightLast: 3,
  subhead: "Every step ends with a clear output, so you know where the project stands.",
  data: [
    { title: "Assess", text: "Capacity, performance, growth and the workloads on your current storage." },
    { title: "Design", text: "System, drives, protection and network in one proposal." },
    { title: "Install", text: "Racking, cabling, configuration and connection to your servers." },
    { title: "Migrate", text: "Data moved from your old storage, with cutover outside working hours." },
    { title: "Support", text: "Health checks, firmware updates and on-site help after go-live." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Huawei storage\n questions answered",
  highlightLast: 2,
  faqData: [
    { question: "Which Huawei storage do I need?", answer: "It depends on your workloads. Databases and VMs suit Dorado all-flash. Large file sets and data lakes suit OceanStor Pacific. AI training suits the A series. We size from your capacity, performance and growth figures." },
    { question: "All-flash or hybrid?", answer: "All-flash suits databases, VMs and anything sensitive to latency. Hybrid flash costs less per terabyte and suits general file and archive data. Many businesses run both, with data placed by workload." },
    { question: "Can one system serve both SAN and NAS?", answer: "Yes. Current Dorado models run block and file storage on the same system, so databases, VMs and file shares share one array." },
    { question: "Can you migrate data from our current storage?", answer: "Yes, from Huawei or another brand. We plan the migration, move the data and cut over outside working hours, so users keep working." },
    { question: "Why don't I see older Huawei storage here?", answer: "We list current series only, so you don't buy into a range being phased out. If you run Dorado V6 or OceanStor V5, we can still support it and plan the upgrade." },
    { question: "Do you install and support Huawei storage?", answer: "Yes. GS IT is a Huawei partner in Dubai. We size, install and configure your storage and backup, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
  ],
};

// Quote form: the hero, catalogue cards and help card open its tabs (prefilled with the series picked)
export const enquiryData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Plan your storage\n with a storage engineer",
  highlightLast: 4,
  steps: ["Tell us your capacity, workloads and current storage.", "We size the system, drives and backup.", "You get a proposal with the design, bill of materials, timeline and quote."],
  note: "Clicked Enquire on a product? The form is already filled in with what you picked.",
  legend: "What do you need?",
  tabs: [
    { value: "quote", label: "New storage", title: "Request a Huawei storage quote", pickName: "New storage", doneName: "storage quote", modelField: "model" },
    { value: "replace", label: "Replace existing storage", title: "Plan your storage upgrade", pickName: "Replace existing storage", doneName: "storage upgrade", modelField: "model" },
    { value: "support", label: "Support", title: "Get support for your Huawei storage", pickName: "Support", doneName: "support" },
  ],
  fields: [
    { name: "model", label: "Storage series", type: "select", show: ["quote", "replace"], full: true, empty: "Not sure, help me choose", options: ["OceanStor Dorado 2100", "OceanStor Dorado 3000", "OceanStor Dorado 5000 and 6000", "OceanStor Dorado 8000 and 18000", "OceanStor A600", "OceanStor A800", "OceanStor Pacific 9928", "OceanStor Pacific 9926", "OceanStor Pacific 9540", "OceanStor hybrid flash storage", "OceanProtect X series"] },
    { name: "capacity", label: "Usable capacity needed", type: "select", show: ["quote", "replace"], empty: "Select", options: ["Up to 50 TB", "50 to 200 TB", "200 TB to 1 PB", "Over 1 PB"] },
    { name: "workload", label: "Main workload", type: "select", show: ["quote", "replace"], empty: "Select", options: ["Databases and VMs", "File sharing", "AI and analytics", "Backup and recovery", "Mixed"] },
    { name: "sites", label: "Number of sites", type: "number", show: ["quote", "replace"], placeholder: "1" },
    { name: "timeline", label: "Timeline", type: "select", show: ["quote", "replace"], empty: "Not sure yet", options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Later"] },
    { name: "current_equipment", label: "Current storage", type: "text", show: ["replace", "support"], full: true, placeholder: "e.g. Huawei Dorado V6, OceanStor V5, Dell, NetApp, other brand" },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Capacity, workloads, growth, timeline",
  page: "huawei-data-storage-solutions",
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "A GS IT storage engineer will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "storage engineer",
  againText: "Send another request",
};

export const footNote = "Huawei, OceanStor, OceanStor Dorado, OceanStor Pacific, and OceanProtect are trademarks of Huawei Technologies Co., Ltd.";
