// Content from the Acronis pages rework handoff (9 Dec 2026): acronis-partner-dubai.html

import { portfolioData } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { ProblemsDataType } from "@/app/components/common/Sections/ProblemSolution";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { CtaBandData } from "@/app/components/common/Sections/CtaBand";
import type { TechMediumTableData } from "@/app/components/common/TableComparison/CompareTable";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import {
  ACRONIS_IMG,
  acronisBadge,
  acronisCrumbs,
  acronisEnq,
  acronisEnquiry,
  acronisPoints,
  mobileBanner,
  outlineButton,
  primaryButton,
} from "@/app/components/common/acronics/shared";

const BANNER = `${ACRONIS_IMG}/acronis-partner-dubai-banner.webp`;

export const seo = {
  title: "Acronis Partner in Dubai | Authorized Acronis Reseller | GS IT",
  description:
    "Get Acronis data protection and cybersecurity solutions from trusted partner in Dubai. Ensure security, accessibility, and recovery of data. Contact GS IT now!",
  ogTitle: "Acronis Partner in Dubai",
  ogDescription:
    "Get Acronis cybersecurity solutions from GS IT to safeguard your business and gain unmatched protection against cyber threats.",
  image: BANNER,
};

export const bannerData: FeatureItem = {
  crumbs: acronisCrumbs(),
  badge: acronisBadge,
  tag: "Acronis Cyber Protect Cloud · Dubai, UAE",
  heading: "Recovery You Can Prove.\nAcronis Partner & MSP in Dubai",
  highlightLast: 6,
  description:
    "Most backups are only tested on the day something fails. We run Acronis Cyber Protect Cloud for you: every job checked, every failure fixed, recovery tested every quarter. Or license it direct and keep your team in the console.",
  backgroundImage: BANNER,
  mobbanner: mobileBanner(BANNER),
  buttons: [
    primaryButton("Get a managed backup proposal", acronisEnq.managed("Fully managed Acronis")),
    outlineButton("Request an Acronis licence quote", acronisEnq.licence("Acronis licensing / co-managed")),
  ],
  points: acronisPoints,
};

export const problemData: ProblemsDataType = {
  tag: "Why backup stacks fail",
  heading: "More Agents, \n More Ways In",
  highlightLast: 3,
  subhead:
    "Ransomware goes after your backups first. A stack of separate backup, antivirus and patch tools gives it more gaps to use, and gives your team more consoles to watch while it does.",
  problemLabel: "The problem",
  solutionLabel: "The single-agent fix",
  data: [
    {
      problem: { title: "Backups that fail quietly", text: "A job fails on Tuesday. Nobody notices until Friday, when someone needs a file restored. With three tools reporting to three consoles, failed jobs are easy to miss." },
      solution: { text: "One Acronis console shows backup status, threats and patch gaps for every machine. On the managed plan, our engineers review job results every working day and fix failures before they turn into missing data." },
    },
    {
      problem: { title: "Backups the attacker can reach", text: "If the backup repository sits behind the same admin credentials as everything else, an attacker encrypts or deletes it before asking for payment." },
      solution: { text: "Immutable storage keeps backup copies locked against change or deletion for a set retention period. A clean restore point survives the attack." },
    },
    {
      problem: { title: "Tools that never talk", text: "Antivirus flags an infection. Backup has no idea, and keeps copying infected files into your restore points." },
      solution: { text: "Because protection and backup share one agent, backups can be scanned for malware before recovery. You restore to a clean point instead of reinfecting the machine." },
    },
    {
      problem: { title: "Endpoint bloat", text: "Four agents on every laptop compete for memory, clash on updates and slow your team down. Each one is another licence and another renewal date." },
      solution: { text: "One lightweight agent covers backup, disaster recovery, endpoint security, data loss prevention and patching. One vendor, one console, one renewal." },
    },
  ],
};

export const capabilitiesData: ServicesDataType = {
  tag: "Capabilities & outcomes",
  heading: "Five Pillars. \nOne Acronis Platform",
  highlightLast: 3,
  subhead:
    "Managed Acronis Cyber Protect in Dubai, built on one platform for backup, recovery, security and management. Capabilities are licensed as packs, so we scope only what your environment needs.",
  data: [
    {
      icon: "MonitorCheck",
      title: "Single-agent protection",
      description: "Backup, disaster recovery, EDR and XDR, data loss prevention and patch management run from one agent and one console.",
      cost: { label: "", text: "Fewer tools to license, update and watch." },
      moreLinks: [
        { text: "Cyber Protect Cloud", href: "/acronis-cyber-protect-cloud" },
        { text: "Advanced DLP", href: "/acronis-dlp" },
      ],
    },
    {
      icon: "History",
      title: "Backup and rapid recovery",
      description:
        "Continuous data protection for critical files, immutable storage, and Instant Restore, which runs a failed server as a virtual machine straight from its backup.",
      cost: { label: "", text: "Critical systems come back while the full restore runs." },
      moreLinks: [
        { text: "Advanced Backup", href: "/acronis-advanced-backup" },
        { text: "Disaster Recovery", href: "/acronis-disaster-recovery" },
      ],
    },
    {
      icon: "Database",
      title: "Flexible storage",
      description: "Send backups to Acronis Cloud, a public cloud such as Azure or AWS, local NAS and SAN storage, or a combination of them.",
      cost: { label: "", text: "Storage follows your compliance rules, not the vendor's." },
      moreLinks: [{ text: "NAS solutions", href: "/nas-solutions" }],
    },
    {
      icon: "ShieldCheck",
      title: "AI-guided security",
      description:
        "Behavioural anti-ransomware, EDR and XDR with automated containment, vulnerability assessment, and optional managed detection and response (MDR).",
      cost: { label: "", text: "An infected laptop is isolated before it spreads." },
      moreLinks: [{ text: "Advanced Security + EDR", href: "/acronis-security-edr" }],
    },
    {
      icon: "Mail",
      title: "Microsoft 365 and Entra ID",
      description:
        "Cloud-to-cloud backup for Exchange Online, SharePoint, OneDrive and Teams, plus Entra ID users, groups and policies. Add Microsoft 365 security posture management to catch risky settings.",
      cost: { label: "", text: "A deleted mailbox or broken sign-in policy is a restore, not a rebuild." },
      moreLinks: [{ text: "Advanced Email Security", href: "/acronis-advanced-email-security" }],
    },
  ],
  platforms: { strong: "Protects the workloads you already run", text: "", chips: [
    "Windows and macOS endpoints",
    "Windows and Linux servers",
    "VMware, Hyper-V and Nutanix",
    "Microsoft 365",
    "Azure and AWS workloads",
  ] },
};
// Under the capability cards
export const capabilitiesCta: CtaBandData = {
  title: "Not sure which packs you need?",
  text: "Tell us what you run today. We map it to the right Acronis packs and show you where your current backups leave gaps.",
  button: { text: "Book a backup review", href: acronisEnq.review("Backup health review") },
};


export const modelsData: TechMediumTableData = {
  tag: "Engagement models",
  heading: "Licence It, \nor Have Us Run It",
  highlightLast: 5,
  subhead:
    "Both models run on the same Acronis platform. The difference is who checks the backups each morning, who answers the alert at 2am, and who proves recovery works.",
  columns: [
    { key: "feature", label: "What's included" },
    { key: "co", label: "Licensing & co-managed (for in-house IT teams)" },
    { key: "managed", label: "GS IT fully managed (Acronis MSP model)" },
  ],
  rows: [
    { feature: "Acronis Cyber Protect Cloud licensing", co: "Included", managed: "Included" },
    { feature: "Architecture design and initial deployment", co: "Included", managed: "Included" },
    { feature: "Day-to-day console management", co: "Your IT team", managed: "GS IT engineers" },
    { feature: "Backup job review", co: "Your IT team", managed: "Every working day" },
    { feature: "Failed-job remediation", co: "Your IT team, with escalation to GS IT", managed: "GS IT, within SLA" },
    { feature: "Threat monitoring and response", co: "Your IT team", managed: "24/7 monitoring available as an option" },
    { feature: "Patch management", co: "Your IT team sets and runs policies", managed: "GS IT schedules, applies and reports" },
    { feature: "Disaster recovery testing", co: "On request", managed: "Quarterly, documented" },
    { feature: "Reporting", co: "Console access", managed: "Monthly plain-language report" },
    { feature: "Escalation to a GS IT engineer", co: "Available", managed: "Included, 10-minute critical response" },
    { feature: "Billing", co: "Licence subscription", managed: "One predictable monthly fee" },
    { feature: "Best for", co: "Teams with in-house capacity who want official licensing and a clean setup", managed: "Businesses that want backup and security off their plate" },
  ],
  cta: {
    title: "Renewing an Acronis licence?",
    description: "Ask us to price both columns. Many teams find the managed plan replaces hours of weekly console work.",
    button: "Compare both options for my setup",
    href: acronisEnq.managed("Compare both models"),
    background: "bg-[#F5F9FC]",
  },
};

export const dataResidencyData: ServicesDataType = {
  tag: "Storage & data residency",
  heading: "Your Data Lives\nWhere Your Rules Say",
  highlightLast: 4,
  subhead:
    "Data residency rules differ by sector and by contract. We choose the storage destination with you during discovery, then document it so auditors can see where every backup sits.",
  data: [
    {
      icon: "Cloud",
      title: "Cloud",
      description: "Acronis Cloud, or a public cloud such as Microsoft Azure or AWS. Offsite by default, with no hardware for you to maintain.",
      cost: { label: "Fits:", text: "distributed teams, offices without a server room" },
    },
    {
      icon: "Network",
      title: "Hybrid: local NAS plus cloud",
      description:
        "A local copy on your NAS for fast everyday restores, plus a cloud copy for disaster recovery. The 3-2-1 pattern: three copies, two media, one offsite.",
      cost: { label: "Fits:", text: "most SMEs and multi-site businesses" },
    },
    {
      icon: "Server",
      title: "On-premises",
      description: "Backups stay on your own NAS or SAN, inside your network, for regulated data that must not leave the building.",
      cost: { label: "Fits:", text: "regulated sectors, strict client contracts" },
    },
  ],
  note: {
    label: "Need in-country cloud storage?",
    text: "Acronis runs a Cyber Cloud data centre in Dubai, opened in 2024, and public cloud regions in the UAE are another option. We confirm which destination meets your requirements before anything is deployed.",
  },
  related: {
    text: "Related: NAS & server storage · Cyber security solutions",
    links: [
      { text: "NAS & server storage", href: "/nas-solutions" },
      { text: "Cyber security solutions", href: "/cyber-security-solutions-dubai" },
    ],
  },
};


export const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "One Partner.\nEvery Layer of Your IT",
  highlightLast: 5,
  subhead:
    "Backup is one layer. Your firewall, network, servers and Microsoft 365 tenant are others. We manage all of them, so the team restoring your data already knows how your environment is built.",
  columns: 4,
  data: [
    {
      value: `${portfolioData.years}+ years`,
      title: "In UAE IT",
      text: "Over a decade supporting businesses across the UAE, from single offices to multi-site groups.",
    },
    {
      value: `${portfolioData.employees}+`,
      title: "Specialists",
      text: "Engineers across backup, security, networking and cloud, including 20+ Acronis-certified engineers.",
    },
    { value: "10 min", title: "Critical response", text: "A contractual response target for critical incidents, written into your SLA." },
    { value: "98%", title: "Client retention", text: "Clients stay because the service holds up when it is tested." },
  ],
  related: {
    text: "Related: Managed IT services (IT AMC) · Cyber security solutions · NAS & server storage",
    links: [
      { text: "Managed IT services (IT AMC)", href: "/it-amc-dubai" },
      { text: "Cyber security solutions", href: "/cyber-security-solutions-dubai" },
      { text: "NAS & server storage", href: "/nas-solutions" },
    ],
  },
};


export const faqHeaderData = {
  tag: "FAQs",
  heading: "Acronis MSP UAE: Common Questions",
  highlightLast: 5,
  subhead: "",
  faqData: [
    {
      question: "Is GS IT an authorised Acronis partner in Dubai?",
      answer:
        "Yes. GS IT is an Acronis Gold Service Provider. We supply Acronis Cyber Protect Cloud licences, design and deploy the setup, and manage it for businesses across the UAE.",
    },
    {
      question: "What is the difference between an Acronis licence and managed Acronis?",
      answer:
        "The software is the same. With a licence, your IT team runs the console, checks jobs and handles failures, with GS IT available for escalation. With managed Acronis, our engineers do that work under an SLA, including patching, threat response and quarterly recovery tests, for one monthly fee.",
    },
    {
      question: "Can my Acronis backups stay in the UAE?",
      answer:
        "Yes, there are several ways. Backups can stay on NAS or SAN storage in your own office, run as a hybrid of local and cloud copies, or go to cloud storage. Acronis runs a data centre in Dubai, opened in 2024. We confirm the right destination for your compliance needs during discovery, before deployment.",
    },
    {
      question: "Does Acronis back up Microsoft 365 and Entra ID?",
      answer:
        "Yes. Acronis backs up Exchange Online, SharePoint, OneDrive and Teams cloud-to-cloud, with no agent to install. Microsoft Entra ID backup was added in 2026, covering users, groups and directory configuration such as conditional access policies.",
    },
    // The handoff still marks the migration offer "[confirm migration offer]"; kept out of the visible answer until confirmed.
    {
      question: "Can you take over our existing Acronis setup or another backup tool?",
      answer:
        "Yes. We start by reviewing your current jobs, retention and restore points, then close the gaps. If you are moving from another backup product, we plan the switch so you are never without a valid restore point.",
    },
  ],
};

export const enquiryData = acronisEnquiry({
  page: "acronis-partner-dubai",
  heading: "Would Your Backups \nSurvive Ransomware?",
  highlightLast: 2,
  intro: "Find out before you need to. Three steps, and you leave with a clear answer whichever model you choose.",
  steps: [
    { title: "Discovery call", text: "Tell us what you run, how much downtime you can absorb, and where your data must live." },
    { title: "Backup health review", text: "We check your current jobs, retention and restore points, and show you the gaps." },
    { title: "Your proposal", text: "Managed or licence-only, scoped to your environment, with the SLA in writing." },
  ],
});
