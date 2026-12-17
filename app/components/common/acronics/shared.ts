// Shared by the Acronis partner page and its six product pages: hero badge, breadcrumbs, stats and buttons,
// and the quote form at the bottom of every page (id "get-started").
import { portfolioData, contactData } from "@/app/components/common/data";
import type { BadgeItem, ButtonItem, CrumbItem, PointsItem } from "@/app/components/common/Banner/BannerMain";
import { enquiryHref, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { SITE } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";

export const ACRONIS_IMG = "/assets/images/acronis";
export const FORM_ID = "get-started";

const CLIENTS = Number(portfolioData.clients).toLocaleString("en-US");

export const acronisBadge: BadgeItem = {
  logo: `${ACRONIS_IMG}/acronis-gold-service-provider.png`,
  alt: "Acronis Gold Service Provider",
  wide: true,
};

// "Technology Partners / Acronis / <product>"; the partner page passes no product. The Technology Partners page does not exist yet, so it has no link.
export const acronisCrumbs = (product?: string): CrumbItem[] =>
  product
    ? [{ label: "Technology Partners" }, { label: "Acronis", href: "/acronis-partner-dubai" }, { label: product }]
    : [{ label: "Technology Partners" }, { label: "Acronis" }];

export const acronisPoints: PointsItem[] = [
  { value: `${portfolioData.years}+`, desc: "Years in UAE IT" },
  { value: `${CLIENTS}+`, desc: "UAE clients" },
  { value: "10 min", desc: "Critical response, managed plans" },
  { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
];

export const primaryButton = (text: string, href: string): ButtonItem => ({ text, icon: "ArrowRight", bgButton: "bg-primary", dark: true, href });
export const outlineButton = (text: string, href: string): ButtonItem => ({ text, icon: "", bgButton: "bg-white", dark: false, href });

// Phone banner: a square crop of the desktop banner's right-hand side (the same file name with "-mobile")
export const mobileBanner = (src: string) => src.replace(/\.webp$/, "-mobile.webp");

// Links that open a tab of the quote form (src: the button, sent with the form). A product link also picks that product.
export const acronisEnq = {
  managed: (src: string, product?: string) => enquiryHref("managed", { src, model: product }),
  licence: (src: string) => enquiryHref("licence", { src }),
  review: (src: string) => enquiryHref("review", { src }),
};

// Product names as listed in the form's "Acronis product" field
export const ACRONIS_PRODUCTS = [
  "Acronis Cyber Protect Cloud",
  "Advanced Backup",
  "Disaster Recovery",
  "Advanced Security + EDR",
  "Advanced Email Security",
  "Advanced DLP",
] as const;
export type AcronisProduct = (typeof ACRONIS_PRODUCTS)[number];

const ALL = ["managed", "licence", "renewal", "migrate", "review"];

// The quote form: the page's own heading, intro and steps; everything else is the same on every Acronis page
export const acronisEnquiry = (opts: {
  page: string; // e.g. "acronis-advanced-backup"
  product?: AcronisProduct; // pre-selected on a product page
  heading: string;
  highlightLast: number;
  intro: string;
  steps: { title: string; text: string }[];
}): EnquiryTabsData => ({
  tag: "Get started",
  heading: opts.heading,
  highlightLast: opts.highlightLast,
  intro: opts.intro,
  steps: opts.steps,
  note: "Pick what you need, add rough device counts and we come back with a scoped proposal. Clicked a button higher up the page? The form is already set to what you chose.",
  ticks: [
    "Acronis Gold Service Provider",
    "20+ Acronis-certified engineers",
    "10-minute remote critical response on managed plans",
    "Quarterly recovery testing on managed plans",
  ],
  ticksAfterSteps: true,
  glance: {
    strong: "Acronis Gold Service Provider",
    text: `· ${CLIENTS}+ UAE clients · ${portfolioData.years}+ years. Licensing, setup, monitoring and recovery testing from one accountable team.`,
  },
  legend: "What do you need?",
  tabs: [
    { value: "managed", label: "Fully managed", title: "Get a managed Acronis proposal", pickName: "Fully managed", doneName: "managed Acronis", modelField: "product" },
    { value: "licence", label: "Licences only", title: "Request an Acronis licence quote", pickName: "Licences only", doneName: "Acronis licence", modelField: "product" },
    { value: "renewal", label: "Licence renewal", title: "Renew your Acronis licences", pickName: "Licence renewal", doneName: "licence renewal", modelField: "product" },
    { value: "migrate", label: "Switch to Acronis", title: "Plan your switch to Acronis", pickName: "Switch to Acronis", doneName: "Acronis switch", modelField: "product" },
    { value: "review", label: "Backup health review", title: "Book a backup health review", pickName: "Backup health review", doneName: "backup health review" },
  ],
  fields: [
    { name: "product", label: "Acronis product", type: "select", show: ["managed", "licence", "renewal", "migrate"], full: true, empty: "Not sure yet", options: [...ACRONIS_PRODUCTS] },
    { name: "servers", label: "Servers (physical or virtual)", type: "number", show: ALL, placeholder: "0" },
    { name: "workstations", label: "Workstations and laptops", type: "number", show: ALL, placeholder: "0" },
    { name: "m365_users", label: "Microsoft 365 users", type: "number", show: ALL, placeholder: "0" },
    {
      name: "backup_destination",
      label: "Where should backups live?",
      type: "select",
      show: ["managed", "licence", "migrate", "review"],
      empty: "Not sure, advise me",
      options: ["On-site NAS or SAN", "Hybrid, on-site and cloud", "Cloud, kept in the UAE"],
    },
    { name: "current_tool", label: "Current backup tool", type: "text", show: ["migrate", "review"], placeholder: "e.g. Veeam, Windows Server Backup" },
    { name: "licence_expiry", label: "Current licence expiry", type: "month", show: ["renewal"] },
    { name: "current_supplier", label: "Licences bought through", type: "select", show: ["renewal"], options: ["GS IT", "Another partner", "Directly from Acronis"] },
    { name: "timeline", label: "Timeline", type: "select", show: ALL, options: ["As soon as possible", "Within 3 months", "Just researching"] },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Current setup, retention needs, compliance requirements, deadlines",
  initial: opts.product ? { product: opts.product } : {},
  page: opts.page,
  hidden: { ReferralPageURL: `${SITE}/${opts.page}` },
  endpoint: "/api/lets-talk",
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "An Acronis-certified GS IT engineer will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "Acronis-certified engineer",
  againText: "Send another request",
});

// Structured data for the page head: the breadcrumb trail shown in the hero, and the page's FAQs
export const acronisJsonLd = (faqs: { question: string; answer: string }[], product?: { name: string; slug: string }) =>
  JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Technology Partners", item: `${SITE}/technology-partners` },
        { "@type": "ListItem", position: 2, name: "Acronis", item: `${SITE}/acronis-partner-dubai` },
        ...(product ? [{ "@type": "ListItem", position: 3, name: product.name, item: `${SITE}/${product.slug}` }] : []),
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ], schemaFilter).replace(/</g, "\\u003c");
