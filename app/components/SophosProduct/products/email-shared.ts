import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import type { TrustItem } from "../Sections/Trust";
import type { SophosHeroData } from "../Sections/Hero";

// Content shared by the Sophos email security pages (/store/email-security/sophos/*)

import { SOPHOS_IMG } from "./sophos-shared";
export { SOPHOS_IMG, SOPHOS_DOCS, sophosBadge } from "./sophos-shared";
export const EMAIL_STORE = "/store/email-security/sophos";

// Outline icons from the page design (inner markup of a 24×24 SVG)
export const ICON = {
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  qr: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2M18 18h2v2M14 20h2"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
};

// Breadcrumb under the header. The store and Sophos email security pages are not built yet, so those crumbs are plain text.
export const emailCrumbs = (product: string): SophosHeroData["crumbs"] => [
  { label: "GS IT Store" },
  { label: "Email Security" },
  { label: "Sophos", brand: true },
  { label: product },
];

// Breadcrumb parent used in structured data
export const emailCategory = { label: "Sophos Email Security", href: "/sophos-email-security" };


// "Why buy from GS IT" strip under the hero
export const emailTrust: TrustItem[] = [
  { icon: ICON.shield, title: "Genuine Sophos Licensing", text: "Mailbox subscriptions through official channels" },
  { icon: ICON.mail, title: "Mail Flow Setup", text: "MX or Microsoft 365 connector configured for you" },
  { icon: ICON.lock, title: "Policy Tuning", text: "Spam, phishing and DLP rules matched to your teams" },
  { icon: ICON.bell, title: "Renewals & Mailbox Counts", text: "License counts reviewed before each renewal" },
];

// Related service cards
export const related = {
  email: { title: "Sophos Email", text: "Core protection for Microsoft 365 and Google mail", image: `${SOPHOS_IMG}/cards/sophos-email-card.webp`, href: `${EMAIL_STORE}/email` },
  emailPlus: { title: "Sophos Email Plus", text: "Adds DMARC, replay and an emergency inbox", image: `${SOPHOS_IMG}/cards/sophos-email-plus-card.webp`, href: `${EMAIL_STORE}/email-plus` },
  workspace: {
    title: "Sophos Workspace Protection",
    text: "Browser-based protection for hybrid work",
    image: `${SOPHOS_IMG}/cards/sophos-workspace-protection-card.webp`,
    href: "/store/endpoint-security/sophos/workspace-protection",
  },
  mdr: { title: "Sophos MDR", text: "24/7 managed detection and response", image: `${SOPHOS_IMG}/cards/sophos-mdr-card.webp`, href: "/store/endpoint-security/sophos/mdr" },
};

const mailboxes = ["Up to 25", "26 to 100", "101 to 500", "501 to 2,000", "Over 2,000"];
const timeline = ["Within a month", "In 1 to 3 months", "Later this year"];

// Links that open the quote form
export const quoteHref = enq("new", { src: "Hero: Get a Quote" });
export const askUsHref = enq("new", { src: "Specs: Ask us" });

// Dark quote section with the three-way form (new deployment, upgrade, renewal).
// plan: this page's tier, preselected; heading / sub: the page's own copy
export const emailEnquiry = (o: { page: string; plan: string; heading: string; sub: string }): EnquiryTabsData => ({
  tag: "Get Started",
  heading: o.heading,
  highlightLast: 0,
  steps: [
    "Tell us your mail platform and mailbox count.",
    "We recommend the Sophos Email tier and policy setup.",
    "You get a proposal with the rollout plan, timeline and quote.",
  ],
  note: "",
  dark: {
    sub: o.sub,
    links: [
      { text: "Part of our range as a " },
      { text: "Sophos Gold Partner in Dubai", href: "/sophos-partner-dubai" },
      { text: ". See also our " },
      { text: "cyber security services in Dubai", href: "/cyber-security-solutions-dubai" },
      { text: "." },
    ],
    art: `${SOPHOS_IMG}/sophos-quote-art-email.webp`,
  },
  legend: "What do you need?",
  tabs: [
    { value: "new", label: "New deployment", title: "Request a Sophos Email Quote", pickName: "New deployment", doneName: "Sophos Email quote" },
    { value: "upgrade", label: "Upgrade to Email Plus", title: "Upgrade to Email Plus", pickName: "Upgrade to Email Plus", doneName: "Email Plus upgrade" },
    { value: "renewal", label: "License renewal", title: "Renew Your Sophos License", pickName: "License renewal", doneName: "license renewal" },
  ],
  fields: [
    { name: "plan", label: "Plan", type: "select", show: ["new", "renewal"], full: true, empty: "Not sure yet", options: ["Sophos Email", "Sophos Email Plus"] },
    { name: "platform", label: "Mail platform", type: "select", show: ["new", "upgrade"], options: ["Microsoft 365", "Google Workspace", "Other"] },
    { name: "mailboxes", label: "Number of mailboxes", type: "select", show: ["new", "upgrade", "renewal"], options: mailboxes },
    { name: "expiry", label: "License expiry date", type: "month", show: ["renewal"] },
    { name: "addons", label: "Portal Encryption add-on", type: "select", show: ["upgrade"], full: true, empty: "Not sure", options: ["Yes", "No"] },
    { name: "timeline", label: "Timeline", type: "select", show: ["new", "upgrade"], full: true, empty: "Not sure yet", options: timeline },
    { name: "term", label: "Term", type: "select", show: ["renewal"], full: true, empty: "Not sure yet", options: ["1 year", "3 years"] },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Domains, current email filter, compliance needs",
  initial: { plan: o.plan },
  page: o.page,
  formKey: "security_partner_enquiry",
  hidden: { product_page: o.plan },
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "Our team will review your request and reply with next steps.",
  errorText: "Sorry, your request did not send. Please try again, or call us.",
  doneTitle: "Thanks for your request.",
  engineer: "security engineer",
  againText: "Send another request",
});
