// Content from the Acronis pages rework handoff (9 Dec 2026): acronis-dlp.html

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

const BANNER = `${ACRONIS_IMG}/acronis-advanced-dlp-banner.webp`;
export const PRODUCT = "Advanced DLP";

export const bannerData: FeatureItem = {
  crumbs: acronisCrumbs("Advanced DLP"),
  badge: acronisBadge,
  tag: "Acronis Advanced DLP · Dubai, UAE",
  heading: "Know Where Your Data Goes.\nAcronis DLP in Dubai",
  highlightLast: 4,
  description:
    "Most data leaks are a spreadsheet sent to the wrong person or a file copied to a USB drive, not a hack. Acronis Advanced DLP blocks the transfers that should not happen. GS IT builds the policies around how your team works.",
  backgroundImage: BANNER,
  mobbanner: mobileBanner(BANNER),
  buttons: [
    primaryButton("Get a DLP proposal", acronisEnq.managed("Acronis Advanced DLP", PRODUCT)),
    outlineButton("Request an Acronis licence quote", acronisEnq.licence("Acronis licensing / co-managed")),
  ],
  points: acronisPoints,
};

export const problemData: ProblemsDataType = {
  tag: "Why DLP projects stall",
  heading: "Too Strict to Use, \nToo Loose to Help",
  highlightLast: 4,
  subhead:
    "Traditional DLP needs months of hand-written rules. Set it too strict and work stops. Set it too loose and data still leaves.",
  problemLabel: "The problem",
  solutionLabel: "How Advanced DLP fixes it",
  data: [
    {
      problem: { title: "Rules nobody can write", text: "Writing DLP rules by hand means guessing how every team shares data." },
      solution: { text: "Observation mode learns your real data flows first, then Acronis builds a baseline policy automatically for you to review." },
    },
    {
      problem: { title: "Blocking that stops real work", text: "A rule blocks a legitimate transfer and staff find a workaround, which is worse than no rule." },
      solution: { text: "Adaptive mode lets users justify a new transfer, and on-screen notices explain blocks, so policies improve instead of being bypassed." },
    },
    {
      problem: { title: "Leaks through channels nobody watches", text: "Data leaves through USB drives, printers, webmail, messaging apps and personal cloud storage." },
      solution: { text: "Advanced DLP controls more than 70 channels, from removable storage and printers to webmail, messengers and file-sharing services." },
    },
  ],
};


export const capabilitiesData: ServicesDataType = {
  tag: "Capabilities & outcomes",
  heading: "Policies Built From \nHow You Work",
  highlightLast: 3,
  subhead:
    "Advanced DLP is an add-on pack for Acronis Cyber Protect Cloud. It runs on the same agent as your backup and security, with no extra software to deploy.",
  data: [
    { icon: "WandSparkles", title: "Automatic policy creation", description: "Observation mode maps real data flows and generates a baseline policy you validate.", cost: { label: "", text: "Policies match the business, not a guess." } },
    { icon: "Usb", title: "70+ controlled channels", description: "Removable storage, printers, clipboard, email, webmail, messengers, file sharing and social networks.", cost: { label: "", text: "Every common exit route is covered." } },
    { icon: "ScanSearch", title: "Pre-built classifiers", description: "Detect personal data, health data, payment card data and confidential documents.", cost: { label: "", text: "Regulated data is recognised from day one." } },
    { icon: "SlidersHorizontal", title: "Strict or adaptive enforcement", description: "Block anything not approved, or let users justify new transfers for review.", cost: { label: "", text: "Security without stopping work." } },
    { icon: "BellRing", title: "Alerts, logs and reports", description: "Real-time alerts, policy-based logging and compliance reports.", cost: { label: "", text: "Investigations and audits have the evidence." } },
  ],
  platforms: { strong: "Works with", text: "", chips: ["Windows endpoints", "Removable media and printers", "Email and webmail", "Messengers and file sharing"] },
};
// Under the capability cards
export const capabilitiesCta: CtaBandData = {
  title: "Not sure you need Advanced DLP?",
  text: "Tell us what you run today. We check whether this pack fits, or whether another Acronis pack covers the gap better.",
  button: { text: "Book a backup review", href: acronisEnq.review("Backup health review") },
};



export const modelsData: TechMediumTableData = {
  tag: "Engagement models",
  heading: "Licence It, \nor Have Us Run It",
  highlightLast: 5,
  subhead:
    "Same Acronis Advanced DLP either way. The difference is who watches it every day and who acts when something goes wrong.",
  columns: [
    { key: "feature", label: "What's included" },
    { key: "co", label: "Licensing & co-managed (for in-house IT teams)" },
    { key: "managed", label: "GS IT fully managed (Acronis MSP model)" },
  ],
  rows: [
    { feature: "Observation period and baseline policy", co: "GS IT", managed: "GS IT" },
    { feature: "Policy review with your team", co: "GS IT", managed: "GS IT" },
    { feature: "Alert and violation review", co: "Your IT team", managed: "GS IT, every working day" },
    { feature: "Policy changes and exceptions", co: "Your IT team", managed: "GS IT, within SLA" },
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
    "Advanced DLP runs on the same agent and console as the rest of Acronis Cyber Protect Cloud. Add packs as your needs grow.",
  linkLabel: "Learn more",
  items: [
    { title: "Acronis partner hub", text: "Managed or licence-only Acronis from GS IT", href: "/acronis-partner-dubai" },
    { title: "Cyber Protect Cloud", text: "The base platform: backup and security in one agent", href: "/acronis-cyber-protect-cloud" },
    { title: "Advanced Backup", text: "Continuous protection and database backup", href: "/acronis-advanced-backup" },
    { title: "Disaster Recovery", text: "Fail over to the cloud and keep working", href: "/acronis-disaster-recovery" },
    { title: "Advanced Security + EDR", text: "Detect, investigate and roll back attacks", href: "/acronis-security-edr" },
    { title: "Advanced Email Security", text: "Phishing, impersonation and zero-day protection", href: "/acronis-advanced-email-security" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Acronis Advanced DLP: Common Questions",
  highlightLast: 5,
  subhead: "",
  faqData: [
    { question: "How long does it take to set up?", answer: "Acronis recommends an observation period of about one to two months to learn your data flows. Reviewing and approving the generated policy then takes a few hours." },
    { question: "Will DLP block my team from working?", answer: "Not if it is set up well. The policy is built from how your team already shares data, and adaptive mode lets staff justify new transfers instead of being blocked outright." },
    { question: "Which data does it recognise?", answer: "Pre-built classifiers detect personal data, health data, payment card data and documents marked confidential. Custom rules can be added for your own sensitive data." },
    { question: "Does it need separate software?", answer: "No. Advanced DLP runs on the same Acronis agent as backup and security, managed from the same console." },
  ],
};


export const enquiryData = acronisEnquiry({
  page: "acronis-dlp",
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
