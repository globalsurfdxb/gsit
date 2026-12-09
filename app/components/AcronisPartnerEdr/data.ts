// Content from the Acronis pages rework handoff (9 Dec 2026): acronis-security-edr.html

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

const BANNER = `${ACRONIS_IMG}/acronis-advanced-security-edr-banner.webp`;
export const PRODUCT = "Advanced Security + EDR";

export const bannerData: FeatureItem = {
  crumbs: acronisCrumbs("Advanced Security + EDR"),
  badge: acronisBadge,
  tag: "Acronis Advanced Security + EDR · Dubai, UAE",
  heading: "Detect, Contain, Roll Back.\nAcronis EDR in Dubai",
  highlightLast: 4,
  description:
    "Antivirus tells you something was blocked. Acronis Advanced Security + EDR shows how the attacker got in and what they touched, then lets you contain and roll it back. GS IT monitors it and responds for you.",
  backgroundImage: BANNER,
  mobbanner: mobileBanner(BANNER),
  buttons: [
    primaryButton("Get an EDR proposal", acronisEnq.managed("Acronis Advanced Security + EDR", PRODUCT)),
    outlineButton("Request an Acronis licence quote", acronisEnq.licence("Acronis licensing / co-managed")),
  ],
  points: acronisPoints,
};

export const problemData: ProblemsDataType = {
  tag: "Where antivirus stops",
  heading: "Blocked Isn't \nthe Same as Solved",
  highlightLast: 4,
  subhead:
    "Modern attacks use legitimate tools and move quietly between machines. Signature antivirus misses most of that, and says nothing about what happened before it caught anything.",
  problemLabel: "The problem",
  solutionLabel: "How Advanced Security + EDR fixes it",
  data: [
    {
      problem: { title: "Alerts with no story", text: "An alert says a file was blocked. It does not say how it arrived, which machines it reached, or what it changed." },
      solution: { text: "EDR collects forensic data and maps the attack chain against MITRE ATT&CK, with AI-generated incident summaries in plain language." },
    },
    {
      problem: { title: "Containment takes too long", text: "By the time someone logs in to isolate a machine, the attacker has moved to the next one." },
      solution: { text: "Single-click response isolates or quarantines an endpoint from the console, and automated containment can act first." },
    },
    {
      problem: { title: "Clean-up means rebuilding", text: "After an attack, machines are often wiped and rebuilt because nobody can be sure they are clean." },
      solution: { text: "Attack-specific rollback undoes the changes the attack made, and backup on the same agent covers anything rollback cannot." },
    },
  ],
};

export const capabilitiesData: ServicesDataType = {
  tag: "Capabilities & outcomes",
  heading: "From First Alert \nto Full Recovery",
  highlightLast: 3,
  subhead:
    "Advanced Security + EDR is an add-on pack for Acronis Cyber Protect Cloud. Protection, investigation and recovery run from one agent and one console.",
  data: [
    { icon: "Radar", title: "Behaviour-based detection", description: "Machine learning spots fileless attacks, zero-days and suspicious activity, with exploit prevention and URL filtering.", cost: { label: "", text: "Threats that signatures miss are caught." } },
    { icon: "Search", title: "Investigation and threat hunting", description: "Forensic data, event correlation, MITRE ATT&CK attack-chain views and search for indicators of compromise.", cost: { label: "", text: "You know what happened and where." } },
    { icon: "SquareX", title: "One-click response", description: "Isolate, quarantine or remediate endpoints from the console, including full reimaging when needed.", cost: { label: "", text: "An infected machine is cut off in seconds." } },
    { icon: "History", title: "Attack-specific rollback", description: "Reverse the exact changes an attack made, with backup on the same agent for full recovery.", cost: { label: "", text: "Machines come back clean without a rebuild." } },
    { icon: "Eye", title: "XDR and MDR options", description: "Extend detection beyond endpoints, or add managed detection and response with 24/7 analyst coverage.", cost: { label: "", text: "Coverage matches your risk, not a bundle." } },
  ],
  platforms: { strong: "Works with", text: "", chips: ["Windows", "macOS", "Linux", "Microsoft 365 (with XDR)", "Cloud and on-premises"] },
};
// Under the capability cards
export const capabilitiesCta: CtaBandData = {
  title: "Not sure you need Advanced Security + EDR?",
  text: "Tell us what you run today. We check whether this pack fits, or whether another Acronis pack covers the gap better.",
  button: { text: "Book a backup review", href: acronisEnq.review("Backup health review") },
};


export const modelsData: TechMediumTableData = {
  tag: "Engagement models",
  heading: "Licence It, \nor Have Us Run It",
  highlightLast: 5,
  subhead:
    "Same Acronis Advanced Security + EDR either way. The difference is who watches it every day and who acts when something goes wrong.",
  columns: [
    { key: "feature", label: "What's included" },
    { key: "co", label: "Licensing & co-managed (for in-house IT teams)" },
    { key: "managed", label: "GS IT fully managed (Acronis MSP model)" },
  ],
  rows: [
    { feature: "Deployment and policy tuning", co: "GS IT", managed: "GS IT" },
    { feature: "Alert triage", co: "Your IT team", managed: "GS IT, every working day" },
    { feature: "24/7 monitoring", co: "Not included", managed: "Available as an option" },
    { feature: "Incident containment and rollback", co: "Your IT team, with escalation", managed: "GS IT, within SLA" },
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
    "Advanced Security + EDR runs on the same agent and console as the rest of Acronis Cyber Protect Cloud. Add packs as your needs grow.",
  linkLabel: "Learn more",
  items: [
    { title: "Acronis partner hub", text: "Managed or licence-only Acronis from GS IT", href: "/acronis-partner-dubai" },
    { title: "Cyber Protect Cloud", text: "The base platform: backup and security in one agent", href: "/acronis-cyber-protect-cloud" },
    { title: "Advanced Backup", text: "Continuous protection and database backup", href: "/acronis-advanced-backup" },
    { title: "Disaster Recovery", text: "Fail over to the cloud and keep working", href: "/acronis-disaster-recovery" },
    { title: "Advanced Email Security", text: "Phishing, impersonation and zero-day protection", href: "/acronis-advanced-email-security" },
    { title: "Advanced DLP", text: "Control how sensitive data leaves the business", href: "/acronis-dlp" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Acronis Advanced Security + EDR: Common Questions",
  highlightLast: 7,
  subhead: "",
  faqData: [
    { question: "What is the difference between antivirus and EDR?", answer: "Antivirus blocks known threats. EDR watches behaviour across your endpoints, records what happened during an attack, and gives you tools to investigate, contain and roll back the damage." },
    { question: "Do we need someone watching the console?", answer: "EDR is most useful when someone acts on its alerts. On the fully managed plan, GS IT reviews alerts every working day and responds within the SLA. 24/7 monitoring is available as an option." },
    { question: "What is the difference between EDR, XDR and MDR?", answer: "EDR covers endpoints. XDR extends detection to other sources such as email and Microsoft 365. MDR adds a team of analysts who monitor and respond around the clock." },
    { question: "Does EDR replace our backup?", answer: "No. They work together on the same Acronis agent: EDR stops and rolls back the attack, and backup restores anything rollback cannot." },
  ],
};

export const enquiryData = acronisEnquiry({
  page: "acronis-security-edr",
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
