// Content from the Acronis pages rework handoff (9 Dec 2026): acronis-disaster-recovery.html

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

const BANNER = `${ACRONIS_IMG}/acronis-disaster-recovery-banner.webp`;
export const PRODUCT = "Disaster Recovery";

export const bannerData: FeatureItem = {
  crumbs: acronisCrumbs("Disaster Recovery"),
  badge: acronisBadge,
  tag: "Acronis Advanced Disaster Recovery · Dubai, UAE",
  heading: "Keep Working While It's Fixed.\nAcronis Disaster Recovery in Dubai",
  highlightLast: 5,
  description:
    "A backup gets your data back. Acronis Advanced Disaster Recovery gets your business running again, restarting critical servers in the Acronis Cloud when your own go down. GS IT builds the plan and tests it every quarter.",
  backgroundImage: BANNER,
  mobbanner: mobileBanner(BANNER),
  buttons: [
    primaryButton("Get a disaster recovery plan", acronisEnq.managed("Acronis Disaster Recovery", PRODUCT)),
    outlineButton("Request an Acronis licence quote", acronisEnq.licence("Acronis licensing / co-managed")),
  ],
  points: acronisPoints,
};

export const problemData: ProblemsDataType = {
  tag: "Why recovery takes days",
  heading: "Backups Exist. \nDowntime Still Wins",
  highlightLast: 3,
  subhead:
    "Restoring servers to new hardware can take days. Most businesses only find out how long when they are already offline.",
  problemLabel: "The problem",
  solutionLabel: "How Disaster Recovery fixes it",
  data: [
    {
      problem: { title: "No hardware to restore onto", text: "A fire, flood or ransomware attack can take out the servers and the backups next to them. New hardware takes time to arrive." },
      solution: { text: "Critical systems fail over to the Acronis Cloud, so they run there while your own hardware is replaced or rebuilt." },
    },
    {
      problem: { title: "A recovery plan nobody has tried", text: "A plan written once and never tested fails in the details: wrong order, missing network settings, forgotten dependencies." },
      solution: { text: "Runbooks set the order and steps for failing over several machines, and test failovers prove the plan works without touching production." },
    },
    {
      problem: { title: "Branches that can't reach the recovered systems", text: "Servers come back in the cloud, but staff in other offices cannot connect to them." },
      solution: { text: "Point-to-site access or IPsec multi-site VPN connects your offices and remote staff to the recovered systems." },
    },
  ],
};

export const capabilitiesData: ServicesDataType = {
  tag: "Capabilities & outcomes",
  heading: "Failover in Minutes. \nFailback When Ready",
  highlightLast: 3,
  subhead:
    "Advanced Disaster Recovery is an add-on pack for Acronis Cyber Protect Cloud. It turns backups into a working recovery site you do not have to build or maintain.",
  data: [
    { icon: "Cloud", title: "Failover to the cloud", description: "Production failover to the Acronis Cloud, with hybrid and Microsoft Azure recovery options. Acronis targets recovery within 15 minutes.", cost: { label: "", text: "Critical systems run again in minutes, not days." } },
    { icon: "ListChecks", title: "Runbooks", description: "Pre-set recovery steps start several machines in the right order with one action.", cost: { label: "", text: "No one has to remember the sequence under pressure." } },
    { icon: "CircleCheck", title: "Test failover", description: "Run a failover in an isolated network to prove it works, with no effect on production.", cost: { label: "", text: "You know the plan works before you need it." } },
    { icon: "Network", title: "Flexible connectivity", description: "VPN-less setup, point-to-site access, IPsec multi-site VPN and custom DNS.", cost: { label: "", text: "Every office can reach the recovered systems." } },
    { icon: "Undo2", title: "Failback", description: "Move workloads back to your own infrastructure once the incident is over.", cost: { label: "", text: "You return to normal without a second outage." } },
  ],
  platforms: { strong: "Works with", text: "", chips: ["Windows and Linux servers", "Physical machines", "VMware and Hyper-V", "Acronis Cloud", "Microsoft Azure"] },
};
// Under the capability cards
export const capabilitiesCta: CtaBandData = {
  title: "Not sure you need Disaster Recovery?",
  text: "Tell us what you run today. We check whether this pack fits, or whether another Acronis pack covers the gap better.",
  button: { text: "Book a backup review", href: acronisEnq.review("Backup health review") },
};


export const modelsData: TechMediumTableData = {
  tag: "Engagement models",
  heading: "Licence It, \nor Have Us Run It",
  highlightLast: 5,
  subhead:
    "Same Acronis Disaster Recovery either way. The difference is who watches it every day and who acts when something goes wrong.",
  columns: [
    { key: "feature", label: "What's included" },
    { key: "co", label: "Licensing & co-managed (for in-house IT teams)" },
    { key: "managed", label: "GS IT fully managed (Acronis MSP model)" },
  ],
  rows: [
    { feature: "Recovery plan and runbook design", co: "GS IT", managed: "GS IT" },
    { feature: "Daily backup review", co: "Your IT team", managed: "GS IT, every working day" },
    { feature: "Test failover", co: "On request", managed: "Quarterly, documented" },
    { feature: "Failover during an incident", co: "Your IT team, with escalation", managed: "GS IT, within SLA" },
    { feature: "24/7 monitoring", co: "Not included", managed: "Available as an option" },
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
    "Disaster Recovery runs on the same agent and console as the rest of Acronis Cyber Protect Cloud. Add packs as your needs grow.",
  linkLabel: "Learn more",
  items: [
    { title: "Acronis partner hub", text: "Managed or licence-only Acronis from GS IT", href: "/acronis-partner-dubai" },
    { title: "Cyber Protect Cloud", text: "The base platform: backup and security in one agent", href: "/acronis-cyber-protect-cloud" },
    { title: "Advanced Backup", text: "Continuous protection and database backup", href: "/acronis-advanced-backup" },
    { title: "Advanced Security + EDR", text: "Detect, investigate and roll back attacks", href: "/acronis-security-edr" },
    { title: "Advanced Email Security", text: "Phishing, impersonation and zero-day protection", href: "/acronis-advanced-email-security" },
    { title: "Advanced DLP", text: "Control how sensitive data leaves the business", href: "/acronis-dlp" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Acronis Disaster Recovery: Common Questions",
  highlightLast: 5,
  subhead: "",
  faqData: [
    { question: "What is the difference between backup and disaster recovery?", answer: "Backup keeps copies of your data. Disaster recovery keeps your systems running: if your servers go down, they start again in the Acronis Cloud and your team keeps working while the original hardware is fixed." },
    { question: "How fast can systems be recovered?", answer: "Acronis targets recovery within 15 minutes for systems failed over to its cloud. Actual time depends on the number and size of machines, so we measure it during your quarterly test failovers." },
    { question: "Can recovered systems run in the UAE?", answer: "Acronis operates a cloud data centre in Dubai. We confirm the right recovery location for your compliance requirements during discovery." },
    { question: "How do you test the plan?", answer: "We run a test failover every quarter in an isolated network, so production is not affected, and send you a written report of what was tested and how long it took." },
  ],
};

export const enquiryData = acronisEnquiry({
  page: "acronis-disaster-recovery",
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
