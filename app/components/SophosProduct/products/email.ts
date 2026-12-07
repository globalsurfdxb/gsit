import type { SophosProductData } from "../Index";
import { SOPHOS_IMG, SOPHOS_DOCS, ICON, emailCrumbs, emailCategory, sophosBadge, emailTrust, related, quoteHref, askUsHref, emailEnquiry } from "./email-shared";

const DATASHEET = `${SOPHOS_DOCS}/Sophos_Email_Data_Sheet.pdf`;

// From the Sophos pages handoff: pages/store/email-security/sophos/email/index.html
export const email: SophosProductData = {
  slug: "email",
  seo: {
    title: "Sophos Email in Dubai & UAE | Email Security | GS IT",
    description: "Sophos Email in Dubai: stops phishing, business email compromise, spam and malware. Set up and supported by GS IT, a Sophos Gold Partner. Get a quote.",
  },
  name: "Sophos Email",
  image: `${SOPHOS_IMG}/products/sophos-email.webp`,
  category: emailCategory,
  heroData: {
    crumbs: emailCrumbs("Sophos Email"),
    image: { src: `${SOPHOS_IMG}/products/sophos-email.webp`, alt: "Sophos Email product card" },
    badge: sophosBadge,
    tag: "Cloud Mail Protection",
    heading: ["Sophos", "Email"],
    lead: "Stops phishing, business email compromise, spam and malware before they reach inboxes, for Microsoft 365 and Google Workspace. Licensed and deployed in Dubai and across the UAE by GS IT.",
    pills: ["20+ AI and ML models", "Microsoft 365 & Google", "Phish Threat included"],
    keys: [
      { label: "AI models", value: "20+, including NLP" },
      { label: "Platforms", value: "Microsoft 365, Google" },
      { label: "Phishing", value: "BEC and impersonation" },
      { label: "QR codes", value: "Scanned" },
      { label: "Post-delivery", value: "Clawback" },
      { label: "Training", value: "Phish Threat included" },
      { label: "DMARC Manager", value: "Optional add-on" },
      { label: "Console", value: "Sophos Fusion" },
    ],
    summaryTitle: "Plan Summary",
    summary: [
      { label: "Detection", text: "AI and NLP read tone, context and structure" },
      { label: "Response", text: "automated or manual post-delivery clawback" },
      { label: "Training", text: "phishing simulation and awareness campaigns" },
      { label: "Mail flow", text: "works with your existing setup" },
    ],
    quoteHref,
    datasheet: DATASHEET,
  },
  trust: emailTrust,
  optionsData: {
    tag: "Tier Extras",
    heading: "Add-Ons & Included Services",
    highlightLast: 1,
    subhead: "See what comes with this tier and what you can add for encryption, domains or managed response.",
    columns: 4,
    data: [
      { icon: ICON.chart, title: "DMARC Manager", badge: { text: "Optional" }, description: "Monitors and enforces DMARC for your domains to block spoofed mail sent in your name." },
      { icon: ICON.lock, title: "Portal Encryption", badge: { text: "Optional" }, description: "Pull-based encryption through a secure portal for recipients without encryption tools." },
      { icon: ICON.qr, title: "Sophos Phish Threat", badge: { text: "Included", included: true }, description: "Phishing simulations and awareness training for your staff, included with this tier." },
      { icon: ICON.layers, title: "Upgrade to Email Plus", badge: { text: "Optional" }, description: "Adds DMARC Manager, Message Replay, Extended Message History and Emergency Inbox." },
    ],
  },
  capabilitiesData: {
    tag: "Mail Defenses",
    heading: "Email Protection Overview",
    highlightLast: 1,
    subhead: "Each layer runs in the Sophos cloud and is managed in Sophos Fusion.",
    items: [
      { icon: ICON.shield, title: "AI Phishing Detection", text: "More than 20 AI and ML models, including NLP, spot phishing and BEC attempts." },
      { icon: ICON.qr, title: "QR & URL Protection", text: "Scans QR codes and checks links again at the moment of click." },
      { icon: ICON.search, title: "Cloud Sandboxing", text: "Unknown attachments run in a sandbox before they reach users." },
      { icon: ICON.undo, title: "Post-Delivery Clawback", text: "Removes threats from inboxes after delivery, automatically or by hand." },
      { icon: ICON.lock, title: "Data Loss Prevention", text: "Policies catch financial, personal and custom data before it leaves." },
      { icon: ICON.bell, title: "Security Awareness", text: "Phish Threat simulations measure risk and train staff to spot attacks." },
    ],
  },
  fitData: {
    tag: "Rollout Fit",
    heading: "Stronger Mail for Microsoft 365 & Google",
    highlightLast: 5,
    factsFirst: true,
    paragraphs: [
      "Sophos Email suits organizations on Microsoft 365 or Google Workspace that want more protection than the built-in filters. It slots into your existing mail flow without disruption.",
      "Phishing simulations and awareness training come included, so you can measure which teams click risky links. If you need DMARC management or message replay, Email Plus adds them. Post-delivery clawback removes threats that slip through after delivery.",
    ],
    facts: [
      { value: "20+", label: "AI and ML models, including NLP" },
      { value: "2", label: "major platforms: Microsoft 365 and Google" },
      { value: "3", label: "authentication checks: SPF, DKIM, DMARC" },
      { value: "Included", label: "Phish Threat awareness training", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Sophos Email Service Details",
    highlightLast: 2,
    subhead: "Details taken from Sophos Email documentation, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "Sophos Email datasheet (PDF)", href: DATASHEET },
    columns: [
      [
        {
          title: "Threat Scanning",
          rows: [
            { label: "Scanning", value: "Inbound and outbound; spam and malware filters" },
            { label: "AI models", value: "20+ AI and ML models, including NLP" },
            { label: "QR codes", value: "QR-code scanning" },
            { label: "Sandboxing", value: "Cloud sandboxing with static and dynamic analysis" },
            { label: "URLs", value: "URL rewriting and time-of-click analysis" },
          ],
        },
        {
          title: "Phishing & Authentication",
          rows: [
            { label: "Phishing & BEC", value: "Active phishing and business email compromise protection; display-name and look-alike domain checks" },
            { label: "Post-delivery", value: "Post-delivery protection and clawback" },
            { label: "Inbound checks", value: "SPF, DKIM and DMARC" },
            { label: "Outbound", value: "DKIM signing and BATV" },
            { label: "DMARC Manager", value: "Optional paid add-on" },
          ],
        },
      ],
      [
        {
          title: "Data & Encryption",
          rows: [
            { label: "Data loss prevention", value: "Multi-rule policies, financial and personal data lists, custom lists, keyword and regex rules, attachment checks" },
            { label: "Encryption", value: "TLS, S/MIME and push-based attachment or message encryption" },
            { label: "Portal encryption", value: "Optional add-on (pull-based, full portal)" },
          ],
        },
        {
          title: "Operations",
          rows: [
            { label: "Message operations", value: "Contact trace and recall of forwarded threats, user and administrator quarantine" },
            { label: "Microsoft 365", value: "Mail-flow Rules API integration, tamper alerts, API-based post-delivery clawback" },
            { label: "Other providers", value: "MX redirection; Google Workspace supported" },
            { label: "Directory sync", value: "Active Directory, Microsoft Entra ID, Google directory" },
            { label: "Awareness training", value: "Phish Threat simulations included" },
            { label: "XDR & MDR", value: "Advanced reporting integration requires Sophos XDR or MDR" },
          ],
        },
      ],
    ],
    source:
      "Source: Sophos published specifications, Sophos Email solution brief and Email Plus technical specifications. Feature availability depends on mail platform and configuration. We confirm regional setup values for your tenant during onboarding.",
  },
  faqHeaderData: {
    tag: "Mailbox Answers",
    heading: "Common Questions on Sophos Email",
    highlightLast: 3,
    faqData: [
      {
        question: "Does Sophos Email work with Microsoft 365?",
        answer:
          "Yes. It integrates with Microsoft 365 and Google Workspace without disrupting mail flow. For Microsoft 365, API integration enables post-delivery clawback and quarantine actions. Google Workspace customers get the same detection and policy features through standard mail routing.",
      },
      {
        question: "How does Sophos Email catch phishing?",
        answer:
          "It uses more than 20 AI and ML models, including natural language processing, to analyze the text, tone, context and structure of messages, plus QR-code and URL checks. Threat intelligence from Sophos X-Ops enriches these checks.",
      },
      {
        question: "Is phishing training included?",
        answer:
          "Yes. Sophos Phish Threat simulations and security awareness training are included with Sophos Email, with reports to show progress. Campaign results show which teams need more training.",
      },
      {
        question: "Is DMARC Manager included with Sophos Email?",
        answer:
          "No. DMARC Manager is a paid add-on for Sophos Email and is included with Sophos Email Plus. Inbound SPF, DKIM and DMARC checks are part of both tiers. Many customers start with monitoring before enforcing a strict DMARC policy.",
      },
      {
        question: "Can Sophos Email encrypt messages?",
        answer:
          "Yes. TLS, S/MIME and push-based encryption are part of the service. Full portal encryption is a separate add-on. Policies can encrypt messages automatically based on content or recipient.",
      },
      {
        question: "How does GS IT move our mail to Sophos Email?",
        answer:
          "We connect your domains, set up the Microsoft 365 connector or MX records, sync your directory and tune policies. We monitor mail flow closely after the switch. Directory sync keeps users and groups up to date without manual work.",
      },
    ],
  },
  relatedData: {
    tag: "Compare Tiers",
    heading: "Related Sophos Services",
    highlightLast: 1,
    subhead: "Pair your mail protection with these Sophos services.",
    items: [related.emailPlus, related.workspace, related.mdr],
  },
  enquiry: emailEnquiry({
    page: "sophos-email",
    plan: "Sophos Email",
    heading: "Get a Quote\nfor Sophos Email",
    sub: "Tell us your mail platform and mailbox count, and we will propose the right tier.",
  }),
};
