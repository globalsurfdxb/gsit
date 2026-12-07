import type { SophosProductData } from "../Index";
import { SOPHOS_IMG, SOPHOS_DOCS, ICON, emailCrumbs, emailCategory, sophosBadge, emailTrust, related, quoteHref, askUsHref, emailEnquiry } from "./email-shared";

const DATASHEET = `${SOPHOS_DOCS}/Sophos_Email_Plus_Data_Sheet.pdf`;

// From the Sophos pages handoff: pages/store/email-security/sophos/email-plus/index.html
export const emailPlus: SophosProductData = {
  slug: "email-plus",
  seo: {
    title: "Sophos Email Plus Email Security in Dubai & UAE | GS IT",
    description: "Sophos Email Plus in Dubai: Sophos Email plus DMARC Manager, Message Replay and extended history. Set up by GS IT, a Sophos Gold Partner. Get a quote.",
  },
  name: "Sophos Email Plus",
  image: `${SOPHOS_IMG}/products/sophos-email-plus.webp`,
  category: emailCategory,
  heroData: {
    crumbs: emailCrumbs("Sophos Email Plus"),
    image: { src: `${SOPHOS_IMG}/products/sophos-email-plus.webp`, alt: "Sophos Email Plus product card" },
    badge: sophosBadge,
    tag: "Advanced Mail Security Tier",
    heading: ["Sophos", "Email Plus"],
    lead: "Everything in Sophos Email plus DMARC Manager, Message Replay, Extended Message History and an Emergency Inbox for mail continuity. Licensed and deployed in Dubai and across the UAE by GS IT.",
    pills: ["DMARC Manager included", "Message Replay", "Emergency Inbox"],
    keys: [
      { label: "Includes", value: "All Sophos Email features" },
      { label: "DMARC Manager", value: "Included" },
      { label: "Message Replay", value: "Included" },
      { label: "Message history", value: "Extended" },
      { label: "Emergency Inbox", value: "Read access" },
      { label: "Contact trace", value: "Trace and recall" },
      { label: "Portal encryption", value: "Optional add-on" },
      { label: "Training", value: "Phish Threat included" },
    ],
    summaryTitle: "Plan Summary",
    summary: [
      { label: "Domains", text: "DMARC Manager for policy rollout and monitoring" },
      { label: "Continuity", text: "Emergency Inbox read access during outages" },
      { label: "Recovery", text: "Message Replay of delivered mail" },
      { label: "Tracing", text: "Contact Trace and Recall of threats" },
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
      { icon: ICON.lock, title: "Portal Encryption", badge: { text: "Optional" }, description: "Pull-based encryption through a secure portal, sold as a per-user add-on on both tiers." },
      { icon: ICON.chart, title: "DMARC Manager", badge: { text: "Included", included: true }, description: "DMARC policy rollout and monitoring for your domains, included with Email Plus." },
      { icon: ICON.qr, title: "Sophos Phish Threat", badge: { text: "Included", included: true }, description: "Phishing simulation and awareness campaigns, included with Email Plus." },
      { icon: ICON.search, title: "XDR & MDR Reporting", badge: { text: "Optional" }, description: "Advanced reporting integration with Sophos XDR or MDR, purchased separately." },
    ],
  },
  capabilitiesData: {
    tag: "Mail Defenses",
    heading: "Email Plus Protection Overview",
    highlightLast: 2,
    subhead: "Each layer runs in the Sophos cloud and is managed in Sophos Fusion.",
    items: [
      { icon: ICON.chart, title: "DMARC Manager", text: "Plan, roll out and monitor DMARC to stop spoofing of your domains." },
      { icon: ICON.undo, title: "Message Replay", text: "Re-deliver stored messages when mail needs restoring." },
      { icon: ICON.mail, title: "Emergency Inbox", text: "Users keep read access to mail if the main service is unavailable." },
      { icon: ICON.search, title: "Extended Message History", text: "Look further back when tracing delivery issues or threats." },
      { icon: ICON.link, title: "Contact Trace & Recall", text: "Find who received a threat, including forwards, and pull it back." },
      { icon: ICON.shield, title: "Full Email Protection", text: "Keeps all Sophos Email phishing, sandboxing and DLP protection." },
    ],
  },
  fitData: {
    tag: "Rollout Fit",
    heading: "Domain Protection & Mail Continuity",
    highlightLast: 3,
    factsFirst: true,
    paragraphs: [
      "Sophos Email Plus suits organizations that want to stop spoofing of their domains and keep mail accessible during incidents. DMARC Manager is included, along with Message Replay and an Emergency Inbox.",
      "It keeps every protection in Sophos Email. Teams handling sensitive data often add portal encryption, which is sold separately on both tiers. Extended Message History helps your team trace delivery problems further back.",
    ],
    facts: [
      { value: "Included", label: "DMARC Manager and policy monitoring" },
      { value: "3", label: "directory sync options: AD, Entra ID, Google" },
      { value: "20+", label: "AI and ML models from Sophos Email" },
      { value: "3", label: "built-in encryption methods: TLS, S/MIME, push", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Sophos Email Plus Service Details",
    highlightLast: 2,
    subhead: "Details taken from Sophos Email documentation, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "Sophos Email Plus datasheet (PDF)", href: DATASHEET },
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
            { label: "DMARC Manager", value: "Included" },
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
            { label: "Message operations", value: "Contact Trace and Recall, Message Replay, Extended Message History, Emergency Inbox (read access), quarantine, inbound banners" },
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
      "Source: Sophos published specifications, Sophos Email Plus technical specifications. Feature availability depends on mail platform and configuration. We confirm regional setup values for your tenant during onboarding.",
  },
  faqHeaderData: {
    tag: "Mailbox Answers",
    heading: "Common Questions on Sophos Email Plus",
    highlightLast: 4,
    faqData: [
      {
        question: "What does Email Plus add over Sophos Email?",
        answer:
          "It adds DMARC Manager, Message Replay, Extended Message History and Emergency Inbox read access. All Sophos Email protection, including contact trace and recall, stays the same. Your existing domains and users carry over to the new tier.",
      },
      {
        question: "Why does DMARC Manager matter?",
        answer:
          "DMARC helps stop attackers sending mail that pretends to come from your domain. DMARC Manager helps you roll out and monitor the policy without breaking legitimate mail. Reports show which services send mail on your behalf before you enforce the policy.",
      },
      {
        question: "What is the Emergency Inbox?",
        answer:
          "It gives users read access to their email if the main mail service is unavailable, which helps teams keep working during an outage. It helps during mail service outages or incidents that block normal access.",
      },
      {
        question: "Is portal encryption included with Email Plus?",
        answer:
          "No. TLS, S/MIME and push-based encryption are included, but full portal encryption remains a separate add-on on both tiers. Portal encryption suits recipients who cannot decrypt S/MIME messages.",
      },
      {
        question: "Can Sophos Email customers move up to Email Plus?",
        answer:
          "Yes. The upgrade keeps your existing policies and mail flow. We review the new features with you and switch on DMARC monitoring in stages. Users notice no change to their mailbox during the switch.",
      },
      {
        question: "Does Email Plus work with Sophos MDR?",
        answer:
          "Yes. Advanced reporting integration requires Sophos XDR or MDR. Managed actions such as manual clawback and policy changes are listed under MDR. This gives analysts email context during wider investigations.",
      },
    ],
  },
  relatedData: {
    tag: "Compare Tiers",
    heading: "Related Sophos Services",
    highlightLast: 1,
    subhead: "Pair your mail protection with these Sophos services.",
    items: [related.email, related.mdr, related.workspace],
  },
  enquiry: emailEnquiry({
    page: "sophos-email-plus",
    plan: "Sophos Email Plus",
    heading: "Get a Quote\nfor Email Plus",
    sub: "Tell us about your domains and mail platform, and we will scope Email Plus.",
  }),
};
