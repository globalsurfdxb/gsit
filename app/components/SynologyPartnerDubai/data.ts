import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import type { ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import type { CtaDataType } from "@/app/components/common/Sections/BarcoCta";
import type { ProductRangeData } from "@/app/components/MaxhubPartnerDubai/Sections/ProductRange";
import type { SoftwareGridData } from "@/app/components/MaxhubPartnerDubai/Sections/SoftwareGrid";
import { SY_IMG as IMG, SY_STORE } from "@/app/components/SynologyProduct/shared";
import type { SeriesCompareData } from "./Sections/SeriesCompare";

// Generated from synology-partner-dubai/index.html
const CONTACT_URL = "/contact-it-services-dubai";

export const seo = {
  title: "Authorized Synology Partner in Dubai | GS IT",
  description: "GS IT is an Authorized Synology Partner in Dubai, supplying and supporting Synology DiskStation, RackStation and FlashStation storage for organisations across the UAE.",
  image: `${IMG}/synology-rackmount-storage-units.webp`,
};

export const bannerData: FeatureItem = {
  badge: { label: "Authorized Partner", alt: "Authorized Synology Partner", mark: { text: "SYNOLOGY", accent: "" } },
  tag: "Authorized Synology Partner",
  heading: "Synology’s Trusted Technology\n Delivered with GS IT’s Expertise",
  highlightLast: 5,
  description: "As an Authorized Synology Partner in Dubai, GS IT designs, supplies and supports Synology storage and data protection systems for organisations across the UAE.",
  backgroundImage: `${IMG}/synology-rackmount-storage-units.webp`,
  mobbanner: `${IMG}/synology-rackmount-storage-units.webp`,
  buttons: [
    { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#products" },
    { text: "Book a consultation", icon: "", bgButton: "bg-white", dark: false, href: CONTACT_URL },
  ],
  points: [
    { value: `${portfolioData.years}+`, desc: "years serving UAE organisations" },
    { value: `${portfolioFormatted.clients}+`, desc: "clients served to date" },
    { value: `${portfolioData.employees}+`, desc: "in-house experts across disciplines" },
    { value: `${portfolioData.google_score}/5`, desc: "average rating on Google" },
  ],
};

export const whySynologyData: BentoData = {
  tag: "Why Synology",
  heading: "One Platform for\n Files, Backup & Recovery",
  highlightLast: 4,
  subhead: "Founded in 2000, Synology develops its storage hardware and software in-house. Its systems now account for more than 13 million installations, serving homes and organisations of all sizes.",
  layout: "four",
  data: [
    {
      variant: "photo",
      image: `${IMG}/synology-diskstation-manager-desktop-with-synology-applications.webp`,
      alt: "DiskStation Manager desktop with Synology applications",
      title: "DiskStation Manager",
      dim: "The operating system on Synology NAS",
      text: ["Storage, users and applications are managed in a web browser, and extra features are added as packages."],
      chips: ["Web-based", "Btrfs file system", "Add-on packages"],
    },
    {
      variant: "dark",
      big: "Licence-free",
      title: "Active Backup Suite on Synology NAS",
      dim: "",
      text: ["Backups of PCs, servers, virtual machines and cloud accounts carry no licence fees."],
    },
    {
      variant: "light",
      big: "20,000+",
      title: "Compatible IP camera models",
      dim: "",
      text: [],
      note: "Surveillance Station records video from these cameras on the NAS.",
    },
    {
      variant: "light",
      title: "Immutable Snapshots",
      dim: "Protection against ransomware",
      text: ["Snapshot Replication keeps point-in-time copies that cannot be altered or deleted during their protection period. The feature requires the Btrfs file system."],
      chips: ["WORM retention", "Replication to another NAS", "Self-service restore"],
    },
  ],
};

export const rangeData: ProductRangeData = {
  tag: "Product range",
  heading: "The Synology Range\n for Offices & Data Centres",
  highlightLast: 5,
  subhead: "GS IT supplies Synology desktop, rackmount and all-flash systems. Each card summarises the key specifications of a model.",
  tabs: [
    {
      label: "DiskStation Plus",
      items: [
        { name: "DS2422+", image: `${IMG}/synology-ds1525-plus-synology-ds2422-plus.webp`, alt: "Synology DS2422+", text: "Twelve drive bays and a quad-core 2.2 GHz processor support larger office workloads. Capacity can grow to 24 drives.", room: "12 bays", caps: ["Up to 24 drives", "ECC memory"], href: `${SY_STORE}/ds2422-plus` },
        { name: "DS1825+ / DS1825neo+", image: `${IMG}/synology-ds1525-plus-synology-ds1825-plus.webp`, alt: "Synology DS1825+", text: "Eight bays and two 2.5GbE ports are included, with optional 10GbE or 25GbE networking. The neo+ version uses non-ECC memory.", room: "8 bays", caps: ["Up to 18 drives", "M.2 NVMe cache"], href: `${SY_STORE}/ds1825-plus` },
        { name: "DS1525+ / DS1525neo+", image: `${IMG}/synology-ds1825-plus-synology-ds1525-plus.webp`, alt: "Synology DS1525+", text: "With five bays and M.2 NVMe slots for cache or storage pools, this model scales to 15 drives with expansion units.", room: "5 bays", caps: ["2 × 2.5GbE", "Up to 15 drives"], href: `${SY_STORE}/ds1525-plus` },
        { name: "DS925+ / DS925neo+", image: `${IMG}/synology-ds1525-plus-synology-ds925-plus.webp`, alt: "Synology DS925+", text: "M.2 NVMe slots in this four-bay unit can serve as SSD cache or a storage pool, and two 2.5GbE ports are included.", room: "4 bays", caps: ["2 × 2.5GbE", "Up to 9 drives"], href: `${SY_STORE}/ds925-plus` },
        { name: "DS725+ / DS725neo+", image: `${IMG}/synology-ds1525-plus-synology-ds725-plus.webp`, alt: "Synology DS725+", text: "Smaller offices can start with two bays and grow to seven drives by adding an expansion unit.", room: "2 bays", caps: ["2.5GbE + 1GbE", "M.2 NVMe cache"], href: `${SY_STORE}/ds725-plus` },
        { name: "DS425+", image: `${IMG}/synology-ds725-plus-synology-ds425-plus.webp`, alt: "Synology DS425+", text: "Combining 2.5GbE and 1GbE ports with M.2 NVMe slots for SSD cache, the DS425+ offers four drive bays.", room: "4 bays", caps: ["2.5GbE + 1GbE", "Upgradable memory"], href: `${SY_STORE}/ds425-plus` },
        { name: "DS225+", image: `${IMG}/synology-ds725-plus-synology-ds225-plus.webp`, alt: "Synology DS225+", text: "Btrfs support, upgradable memory and a 2.5GbE port are all part of this two-bay model.", room: "2 bays", caps: ["2.5GbE + 1GbE", "Btrfs"], href: `${SY_STORE}/ds225-plus` },
      ],
      note: { label: "About neo+ versions", text: "The DS1825neo+, DS1525neo+, DS925neo+ and DS725neo+ ship with non-ECC memory. The matching + models ship with ECC memory. Plus Series models carry a three-year warranty." },
    },
    {
      label: "DiskStation XS+, Value & J",
      items: [
        { name: "DS3622xs+", image: `${IMG}/synology-ds2422-plus-synology-ds3622xs-plus.webp`, alt: "Synology DS3622xs+", text: "Six processor cores, two 10GbE ports and a dedicated management port serve demanding workloads. The system scales to 36 drives.", room: "12 bays", caps: ["2 × 10GbE", "Up to 36 drives"], href: `${SY_STORE}/ds3622xs-plus` },
        { name: "DS1823xs+", image: `${IMG}/synology-ds1825-plus-synology-ds1823xs-plus.webp`, alt: "Synology DS1823xs+", text: "Out-of-band management, a 10GbE port and M.2 NVMe slots are included in this eight-bay XS+ model.", room: "8 bays", caps: ["10GbE", "Up to 18 drives"], href: `${SY_STORE}/ds1823xs-plus` },
        { name: "DS423", image: `${IMG}/synology-ds425-plus-synology-ds423.webp`, alt: "Synology DS423", text: "Four bays and a rated noise level of 22.9 dB make this a quiet choice for shared office files.", room: "4 bays", caps: ["22.9 dB", "Btrfs"], href: `${SY_STORE}/ds423` },
        { name: "DS223", image: `${IMG}/synology-ds225-plus-synology-ds223.webp`, alt: "Synology DS223", text: "Its quad-core 1.7 GHz processor and quiet, energy-efficient design suit small offices that need two bays.", room: "2 bays", caps: ["Quad-core CPU", "Btrfs"], href: `${SY_STORE}/ds223` },
        { name: "DS124", image: `${IMG}/synology-ds124.webp`, alt: "Synology DS124", text: "One drive bay keeps this model simple, and its quad-core 1.7 GHz processor handles file sharing and backup.", room: "1 bay", caps: ["Quad-core CPU", "Btrfs"], href: `${SY_STORE}/ds124` },
        { name: "DS223j", image: `${IMG}/synology-ds223j.webp`, alt: "Synology DS223j", text: "Entry-level users can bring their files together in one place and share or sync them with little setup.", room: "2 bays", caps: ["Quiet operation", "Btrfs"], href: `${SY_STORE}/ds223j` },
      ],
      note: { label: "Warranty", text: "XS+ models carry a five-year warranty. Value and J Series models carry a two-year warranty." },
    },
    {
      label: "RackStation XS+/XS",
      items: [
        { name: "RS11626xs+", image: `${IMG}/synology-rs11626xs-plus.webp`, alt: "Synology RS11626xs+", text: "Sequential reads exceed 10,500 MB/s, and dedicated system drives keep the operating system isolated. Expansion reaches 116 bays.", room: "20 bays", caps: ["Up to 116 bays", "OS isolation"], href: `${SY_STORE}/rs11626xs-plus` },
        { name: "RS6426xs+", image: `${IMG}/synology-rs6426xs-plus.webp`, alt: "Synology RS6426xs+", text: "Expansion to 64 drives is possible with four RX1225RP units, and dual 10GbE ports are included.", room: "16 bays", caps: ["2 × 10GbE", "Up to 64 drives"], href: `${SY_STORE}/rs6426xs-plus` },
        { name: "RS4826xs+", image: `${IMG}/synology-rs4826xs-plus.webp`, alt: "Synology RS4826xs+", text: "Dual 10GbE ports and sequential reads above 6,200 MB/s support busy file and backup workloads.", room: "12 bays", caps: ["2 × 10GbE", "Up to 48 drives"], href: `${SY_STORE}/rs4826xs-plus` },
        { name: "RS3626xs", image: `${IMG}/synology-rs3626xs.webp`, alt: "Synology RS3626xs", text: "Read speeds above 6,300 MB/s and dual 10GbE ports are standard. Two expansion units take it to 36 drives.", room: "12 bays", caps: ["2 × 10GbE", "Up to 36 drives"], href: `${SY_STORE}/rs3626xs` },
        { name: "RS3621RPxs", image: `${IMG}/synology-rs2423-plus-synology-rs3621rpxs.webp`, alt: "Synology RS3621RPxs", text: "Redundant power supplies, a six-core Intel Xeon processor and two PCIe slots are part of this 12-bay design.", room: "12 bays", caps: ["Redundant power", "2 PCIe slots"], href: `${SY_STORE}/rs3621rpxs` },
        { name: "RS3618xs", image: `${IMG}/synology-rs3618xs.webp`, alt: "Synology RS3618xs", text: "Memory expands to 64 GB, and the 12-bay chassis scales to 36 drives. It runs on a quad-core 2.4 GHz processor.", room: "12 bays", caps: ["Up to 64 GB RAM", "Up to 36 drives"], href: `${SY_STORE}/rs3618xs` },
        { name: "RS1626xs+", image: `${IMG}/synology-rs1626xs-plus.webp`, alt: "Synology RS1626xs+", text: "Despite having four bays, this unit delivers over 84,000 random write IOPS and scales to 16 drives.", room: "4 bays", caps: ["2 × 10GbE", "Up to 16 drives"], href: `${SY_STORE}/rs1626xs-plus` },
      ],
      note: { label: "Warranty", text: "RackStation XS+/XS models carry a five-year warranty." },
    },
    {
      label: "RackStation Plus",
      items: [
        { name: "RS2825RP+", image: `${IMG}/synology-fs6400-synology-rs2825rp-plus.webp`, alt: "Synology RS2825RP+", text: "Scaling to 28 drives, this 16-bay unit includes 10GbE with 10GbE and 25GbE expansion options.", room: "16 bays", caps: ["10GbE", "Up to 28 drives"], href: `${SY_STORE}/rs2825rp-plus` },
        { name: "RS2423+ / RS2423RP+II", image: `${IMG}/synology-ds2422-plus-synology-rs2423-plus.webp`, alt: "Synology RS2423+", text: "Both versions offer 12 bays and scale to 24 drives. The RP+II adds redundant, hot-swappable power supplies.", room: "12 bays", caps: ["1/10GbE", "Up to 24 drives"], href: `${SY_STORE}/rs2423-plus` },
        { name: "RS1226+ / RS1226RP+", image: `${IMG}/synology-rs1221-plus-synology-rs1226-plus.webp`, alt: "Synology RS1226+", text: "Two 2.5GbE ports and M.2 NVMe slots for SSD cache are included in this 2U design. The RP+ version adds redundant power.", room: "8 bays", caps: ["2U", "Up to 12 drives"], href: `${SY_STORE}/rs1226-plus` },
        { name: "RS1221+ / RS1221RP+", image: `${IMG}/synology-fs2500-synology-rs1221-plus.webp`, alt: "Synology RS1221+", text: "Quad-core 2.2 GHz processing and optional 10GbE are offered in both versions, which scale to 12 drives.", room: "8 bays", caps: ["Optional 10GbE", "Up to 12 drives"], href: `${SY_STORE}/rs1221-plus` },
        { name: "RS826+ / RS826RP+", image: `${IMG}/synology-rs1221-plus-synology-rs826-plus.webp`, alt: "Synology RS826+", text: "In a 1U chassis, these models offer four 1GbE ports with 10GbE or 25GbE options. The RP+ adds redundant power.", room: "4 bays", caps: ["1U", "Up to 8 drives"], href: `${SY_STORE}/rs826-plus` },
        { name: "RS422+", image: `${IMG}/synology-rs1221-plus-synology-rs422-plus.webp`, alt: "Synology RS422+", text: "Shallow racks can hold this 1U unit, which has a 12-inch depth and supports optional 10GbE.", room: "4 bays", caps: ["1U, 12-inch depth", "Optional 10GbE"], href: `${SY_STORE}/rs422-plus` },
      ],
      note: { label: "Warranty", text: "RackStation Plus models carry a three-year warranty." },
    },
    {
      label: "FlashStation",
      items: [
        { name: "FS6420", image: `${IMG}/synology-fs3410-synology-fs6420.webp`, alt: "Synology FS6420", text: "This 24-bay model is rated at over 257,000 iSCSI 4K random write IOPS and uses 2.5-inch SATA SSDs.", room: "24 bays", caps: ["2 × 10GbE", "All-flash"], href: `${SY_STORE}/fs6420` },
        { name: "FS6400", image: `${IMG}/synology-fs3420-synology-fs6400.webp`, alt: "Synology FS6400", text: "Synology RAID F1 helps manage SSD endurance on this 24-bay model, which has dual eight-core processors.", room: "24 bays", caps: ["240,000 IOPS", "RAID F1"], href: `${SY_STORE}/fs6400` },
        { name: "FS3600", image: `${IMG}/synology-fs3410-synology-fs3600.webp`, alt: "Synology FS3600", text: "A 12-core processor with Turbo Boost up to 2.7 GHz powers this model, which scales to 72 SAS or SATA SSDs.", room: "24 bays", caps: ["12-core CPU", "Up to 72 SSDs"], href: `${SY_STORE}/fs3600` },
        { name: "FS3420", image: `${IMG}/synology-fs2500-synology-fs3420.webp`, alt: "Synology FS3420", text: "Performance exceeds 169,000 iSCSI 4K random write IOPS on this 24-bay model, which includes dual 10GbE ports.", room: "24 bays", caps: ["2 × 10GbE", "All-flash"], href: `${SY_STORE}/fs3420` },
        { name: "FS3410", image: `${IMG}/synology-fs2500-synology-fs3410.webp`, alt: "Synology FS3410", text: "Certified for VMware vSphere, Microsoft Hyper-V and Citrix XenServer, this model holds 24 SATA SSDs.", room: "24 bays", caps: ["2 × 10GbE", "Virtualization"], href: `${SY_STORE}/fs3410` },
        { name: "FS2500", image: `${IMG}/synology-fs200t-synology-fs2500.webp`, alt: "Synology FS2500", text: "Up to 32 GB of memory and a four-core processor support the 12 SATA SSD bays in this model.", room: "12 bays", caps: ["80,000+ IOPS", "Up to 32 GB RAM"], href: `${SY_STORE}/fs2500` },
        { name: "FS200T", image: `${IMG}/synology-fs2500-synology-fs200t.webp`, alt: "Synology FS200T", text: "Home and home office users can run this compact, quiet six-bay unit with 2.5-inch SATA SSDs.", room: "6 bays", caps: ["2.5GbE + 1GbE", "Compact desktop"], href: `${SY_STORE}/fs200t` },
      ],
      note: { label: "Warranty", text: "The FS200T carries a three-year warranty. The other FlashStation models carry a five-year warranty." },
    },
  ],
};

export const compareData: SeriesCompareData = {
  tag: "Buying guide",
  heading: "Compare the Series\n Before You Choose a Model",
  highlightLast: 5,
  subhead: "Synology groups its NAS models into series by performance and scale, and the table below shows how they differ.",
  columns: ["Series", "Form factor", "Drive bays", "Warranty", "Designed for"],
  rows: [
    ["J Series", "Desktop", "2", "2 years", "Consolidating files, with simple sharing and syncing"],
    ["Value Series", "Desktop", "1–4", "2 years", "Easy data management and secure file sharing"],
    ["Plus Series", "Desktop or rackmount", "2–16", "3 years", "Expanded data protection and data management"],
    ["XS+/XS Series", "Desktop or rackmount", "4–20", "5 years", "High-performance, reliable business storage"],
    ["FlashStation", "Rackmount or compact desktop", "6–24", "3 or 5 years", "Latency-sensitive workloads on all-flash storage"],
  ],
  notes: [
    { icon: "<path d=\"M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z\"/><path d=\"M12 8v5M12 16h.01\"/>", title: "Warranty Extensions", text: "Eligible models can have their warranty extended by two years in supported regions." },
    { icon: "<ellipse cx=\"12\" cy=\"6\" rx=\"7\" ry=\"2.5\"/><path d=\"M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6\"/><path d=\"M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6\"/>", title: "Drive Compatibility", text: "Drive support varies by model and release year, so compatibility is confirmed before quoting." },
    { icon: "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/>", title: "Software Support Status", text: "Each model has a defined support status, and each DSM version follows set life-cycle dates." },
  ],
};

export const softwareData: SoftwareGridData = {
  tag: "Software & protection",
  heading: "Software That Runs on DSM",
  highlightLast: 3,
  subhead: "These DSM packages cover file access, backup, recovery, surveillance and uptime. Our engineers configure the ones each project requires.",
  items: [
    { tag: "Files", title: "Synology Drive", text: "Staff sync and share files from computers and phones. ShareSync links folders between sites." },
    { tag: "Backup", title: "Active Backup Suite", text: "One console backs up PCs, servers, virtual machines, Microsoft 365 and Google Workspace." },
    { tag: "Backup", title: "Hyper Backup", text: "Copies go to another NAS, a USB drive or the cloud, and older versions are rotated automatically." },
    { tag: "Recovery", title: "Snapshot Replication", text: "Snapshots restore data quickly and can be replicated to a second Synology system." },
    { tag: "Security", title: "Surveillance Station", text: "This NVR software records IP cameras on the NAS, and licence packs add more cameras." },
    { tag: "Uptime", title: "High Availability", text: "Two supported units form a cluster. If one fails, services move to the other within minutes." },
  ],
};

export const projectsData: OptionCardsData = {
  tag: "Common projects",
  heading: "Synology Projects\n We Deliver for UAE Clients",
  highlightLast: 5,
  subhead: "Each project combines Synology hardware and software with installation by our engineers.",
  columns: 4,
  data: [
    { kicker: "File storage", title: "Replacing an Ageing File Server", text: "Shared folders and user permissions are moved to a Synology NAS. Staff can then reach their files through mapped drives or Synology Drive.", fit: { label: "Typical setup:", text: "Plus Series DiskStation or RackStation" } },
    { kicker: "Data protection", title: "Protecting Servers & Cloud Accounts", text: "Active Backup Suite protects servers, PCs and cloud accounts. Hyper Backup can keep a further copy at another site or in the cloud.", fit: { label: "Typical setup:", text: "Active Backup Suite & Hyper Backup" } },
    { kicker: "Multiple sites", title: "Sharing Files Across Branches", text: "Branch offices keep their own Synology units, and ShareSync keeps selected folders aligned between them.", fit: { label: "Typical setup:", text: "Synology Drive with ShareSync" } },
    { kicker: "Older units", title: "Replacing Discontinued Models", text: "Many Synology models installed in recent years are no longer sold. We plan the replacement and migrate the data to a current model.", fit: { label: "Typical setup:", text: "Plus or XS+/XS models" } },
  ],
};

export const servicesData: FeatureGridData = {
  tag: "Our services",
  heading: "What Our Engineers\n Handle on Each Project",
  highlightLast: 4,
  subhead: "Our IT engineers install and configure each Synology system after the hardware is supplied. The same team also completes any network or firewall changes the project requires.",
  columns: 4,
  data: [
    { icon: "<ellipse cx=\"12\" cy=\"6\" rx=\"7\" ry=\"2.5\"/><path d=\"M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6\"/><path d=\"M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6\"/>", title: "Capacity Planning", description: "We plan capacity, RAID levels and compatible drives." },
    { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"6\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"6\" rx=\"1.5\"/><path d=\"M7 7h.01M7 17h.01\"/>", title: "Installation", description: "Units are mounted, configured and connected on site." },
    { icon: "<path d=\"M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3\"/><path d=\"M18 3v4h-4M6 21v-4h4\"/>", title: "Data Protection", description: "Backup, snapshot and sync tasks are set up and tested." },
    { icon: "<circle cx=\"6\" cy=\"6\" r=\"2.5\"/><circle cx=\"18\" cy=\"6\" r=\"2.5\"/><circle cx=\"12\" cy=\"18\" r=\"2.5\"/><path d=\"M7.5 8 11 15.8M16.5 8 13 15.8\"/>", title: "Network Integration", description: "Switching, firewall and remote access are configured." },
  ],
  note: {
    icon: "<rect x=\"3\" y=\"3.5\" width=\"18\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"13.5\" width=\"18\" height=\"7\" rx=\"1.5\"/><path d=\"M7 7h.01M7 17h.01M11 7h6M11 17h6\"/>",
    title: "Need servers as well as storage?",
    text: "GS IT also delivers complete server and storage setups, including SAN and failover.",
    button: { text: "Explore server & storage", href: "/server-and-storage" },
  },
};

export const procedureData: ProcedureDataType = {
  tag: "Project stages",
  heading: "How a Synology Project Runs",
  highlightLast: 2,
  subhead: "Each project follows a defined sequence, and you have a named contact throughout.",
  data: [
    { title: "Consultation", text: "We review your data volumes, users and current backup arrangements." },
    { title: "Site Assessment", text: "Engineers inspect rack space, power and network connections." },
    { title: "System Design", text: "Our team selects the model, drives and backup design." },
    { title: "Proposal", text: "A written proposal details the hardware and scope of work." },
    { title: "Supply & Installation", text: "Approved hardware is supplied, installed and tested." },
  ],
};

export const trustData = [
  { value: "98%", label: "client retention rate" },
  { value: "10 min", label: "remote critical response under an AMC" },
  { value: "5", label: "disciplines covered by in-house teams" },
];

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Questions About\n Synology Storage",
  highlightLast: 2,
  faqData: [
    { question: "Which Synology series suits a small office?", answer: "Value and J Series models handle file storage and sharing for small teams. If your data is likely to grow, Plus Series models offer more bays and faster networking, and many accept expansion units. Our engineers recommend a model once they have reviewed your users and data volume." },
    { question: "How do neo+ models differ from + models?", answer: "The neo+ models ship with non-ECC memory, while the matching + models ship with ECC memory. ECC memory can detect and correct certain memory errors." },
    { question: "Do Synology backup applications require licences?", answer: "Synology does not charge licence fees for Active Backup Suite or Synology Drive on its NAS systems. Surveillance Station uses device licences, and additional cameras are added through licence packs." },
    { question: "Can the Synology warranty be extended?", answer: "For eligible models in supported regions, the warranty can be extended by two years. EW201 and EW202 must be purchased with a new device and registered within 30 days, and Extended Warranty Plus must be activated within 90 days of purchase." },
    { question: "Can we use hard drives from other brands?", answer: "Drive support depends on the model, its release year and the DSM version installed. Our team confirms compatibility for your model before any drives are included in a proposal." },
    { question: "Is GS IT an Authorized Synology Partner?", answer: "Yes. GS IT is an Authorized Synology Partner in Dubai, supplying, installing and supporting Synology systems for organisations throughout the UAE." },
    { question: "Who handles a warranty claim if a unit fails?", answer: "Contact our support team with the details of the fault. If the unit is within its Synology warranty period, GS IT files the claim with Synology and coordinates the replacement unit." },
    { question: "Does GS IT provide support after installation?", answer: "Yes. Clients can choose an optional annual maintenance contract covering firmware updates, user assistance and fault resolution, with a 10-minute remote response to critical issues. Licence and warranty dates are tracked for all clients, with reminders and renewals handled by our team." },
  ],
};

export const ctaData: CtaDataType = {
  tag: "Get started",
  heading: "Find the Right Synology\n System for Your Business",
  highlightLast: 4,
  image: `${IMG}/synology-rackmount-storage-units-2.jpeg`,
  steps: ["Share your storage, backup and user requirements with our team.", "Our engineers assess your site and recommend suitable models.", "You receive a written proposal to review and approve."],
  button: { text: "Book a consultation", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: CONTACT_URL },
};
