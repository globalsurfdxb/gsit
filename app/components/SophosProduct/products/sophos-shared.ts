import type { EnquiryField, EnquiryTab, EnquiryTabsData } from "@/app/components/common/Sections/enquiry";

// Content shared by every Sophos store page (email and endpoint security)

export const SOPHOS_IMG = "/assets/images/sophos";
export const SOPHOS_DOCS = "/assets/datasheets/sophos";

export const sophosBadge = { src: `${SOPHOS_IMG}/sophos-gold-partner.svg`, alt: "Sophos Gold Partner" };

// Dark quote section at the foot of a Sophos page. Each tab ("What do you need?") shows its own fields;
// product: the page's product, sent as a hidden field; heading: two lines split by "\n".
export const sophosEnquiry = (o: {
  page: string;
  product: string;
  heading: string;
  sub: string;
  steps: string[];
  links: { text: string; href?: string }[];
  art: string;
  artSolid?: boolean;
  inline?: boolean; // heading on one line, the second part in light blue
  tabs: Pick<EnquiryTab, "value" | "label" | "title">[];
  fields: EnquiryField[];
  initial?: Record<string, string>;
  messagePlaceholder: string;
  smallText: string;
}): EnquiryTabsData => ({
  tag: "Get Started",
  heading: o.heading,
  highlightLast: 0,
  steps: o.steps,
  note: "",
  dark: { sub: o.sub, links: o.links, art: o.art, artSolid: o.artSolid, inline: o.inline },
  legend: "What do you need?",
  tabs: o.tabs.map((t) => ({ ...t, pickName: t.label, doneName: t.label.toLowerCase() })),
  fields: o.fields,
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: o.messagePlaceholder,
  initial: o.initial,
  page: o.page,
  formKey: "security_partner_enquiry",
  hidden: { product_page: o.product },
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: o.smallText,
  errorText: "Sorry, your request did not send. Please try again, or call us.",
  doneTitle: "Thanks for your request.",
  engineer: "security engineer",
  againText: "Send another request",
});
