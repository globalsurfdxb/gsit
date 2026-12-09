// Content from the Acronis pages rework handoff (9 Dec 2026): acronis-advanced-backup.html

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

const BANNER = `${ACRONIS_IMG}/acronis-advanced-backup-banner.webp`;
export const PRODUCT = "Advanced Backup";

export const bannerData: FeatureItem = {
  crumbs: acronisCrumbs("Advanced Backup"),
  badge: acronisBadge,
  tag: "Acronis Advanced Backup · Dubai, UAE",
  heading: "Lose Minutes, Not a Day.\nAcronis Advanced Backup in Dubai",
  highlightLast: 5,
  description:
    "A nightly backup protects yesterday, so a 4pm server failure loses the whole day's work. Acronis Advanced Backup adds continuous protection, database backup and compliance reporting to Cyber Protect Cloud. GS IT sets it up and checks every job.",
  backgroundImage: BANNER,
  mobbanner: mobileBanner(BANNER),
  buttons: [
    primaryButton("Get an Advanced Backup proposal", acronisEnq.managed("Acronis Advanced Backup", PRODUCT)),
    outlineButton("Request an Acronis licence quote", acronisEnq.licence("Acronis licensing / co-managed")),
  ],
  points: acronisPoints,
};

export const problemData: ProblemsDataType = {
  tag: "Where backups fall short",
  heading: "The Backup Ran. \nThe Restore Didn't.",
  highlightLast: 3,
  subhead:
    "Most backup failures are found during a restore, when it is too late to fix them. These are the gaps we see most often.",
  problemLabel: "The problem",
  solutionLabel: "How Advanced Backup fixes it",
  data: [
    {
      problem: { title: "A day of work between backups", text: "Scheduled backups leave hours of changes unprotected. A failure late in the day takes all of it." },
      solution: { text: "Continuous data protection captures changes to the files and folders you choose as they happen, between scheduled backups." },
    },
    {
      problem: { title: "Databases backed up as plain files", text: "A file-level copy of a running database often will not restore cleanly." },
      solution: { text: "Application-aware backup covers Microsoft SQL and Exchange clusters, Oracle, MariaDB, MySQL and SAP HANA, so databases restore in a consistent state." },
    },
    {
      problem: { title: "No proof anything is protected", text: "New machines and users get added. Nobody checks whether they are in the backup plan." },
      solution: { text: "The data protection map scans your environment and shows which workloads, files and users are not protected yet." },
    },
  ],
};

export const capabilitiesData: ServicesDataType = {
  tag: "Capabilities & outcomes",
  heading: "Backup Built for \nReal Recovery",
  highlightLast: 2,
  subhead:
    "Advanced Backup is an add-on pack for Acronis Cyber Protect Cloud. It extends the standard backup with the features critical systems need.",
  data: [
    { icon: "Clock", title: "Continuous data protection", description: "Changes to selected files and applications are backed up in near real time.", cost: { label: "", text: "A failure costs minutes of work, not a day." } },
    { icon: "Database", title: "Database and cluster backup", description: "Application-aware backup for SQL Server and Exchange clusters, Oracle, MariaDB, MySQL and SAP HANA.", cost: { label: "", text: "Business systems come back consistent and usable." } },
    { icon: "Map", title: "Data protection map", description: "Scans your environment to find unprotected workloads and files, with compliance reports.", cost: { label: "", text: "Gaps are found by a report, not by a failed restore." } },
    { icon: "Mail", title: "Microsoft 365 and Google Workspace", description: "Back up seats up to six times a day, with groups that add new users automatically.", cost: { label: "", text: "A new joiner is protected from their first day." } },
    { icon: "History", title: "Flexible recovery", description: "Restore a single file, an application or a full system, including to different hardware or a virtual machine.", cost: { label: "", text: "You restore what broke, not everything." } },
  ],
  platforms: { strong: "Works with", text: "", chips: [
    "Windows, macOS and Linux",
    "VMware, Hyper-V and KVM",
    "SQL Server, Exchange, Oracle, SAP HANA",
    "Microsoft 365",
    "Google Workspace",
  ] },
};
// Under the capability cards
export const capabilitiesCta: CtaBandData = {
  title: "Not sure you need Advanced Backup?",
  text: "Tell us what you run today. We check whether this pack fits, or whether another Acronis pack covers the gap better.",
  button: { text: "Book a backup review", href: acronisEnq.review("Backup health review") },
};


export const modelsData: TechMediumTableData = {
  tag: "Engagement models",
  heading: "Licence It, \nor Have Us Run It",
  highlightLast: 5,
  subhead:
    "Same Acronis Advanced Backup either way. The difference is who watches it every day and who acts when something goes wrong.",
  columns: [
    { key: "feature", label: "What's included" },
    { key: "co", label: "Licensing & co-managed (for in-house IT teams)" },
    { key: "managed", label: "GS IT fully managed (Acronis MSP model)" },
  ],
  rows: [
    { feature: "Backup plan design and retention policy", co: "GS IT", managed: "GS IT" },
    { feature: "Daily job review", co: "Your IT team", managed: "GS IT, every working day" },
    { feature: "Failed-job remediation", co: "Your IT team, with escalation", managed: "GS IT, within SLA" },
    { feature: "Restore testing", co: "On request", managed: "Quarterly, documented" },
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
    "Advanced Backup runs on the same agent and console as the rest of Acronis Cyber Protect Cloud. Add packs as your needs grow.",
  linkLabel: "Learn more",
  items: [
    { title: "Acronis partner hub", text: "Managed or licence-only Acronis from GS IT", href: "/acronis-partner-dubai" },
    { title: "Cyber Protect Cloud", text: "The base platform: backup and security in one agent", href: "/acronis-cyber-protect-cloud" },
    { title: "Disaster Recovery", text: "Fail over to the cloud and keep working", href: "/acronis-disaster-recovery" },
    { title: "Advanced Security + EDR", text: "Detect, investigate and roll back attacks", href: "/acronis-security-edr" },
    { title: "Advanced Email Security", text: "Phishing, impersonation and zero-day protection", href: "/acronis-advanced-email-security" },
    { title: "Advanced DLP", text: "Control how sensitive data leaves the business", href: "/acronis-dlp" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Acronis Advanced Backup: Common Questions",
  highlightLast: 5,
  subhead: "",
  faqData: [
    { question: "What does Advanced Backup add to standard Acronis backup?", answer: "Continuous data protection, application-aware backup for database and mail clusters, the data protection map with compliance reporting, and more frequent Microsoft 365 and Google Workspace backups." },
    { question: "Where are the backups stored?", answer: "On your own NAS or SAN, in the cloud, or both. Cloud options include Acronis-hosted storage, including the Acronis data centre in Dubai, and public clouds such as Microsoft Azure. We agree the destination with you during discovery." },
    { question: "How often are backups checked?", answer: "On the fully managed plan, our engineers review backup jobs every working day and fix failures within the SLA. Restores are tested every quarter and documented." },
    { question: "Can you take over our existing Acronis backups?", answer: "Yes. We review your current plans, retention and restore points, then close the gaps before changing anything." },
  ],
};

export const enquiryData = acronisEnquiry({
  page: "acronis-advanced-backup",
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
