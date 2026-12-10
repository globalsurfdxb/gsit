import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { FamilyGroupsData } from "@/app/components/common/Sections/FamilyGroups";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import type { CtaDataType } from "@/app/components/common/Sections/BarcoCta";
import type { WhyCardsData } from "./Sections/WhyCards";
import type { ServiceStepsData } from "./Sections/ServiceSteps";
import type { ChecklistData } from "./Sections/FeatureChecklist";

// Generated from qnap-partner-dubai.html (QNAP pages handoff, round 1)
const IMG = "/assets/images/qnap-partner-dubai";
const CONTACT_URL = "/contact-it-services-dubai";

export const seo = {
  // Handoff note: "Authorized QNAP Dealer" is an authorization claim. Keep it only if QNAP or its UAE distributor
  // has authorized GS IT; otherwise use "QNAP Partner in Dubai | QNAP NAS Dealer | GS IT".
  title: "QNAP Partner in Dubai | Authorized QNAP Dealer | GS IT",
  description:
    `QNAP partner in Dubai for NAS and cloud storage. GS IT supplies, installs and supports QNAP for ${portfolioFormatted.clients}+ UAE clients. Talk to a storage specialist today.`,
  image: `${IMG}/qnap-nas-hero-banner.webp`,
  imageAlt: "QNAP NAS units for business storage in Dubai",
};

export const bannerData: FeatureItem = {
  crumbs: [{ label: "Home", href: "/" }, { label: "QNAP Partner" }],
  tag: "QNAP partner in Dubai",
  heading: "QNAP Partner in Dubai.\n Storage That Grows With You.",
  highlightLast: 5,
  description:
    "GS IT is a QNAP partner in Dubai, supplying and installing QNAP NAS and cloud storage for businesses across the UAE. You get a model sized to your data, backup and snapshots set up from day one, and one team accountable after go-live.",
  backgroundImage: `${IMG}/qnap-nas-hero-banner.webp`,
  mobbanner: `${IMG}/qnap-nas-hero-banner.webp`,
  buttons: [
    { text: "Explore QNAP range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Talk to a storage specialist", icon: "", bgButton: "bg-white", dark: false, href: CONTACT_URL },
  ],
};

export const whyQnapData: WhyCardsData = {
  tag: "Why QNAP",
  heading: "Business Storage\n Without Enterprise Overhead",
  highlightLast: 3,
  subhead:
    "QNAP brings enterprise storage features to hardware a growing business can justify, from a two-bay office unit to rackmount and all-flash systems.",
  data: [
    {
      icon: "ChartNoAxesColumnIncreasing",
      title: "Room to grow",
      text: "Start with the bays you need today. Add drives or expansion units as your data grows.",
      outcome: "No forklift replacement in year three.",
    },
    {
      icon: "Layers",
      title: "Two operating systems",
      text: "QTS for everyday file serving. QuTS hero, built on ZFS, for self-healing data and inline deduplication.",
      outcome: "The right OS for the workload, not one size for all.",
    },
    {
      icon: "ShieldCheck",
      title: "Protection built in",
      text: "Snapshots, Hybrid Backup Sync and immutable cloud copies come with the platform.",
      outcome: "Roll back fast after a deletion or ransomware hit.",
    },
    {
      icon: "Coins",
      title: "Value for money",
      text: "Backup, sync, virtualisation and remote access apps come with the NAS at no extra licence cost.",
      outcome: "More storage per dirham spent.",
    },
  ],
};

// Range cards. Category pages are planned: when /qnap-nas-dubai and /qnap-cloud-storage exist, link each card to its page
// ("QNAP NAS in Dubai", "QNAP cloud storage in Dubai").
export const rangeData: FamilyGroupsData = {
  tag: "QNAP product range",
  heading: "QNAP NAS and Cloud Storage\n Supplied in Dubai",
  highlightLast: 3,
  subhead:
    "Two ways to keep your data safe and reachable: on-premises NAS in your office or data room, and QNAP cloud storage for offsite copies and remote access.",
  navLabel: "QNAP product range",
  mediaClass: "aspect-[702/249]",
  data: [
    {
      id: "qnap-nas",
      image: `${IMG}/qnap-network-attached-storage.webp`,
      alt: "QNAP 2-bay and 4-bay network attached storage units",
      title: "QNAP Network Attached Storage",
      lead: "Central file storage for your team, with RAID, snapshots and user permissions. Sized from small office to data centre.",
      categories: [
        { title: "Small office and creators", text: "Desktop 2 to 4-bay units for shared files and backup." },
        { title: "Business storage", text: "Tower and rackmount NAS on QTS or QuTS hero, with 2.5GbE and 10GbE options." },
        { title: "Enterprise storage", text: "All-flash, dual-controller and scale-out systems for heavy workloads." },
        { title: "Expansion units", text: "Add capacity to an existing NAS without migrating data." },
      ],
      link: { text: "See how we plan and deploy NAS storage solutions in Dubai", href: "/nas-storage" },
    },
    {
      id: "qnap-cloud",
      image: `${IMG}/qnap-cloud-storage.webp`,
      alt: "QNAP cloud storage with remote access to NAS data",
      title: "QNAP Cloud Storage",
      lead: "Offsite copies and secure remote access, managed alongside your on-premises NAS.",
      categories: [
        { title: "myQNAPcloud Storage", text: "QNAP-hosted cloud for immutable NAS backups." },
        { title: "Hybrid Backup Sync", text: "Back up NAS data to cloud, remote sites or another NAS." },
        { title: "QuTScloud", text: "QNAP's NAS operating system as a virtual appliance in public or private cloud." },
        { title: "Remote access", text: "Reach files securely from the office, home or on the road." },
      ],
      link: { text: "Prefer it fully managed? See Backup as a Service", href: "/backup-as-a-service" },
    },
  ],
};

export const servicesData: ServiceStepsData = {
  tag: "QNAP services",
  heading: "QNAP Supply, Setup and Support.\n One Accountable Team.",
  highlightLast: 3,
  subhead: "Buy the hardware alone, or let GS IT design, install and maintain your QNAP storage as part of your wider IT.",
  image: `${IMG}/qnap-nas-business-storage.webp`,
  alt: "QNAP TVS-h674T 6-bay NAS for business storage",
  steps: [
    // Handoff note: confirm GS IT supplies drives with QNAP units, or drop "and compatible drives"
    { title: "Supply", text: "Genuine QNAP NAS, expansion units and compatible drives, delivered in the UAE." },
    { title: "Sizing and design", text: "Capacity, RAID level and growth planned around your data, users and backup window." },
    { title: "Installation and setup", text: "Rack or desk mounting, network, user permissions and Active Directory integration." },
    {
      title: "Backup and recovery",
      text: "Snapshots, Hybrid Backup Sync and offsite or cloud copies, tested before handover as part of your disaster recovery plan.",
      links: [{ text: "disaster recovery plan", href: "/disaster-recovery-solutions" }],
    },
    { title: "Migration", text: "Data moved from your old NAS or file server with permissions kept in place." },
    {
      title: "AMC and support",
      text: "Health monitoring, firmware updates and fault response under an IT AMC with GS IT.",
      links: [{ text: "IT AMC with GS IT", href: "/it-amc-dubai" }],
    },
  ],
};

export const featuresData: ChecklistData = {
  tag: "QNAP NAS features",
  heading: "What a QNAP NAS\n Does for Your Business",
  highlightLast: 4,
  subhead: "The features that matter most to the businesses we set QNAP up for in Dubai.",
  items: [
    { strong: "Snapshots.", text: "Roll back a folder or whole volume to a point before the mistake or attack." },
    { strong: "ZFS data integrity.", text: "QuTS hero checks and repairs data silently in the background." },
    { strong: "SSD caching.", text: "Speeds up busy shares and databases without an all-flash budget." },
    { strong: "Virtual machines and containers.", text: "Run light workloads on the NAS itself." },
    { strong: "Directory integration.", text: "Users sign in with existing Active Directory or LDAP accounts." },
    { strong: "Secure remote access.", text: "Staff reach files from anywhere through myQNAPcloud." },
  ],
};

export const whyGsitData: WhyDataType = {
  tag: "Why GS IT",
  heading: "Storage Is One Layer.\n We Run Every Layer.",
  highlightLast: 4,
  subhead:
    "Your NAS depends on the network, backup and security around it. GS IT covers all of it, so one partner answers for the result.",
  data: [
    { value: `${portfolioData.years}+ years`, title: "Delivering IT for UAE businesses" },
    { value: `${portfolioFormatted.clients}+`, title: "Clients served across the UAE" },
    { value: `${portfolioData.employees}+`, title: "In-house specialists" },
    { value: "98%", title: "Client retention" },
    { value: `${portfolioData.google_score}/5`, title: "Google rating" },
    { value: "10 minutes", title: "Remote critical response for AMC clients" },
  ],
};

export const faqHeaderData = {
  tag: "FAQ",
  heading: "QNAP NAS in Dubai:\n Your Questions Answered",
  highlightLast: 3,
  faqData: [
    {
      question: "Is GS IT a QNAP partner in Dubai?",
      answer:
        "Yes. GS IT is a QNAP partner in Dubai, supplying QNAP NAS, expansion units and cloud storage to businesses across the UAE. We also design, install and support QNAP storage, so you can buy the hardware alone or have one team handle the full setup and ongoing maintenance.",
    },
    {
      question: "Which QNAP NAS is right for a small office?",
      answer:
        "For most small offices, a desktop 2 to 4-bay QNAP NAS covers shared files and backup for a small team. The right model depends on how much data you hold, how many users connect at once and how fast you need it back after a failure. We size it with you before you buy.",
    },
    {
      question: "Should I choose QTS or QuTS hero?",
      answer:
        "QTS suits everyday file sharing and lighter hardware. QuTS hero uses the ZFS file system, which adds self-healing data integrity, inline deduplication and compression, and needs more memory. If your data is business critical or you store many similar files, QuTS hero is usually the better choice.",
    },
    {
      question: "Can a QNAP NAS back up to the cloud?",
      answer:
        "Yes. Hybrid Backup Sync, included with QNAP NAS, backs up data to myQNAPcloud Storage, other public clouds, a remote NAS or a server. myQNAPcloud Storage supports immutable backups, so copies cannot be changed or deleted by ransomware during the retention period. We set this up and test a restore before handover.",
    },
    {
      question: "Can you move our data from an old NAS or file server?",
      answer:
        "Yes. We plan the migration around your working hours, copy data with folder permissions in place, and check that users can reach their files before the old system is retired. Most migrations run in the background, so your team keeps working while the data moves.",
    },
    {
      question: "Do you offer maintenance for QNAP storage?",
      answer:
        "Yes. Under a GS IT AMC we monitor NAS and drive health, apply firmware and app updates, check backup jobs and respond to faults. AMC clients get a 10-minute remote critical response. QNAP hardware also carries the manufacturer's warranty for its standard period.",
    },
  ],
};

// CTA banner, same layout as the Logitech meeting room devices page (BarcoCta, copy on the right)
export const ctaData: CtaDataType = {
  tag: "Get started",
  heading: "Plan Your QNAP Storage\n With a Specialist",
  highlightLast: 3,
  image: `${IMG}/qnap-storage-consultation-banner.webp`,
  steps: [
    "Tell us how much data you hold and how many users need it.",
    "Tell us how fast you need it back after a failure.",
    "We recommend the QNAP model and backup setup to match.",
  ],
  button: { text: "Get a QNAP quote", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: CONTACT_URL },
  secondaryButton: { text: `Call ${contactData.phone}`, icon: "", bgButton: "bg-white", dark: false, href: contactData.phoneHref },
};
