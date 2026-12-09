// Content from the Acronis pages rework handoff (9 Dec 2026): acronis-advanced-email-security.html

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

const BANNER = `${ACRONIS_IMG}/acronis-advanced-email-security-banner.webp`;
export const PRODUCT = "Advanced Email Security";

export const bannerData: FeatureItem = {
  crumbs: acronisCrumbs("Advanced Email Security"),
  badge: acronisBadge,
  tag: "Acronis Advanced Email Security · Dubai, UAE",
  heading: "Stop It Before the Inbox.\nAcronis Email Security in Dubai",
  highlightLast: 5,
  description:
    "Most attacks still start with an email: a fake invoice, a lookalike domain, a link that looks safe. Acronis Advanced Email Security checks every message, link and attachment before it reaches your team. GS IT sets it up and handles what it catches.",
  backgroundImage: BANNER,
  mobbanner: mobileBanner(BANNER),
  buttons: [
    primaryButton("Get an email security proposal", acronisEnq.managed("Acronis Advanced Email Security", PRODUCT)),
    outlineButton("Request an Acronis licence quote", acronisEnq.licence("Acronis licensing / co-managed")),
  ],
  points: acronisPoints,
};

export const problemData: ProblemsDataType = {
  tag: "How email attacks get through",
  heading: "One Click. \nOne Wire Transfer.",
  highlightLast: 3,
  subhead:
    "Built-in mail filtering catches bulk spam well. Targeted attacks are built to get past it, and finance teams are the usual target.",
  problemLabel: "The problem",
  solutionLabel: "How Advanced Email Security fixes it",
  data: [
    {
      problem: { title: "Fake invoices and CEO requests", text: "Business email compromise uses no attachment and no link, just a convincing request from a lookalike domain." },
      solution: { text: "Anti-spoofing checks SPF, DKIM and DMARC records, IP reputation and display-name tricks to flag payload-less impersonation." },
    },
    {
      problem: { title: "Links that turn malicious later", text: "A link is clean when it arrives and points somewhere dangerous an hour later." },
      solution: { text: "Multiple URL reputation engines and image recognition check links, and dynamic scanning inspects the content behind them." },
    },
    {
      problem: { title: "Attachments that hide their payload", text: "Malware is nested inside archives, documents and embedded links to slip past scanners." },
      solution: { text: "Anti-evasion unpacks every file and URL into smaller parts and checks each one, with CPU-level analysis for zero-day exploits." },
    },
  ],
};

export const capabilitiesData: ServicesDataType = {
  tag: "Capabilities & outcomes",
  heading: "Layered Checks. \nEvery Message.",
  highlightLast: 2,
  subhead:
    "Advanced Email Security is an add-on pack for Acronis Cyber Protect Cloud. It protects cloud and on-premises mailboxes without changing how your team uses email.",
  data: [
    { icon: "Mail", title: "Anti-phishing", description: "URL reputation engines combined with image recognition to spot fake login pages.", cost: { label: "", text: "Staff never land on the fake Microsoft sign-in." } },
    { icon: "ShieldCheck", title: "Anti-spoofing", description: "SPF, DKIM and DMARC checks, IP reputation and lookalike-domain detection.", cost: { label: "", text: "Impersonation emails get flagged, not paid." } },
    { icon: "Layers", title: "Anti-evasion", description: "Recursively unpacks files and links into smaller parts and scans each one.", cost: { label: "", text: "Hidden payloads are found, not delivered." } },
    { icon: "Cpu", title: "Zero-day detection", description: "CPU-level dynamic analysis stops advanced threats at the exploit stage.", cost: { label: "", text: "New attacks are caught without a signature." } },
    { icon: "UserRound", title: "Incident response analysts", description: "Perception Point analysts review suspicious mail, handle false positives and release messages when needed.", cost: { label: "", text: "Your team is not stuck triaging quarantine." } },
  ],
  platforms: { strong: "Works with", text: "", chips: ["Microsoft 365", "Google Workspace", "On-premises mail servers", "Acronis Cyber Protect Cloud"] },
};
// Under the capability cards
export const capabilitiesCta: CtaBandData = {
  title: "Not sure you need Advanced Email Security?",
  text: "Tell us what you run today. We check whether this pack fits, or whether another Acronis pack covers the gap better.",
  button: { text: "Book a backup review", href: acronisEnq.review("Backup health review") },
};


export const modelsData: TechMediumTableData = {
  tag: "Engagement models",
  heading: "Licence It, \nor Have Us Run It",
  highlightLast: 5,
  subhead:
    "Same Acronis Advanced Email Security either way. The difference is who watches it every day and who acts when something goes wrong.",
  columns: [
    { key: "feature", label: "What's included" },
    { key: "co", label: "Licensing & co-managed (for in-house IT teams)" },
    { key: "managed", label: "GS IT fully managed (Acronis MSP model)" },
  ],
  rows: [
    { feature: "Mail flow setup and policy tuning", co: "GS IT", managed: "GS IT" },
    { feature: "Quarantine and false-positive handling", co: "Your IT team", managed: "GS IT, every working day" },
    { feature: "24/7 monitoring", co: "Not included", managed: "Available as an option" },
    { feature: "Incident response on reported mail", co: "Your IT team, with escalation", managed: "GS IT, within SLA" },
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
    "Advanced Email Security runs on the same agent and console as the rest of Acronis Cyber Protect Cloud. Add packs as your needs grow.",
  linkLabel: "Learn more",
  items: [
    { title: "Acronis partner hub", text: "Managed or licence-only Acronis from GS IT", href: "/acronis-partner-dubai" },
    { title: "Cyber Protect Cloud", text: "The base platform: backup and security in one agent", href: "/acronis-cyber-protect-cloud" },
    { title: "Advanced Backup", text: "Continuous protection and database backup", href: "/acronis-advanced-backup" },
    { title: "Disaster Recovery", text: "Fail over to the cloud and keep working", href: "/acronis-disaster-recovery" },
    { title: "Advanced Security + EDR", text: "Detect, investigate and roll back attacks", href: "/acronis-security-edr" },
    { title: "Advanced DLP", text: "Control how sensitive data leaves the business", href: "/acronis-dlp" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Acronis Advanced Email Security: Common Questions",
  highlightLast: 6,
  subhead: "",
  faqData: [
    { question: "Doesn't Microsoft 365 already filter email?", answer: "It filters spam and known malware well. Advanced Email Security adds deeper checks for targeted attacks, such as impersonation without links, evasive attachments and zero-day exploits." },
    { question: "Which mail platforms does it support?", answer: "Microsoft 365, Google Workspace and on-premises mail servers." },
    { question: "Will it slow down our email?", answer: "Messages are scanned in seconds. Your team uses email as normal and only sees a difference when a threat is blocked." },
    { question: "Who handles false positives?", answer: "Perception Point analysts review flagged mail and can release it. On the fully managed plan, GS IT also handles quarantine requests from your staff every working day." },
  ],
};

export const enquiryData = acronisEnquiry({
  page: "acronis-advanced-email-security",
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
