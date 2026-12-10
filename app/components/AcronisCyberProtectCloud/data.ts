// Content from the Acronis pages rework handoff (9 Dec 2026): acronis-cyber-protect-cloud.html

import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { ProblemsDataType } from "@/app/components/common/Sections/ProblemSolution";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { CtaBandData } from "@/app/components/common/Sections/CtaBand";
import type { TechMediumTableData } from "@/app/components/common/TableComparison/CompareTable";
import type { RelatedCardsData } from "@/app/components/common/Sections/RelatedCards";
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

const BANNER = `${ACRONIS_IMG}/acronis-cyber-protect-cloud-banner.webp`;
export const PRODUCT = "Acronis Cyber Protect Cloud";

export const bannerData: FeatureItem = {
  crumbs: acronisCrumbs("Cyber Protect Cloud"),
  badge: acronisBadge,
  tag: "Acronis Cyber Protect Cloud · Dubai, UAE",
  heading: "Backup and Security, One Agent.\nAcronis Cyber Protect Cloud in Dubai",
  highlightLast: 6,
  description:
    "Most businesses protect their data with three or four tools that never talk to each other. Acronis Cyber Protect Cloud puts backup, anti-ransomware and recovery into one agent and one console. GS IT deploys it, runs it for you, or licenses it to your team.",
  backgroundImage: BANNER,
  mobbanner: mobileBanner(BANNER),
  buttons: [
    primaryButton("Get a Cyber Protect Cloud proposal", acronisEnq.managed("Acronis Cyber Protect Cloud", PRODUCT)),
    outlineButton("Request an Acronis licence quote", acronisEnq.licence("Acronis licensing / co-managed")),
  ],
  points: acronisPoints,
};

export const problemData: ProblemsDataType = {
  tag: "Why tool stacks fail",
  heading: "Four Tools, \nFour Blind Spots",
  highlightLast: 3,
  subhead:
    "Every separate backup, antivirus and patch tool is another console to check and another gap an attacker can use. The cost shows up on the day you need a clean restore.",
  problemLabel: "The problem",
  solutionLabel: "How Cyber Protect Cloud fixes it",
  data: [
    {
      problem: { title: "Nobody sees the whole picture", text: "Backup status lives in one console, threats in another, missing patches in a third. Problems sit unnoticed in the gaps between them." },
      solution: { text: "One console shows backup health, threats and patch status for every machine, so one person can see what needs attention each morning." },
    },
    {
      problem: { title: "Recovery that brings the malware back", text: "Restoring an infected backup puts the problem straight back on the machine." },
      solution: { text: "Because security and backup share one agent, backups can be scanned for malware before recovery, so you restore to a clean point." },
    },
    {
      problem: { title: "Unpatched software stays open", text: "Vulnerabilities are found by one tool and patched by another, if anyone remembers to act on the report." },
      solution: { text: "Vulnerability assessment runs on the same agent, and with the Advanced Management pack the gap it finds is patched from the same console." },
    },
  ],
};

export const capabilitiesData: ServicesDataType = {
  tag: "Capabilities & outcomes",
  heading: "Everything in \nOne Agent",
  highlightLast: 2,
  subhead:
    "Cyber Protect Cloud is the base platform. Advanced packs add depth where you need it, so we scope only what your environment requires.",
  data: [
    { icon: "ShieldCheck", title: "AI-based anti-ransomware", description: "Behavioural detection stops known and zero-day ransomware, and rolls back files it encrypted.", cost: { label: "", text: "An attack is stopped before it reaches your file shares." } },
    { icon: "History", title: "Fast, flexible recovery", description: "File and folder, full system, bare-metal and Instant Restore, which boots a server as a virtual machine straight from its backup.", cost: { label: "", text: "The right restore for the problem, not a full rebuild every time." } },
    { icon: "Wrench", title: "Vulnerability assessment", description: "Find missing updates across Windows and third-party apps. Scheduled patch deployment comes with the Advanced Management pack.", cost: { label: "", text: "Known holes are found before they are exploited." } },
    { icon: "Database", title: "Your choice of storage", description: "Acronis-hosted cloud, public cloud such as Azure or Google Cloud, private cloud, or local network storage.", cost: { label: "", text: "Backups sit where your compliance rules say." } },
    { icon: "Lock", title: "Encryption and reporting", description: "AES-256 encryption for backups at rest and in transit, plus scheduled reports for audits.", cost: { label: "", text: "Auditors get evidence, not assurances." } },
  ],
  platforms: { strong: "Works with", text: "", chips: [
    "Windows, macOS and Linux",
    "VMware vSphere and Hyper-V",
    "Microsoft 365",
    "Google Workspace",
    "Cloud workloads",
  ] },
};
// Under the capability cards
export const capabilitiesCta: CtaBandData = {
  title: "Not sure you need Cyber Protect Cloud?",
  text: "Tell us what you run today. We check whether this pack fits, or whether another Acronis pack covers the gap better.",
  button: { text: "Book a backup review", href: acronisEnq.review("Backup health review") },
};


export const modelsData: TechMediumTableData = {
  tag: "Engagement models",
  heading: "Licence It, \nor Have Us Run It",
  highlightLast: 5,
  subhead:
    "Same Acronis Cyber Protect Cloud either way. The difference is who watches it every day and who acts when something goes wrong.",
  columns: [
    { key: "feature", label: "What's included" },
    { key: "co", label: "Licensing & co-managed (for in-house IT teams)" },
    { key: "managed", label: "GS IT fully managed (Acronis MSP model)" },
  ],
  rows: [
    { feature: "Deployment and agent rollout", co: "GS IT", managed: "GS IT" },
    { feature: "Daily backup and threat review", co: "Your IT team", managed: "GS IT, every working day" },
    { feature: "Vulnerability review and patching", co: "Your IT team", managed: "GS IT" },
    { feature: "Recovery testing", co: "On request", managed: "Quarterly, documented" },
    { feature: "Monthly plain-language report", co: "Console access", managed: "Included" },
    { feature: "Escalation to a GS IT engineer", co: "Available", managed: "Included, 10-minute critical response" },
    { feature: "Billing", co: "Licence subscription", managed: "One predictable monthly fee" },
  ],
  cta: { button: "Compare both options for my setup", href: acronisEnq.managed("Fully managed Acronis"), background: "!p-0" },
};

export const relatedData: RelatedCardsData = {
  tag: "Acronis Cyber Protect Cloud",
  heading: "One Platform. \nEvery Acronis Pack",
  highlightLast: 3,
  subhead:
    "Cyber Protect Cloud runs on the same agent and console as the rest of Acronis Cyber Protect Cloud. Add packs as your needs grow.",
  linkLabel: "Learn more",
  items: [
    { title: "Acronis partner hub", text: "Managed or licence-only Acronis from GS IT", href: "/acronis-partner-dubai" },
    { title: "Advanced Backup", text: "Continuous protection and database backup", href: "/acronis-advanced-backup" },
    { title: "Disaster Recovery", text: "Fail over to the cloud and keep working", href: "/acronis-disaster-recovery" },
    { title: "Advanced Security + EDR", text: "Detect, investigate and roll back attacks", href: "/acronis-security-edr" },
    { title: "Advanced Email Security", text: "Phishing, impersonation and zero-day protection", href: "/acronis-advanced-email-security" },
    { title: "Advanced DLP", text: "Control how sensitive data leaves the business", href: "/acronis-dlp" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Acronis Cyber Protect Cloud: Common Questions",
  highlightLast: 6,
  subhead: "",
  faqData: [
    { question: "What is Acronis Cyber Protect Cloud?", answer: "It is a single platform that combines backup, recovery, anti-malware and vulnerability assessment in one agent and one management console. Advanced packs add capabilities such as EDR, disaster recovery, patch management, email security and data loss prevention." },
    { question: "Do I need the Advanced packs?", answer: "Not always. The base platform covers backup and core protection. We recommend packs only where your environment needs them, for example Advanced Disaster Recovery if a server outage would stop your business." },
    { question: "Which systems does it protect?", answer: "Windows, macOS and Linux machines, VMware and Hyper-V virtual machines, Microsoft 365, Google Workspace and cloud workloads." },
    { question: "Can GS IT manage it for us?", answer: "Yes. On the fully managed plan our engineers review backups and threats every working day, manage patching, test recovery every quarter and send a monthly report. If you prefer, we license it to your IT team and stay available for escalation." },
  ],
};

export const enquiryData = acronisEnquiry({
  page: "acronis-cyber-protect-cloud",
  product: PRODUCT,
  heading: "Find the Gaps \nBefore an Attacker Does",
  highlightLast: 4,
  intro: "Three steps, and you leave with a clear answer whichever model you choose.",
  steps: [
    { title: "Discovery call", text: "Tell us what you run, what you need to protect, and where your data must live." },
    { title: "Health review", text: "We check your current backup and security setup and show you the gaps." },
    { title: "Your proposal", text: "Managed or licence-only, scoped to your environment, with the SLA in writing." },
  ],
});
