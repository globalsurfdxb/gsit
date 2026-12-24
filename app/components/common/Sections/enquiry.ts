// Types and link helper for the tabbed enquiry form (EnquiryTabs). Kept out of the client file so server code can call enquiryHref().

// CTA copy beside an enquiry form whose tabs ("What do you need?") each show their own set of fields.
// Any link on the page whose href is built with enquiryHref() opens the matching tab, prefills it and scrolls here.

export interface EnquiryOption {
  label: string;
  value?: string; // sent value when it differs from the label, e.g. "FortiSwitch 108F" for "FortiSwitch 108F, any version"
  onlyIn?: string[]; // shown only on these tabs
  hideIn?: string[]; // hidden on these tabs
}

export interface EnquiryField {
  name: string; // form field name sent to the endpoint
  label: string;
  type: "select" | "text" | "number" | "month" | "date" | "textarea" | "checks"; // checks: pill checkboxes, sent as one comma-separated value (set defaults in initial)
  show: string[]; // tabs this field appears on
  full?: boolean; // span both columns
  halfIn?: string[]; // optional, with full: one column on these tabs, leaving room for a field beside it (AV programming)
  empty?: string; // select: label of the blank first option
  noEmpty?: boolean; // select: no blank first option; the value starts from `initial`
  options?: (string | EnquiryOption)[];
  groups?: { label: string; options: (string | EnquiryOption)[] }[]; // select: options in labelled groups (after any plain options)
  placeholder?: string;
  // Every month and date field uses the site's calendar pop-up (common/forms/CalendarField): month fields a month grid
  // by year (sent as YYYY-MM), date fields a day calendar (YYYY-MM-DD).
  // Which dates can be picked follows what the field asks for (see `when`); calendar: true is kept for older data.
  calendar?: boolean;
  // Optional, month and date fields: which dates can be picked. Left out, it follows the label:
  // "Purchase date" (purchase, bought, installed) → "past": up to this month / today;
  // expiry dates (licence or support expiry) → "any": a licence that already ran out can still be renewed;
  // everything else (target, renewal, contract end, preferred date) → "future": from this month / today.
  // "any": no limit. Dates outside the range can't be picked, and the form won't send one.
  when?: "future" | "past" | "any";
  required?: boolean; // calendar fields only: a date must be picked (red * on the label)
  // On these tabs, show the field only while another field is empty or has one of these values
  onlyWhen?: { field: string; values: string[]; tabs: string[] };
}

export interface EnquiryTab {
  value: string; // e.g. "quote", sent as enquiry_type
  label: string; // tab label
  title: string; // form heading on this tab
  pickName: string; // name in the "you picked" chip
  doneName: string; // used in the thank-you line: "...review your {doneName} request"
  modelField?: string; // field a prefilled model goes into on this tab
  submitText?: string; // submit button text on this tab, in place of the form's submitText
}

export interface EnquiryTabsData {
  tag: string;
  heading: string;
  highlightLast: number;
  steps: (string | { title: string; text: string })[]; // a step with a title shows it bold above its text
  note?: string;
  legend: string; // "What do you need?"
  tabs: EnquiryTab[];
  noDefaultTab?: boolean; // optional: no tab is picked until the visitor or a link picks one (BCDR page)
  fields: EnquiryField[];
  detailsTitle: string; // "Your details"
  messageLabel: string;
  messagePlaceholder: string;
  initial?: Record<string, string>; // starting values, e.g. the product page's own model
  page: string; // hidden "page" field
  formKey?: "fortinet_tabbed_enquiry" | "service_tabbed_enquiry" | "security_partner_enquiry" | "cyber_service_enquiry" | "neat_enquiry" | "cctv_amc_enquiry"; // how leads are filed (default: Fortinet tabbed enquiry)
  hidden?: Record<string, string>; // more hidden fields sent with the form, e.g. { product_page: "FortiSwitch 124G" }
  linkFields?: string[]; // fields a link can fill (enquiryHref fields option); a link that does not set one clears it
  glance?: { strong: string; text: string; links?: { text: string; href: string }[] }; // optional line under the CTA note, e.g. "Fortinet Authorized Partner · ..."
  // optional dark navy section (Sophos pages): intro line under the heading, a line of text and links under the steps, art under them
  dark?: { sub?: string; links?: { text: string; href?: string }[]; buttons?: { text: string; href: string; icon?: string }[]; bg?: string; art?: string; artSolid?: boolean; inline?: boolean }; // buttons: pill buttons under the steps (icon: lucide name shown before the text), the first filled, the rest white; bg: background classes in place of the default navy; artSolid: softer edge fade (switch art); inline: heading lines run on in one line (Sophos category pages)
  intro?: string; // optional paragraph under the heading (background-photo layout)
  ticks?: string[]; // optional ticked points under the intro (plain layout), e.g. what the assessment covers
  ticksAfterSteps?: boolean; // plain layout: show the ticks in a row under the steps instead of above them
  need?: { title: string; text: string }; // optional "Helpful to have ready" block under the ticks (plain layout)
  stepsTitle?: string; // optional title above the steps (plain layout), e.g. "What happens next"
  contacts?: { text: string; href: string }[]; // optional phone / email links under the steps (background-photo layout)
  formSub?: string; // optional line under the form title
  formSubAsParagraph?: boolean; // optional: show formSub as a <p> under the form title instead of inside its <h3> (SIRA CCTV)
  image?: string; // optional background photo: the copy sits on a white fade and the form on a frosted card (AV consulting page)
  imageAlt?: string; // optional alt text for that photo; without it the photo stays decorative (alt="", hidden from screen readers)
  paragraphLabels?: boolean; // optional: field labels in the paragraph colour (#525252) instead of #111 (cyber pages)
  narrowForm?: boolean; // optional: form card at most 542px wide from lg, like the IT AMC page (BaaS)
  noImage?: boolean; // optional: photo layout on a plain white section, without the photo or its fade; default off
  endpoint: string;
  submitText: string;
  sendingText: string;
  smallText: string;
  errorText: string;
  doneTitle: string;
  engineer?: string; // who replies, in the thank-you line: "A GS IT {engineer} will review..." (default "security engineer")
  againText: string;
}

// Link that opens a tab of the form and prefills it, e.g. enquiryHref("upgrade", { model: "FortiGate 1000F" })
export const enquiryHref = (
  type: string,
  opts: { model?: string; bundle?: string; src?: string; fields?: Record<string, string> } = {},
) => {
  const p = new URLSearchParams({ enq: type });
  if (opts.model) p.set("model", opts.model);
  if (opts.bundle) p.set("bundle", opts.bundle);
  if (opts.src) p.set("src", opts.src);
  for (const [k, v] of Object.entries(opts.fields ?? {})) p.set(`f_${k}`, v);
  return `#${p.toString()}`;
};
