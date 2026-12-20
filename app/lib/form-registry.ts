import type { FormAnswer, FormAnswerValue, FormKey, FormSubmission } from "@/app/types/formSubmission";

/**
 * How the admin shows each website form. The public forms save their answers as a flat
 * list ({ key, label, value }); this file gives every form a readable name, finds the
 * "form type" the visitor picked, picks the answers that matter most, turns option codes
 * into plain words, and separates technical tracking fields.
 *
 * Display only: nothing here changes what visitors see or what is saved. A form or field
 * missing from this list still shows, using the label and value it was saved with.
 */

export type FieldDefinition = {
  /** Readable label; overrides the label saved with the answer. */
  label?: string;
  /** Option code → visible text, for selects whose saved value is a code. */
  options?: Record<string, string>;
  /** "date" renders 2026-12-10 as a date; "month" renders 2027-03 as Mar 2027. */
  type?: "date" | "month";
};

export type FormDefinition = {
  title: string;
  /** A more specific title for forms shared by several pages, from the page path. */
  titleForPage?: (path: string) => string | undefined;
  /** Answer key holding the form type (tab or "What do you need?") the visitor chose. */
  variantField?: string;
  /** Form type code → readable name, for codes saved without their text. */
  variants?: Record<string, string>;
  /** Answer keys that matter most, in priority order; the first `summaryLimit` found are shown. */
  summary?: string[];
  summaryLimit?: number;
  fields?: Record<string, FieldDefinition>;
  /** Read a vendor name from the page URL, for forms shared across vendor pages. */
  vendorFromPage?: boolean;
};

/** Saved by many forms for tracking only, not typed by the visitor. */
const TECHNICAL_KEYS = ["source_button", "source", "source_page", "page", "popup", "referralpageurl"];
/** The visitor's free-text message. */
const MESSAGE_KEYS = ["message", "comment", "comments"];

const SHARED_FIELDS: Record<string, FieldDefinition> = {
  product_page: { label: "Product" },
  licence_expiry: { label: "Current licence expiry", type: "month" },
  support_expiry: { label: "Current support expiry", type: "month" },
};

/**
 * Pages using the shared tabbed enquiry form: vendor pages (fortinet_tabbed_enquiry) and service pages
 * (service_tabbed_enquiry). Older records from service pages were saved under fortinet_tabbed_enquiry,
 * so both keys use this list.
 */
function tabbedEnquiryTitle(path: string) {
  if (path.includes("fortinet") || path.startsWith("/fortigate")) return "Fortinet enquiry";
  if (path.includes("synchronized-data-storage")) return "Storage assessment request";
  if (path.includes("huawei")) return "Huawei enquiry";
  if (path.includes("ubiquiti")) return "Ubiquiti enquiry";
  if (path.includes("commercial-tvs")) return "Commercial TV quote";
  if (path.includes("av-annual-maintenance-contract")) return "AV AMC enquiry";
  if (path.includes("av-consulting-design")) return "AV consulting and design enquiry";
  if (path.includes("av-installation-and-integration")) return "AV installation enquiry";
  if (path.includes("av-programming")) return "AV programming enquiry";
  if (path.includes("av-control-room-automation")) return "AV control & room automation enquiry";
  if (path.includes("professional-audio")) return "Professional audio & PA enquiry";
  if (path.includes("azure-cloud")) return "Azure cloud enquiry";
  if (path.includes("sharepoint-consultancy")) return "SharePoint consultancy enquiry";
  if (path.includes("migrat")) return "Migration enquiry";
  if (path.includes("acronis")) return "Acronis quote request";
  return undefined;
}

export const FORM_REGISTRY: Record<FormKey, FormDefinition> = {
  general_enquiry_popup: {
    title: "Acronis enquiry popup",
    summary: ["interest"],
    fields: { interest: { label: "Interested in" } },
  },
  contact_page: { title: "Contact us page" },
  home_enquiry: { title: "Home page enquiry", summary: ["Service"] },
  acronis_callback: {
    title: "Acronis callback",
    summary: ["interest"],
    fields: { interest: { label: "Interested in" } },
  },
  product_enquiry: {
    title: "Product page enquiry",
    summary: ["Product", "Model", "Size"],
  },
  fortinet_tabbed_enquiry: {
    title: "Vendor product enquiry",
    titleForPage: tabbedEnquiryTitle,
    variantField: "enquiry_type",
    variants: { "commercial-tv": "Request a quote" },
    summary: [
      "product_page", "model", "current_model", "product_area", "platform", "space_type",
      "property_type", "units", "quantity", "users", "rooms", "devices", "seats",
      "product", "servers", "workstations", "m365_users",
    ],
  },
  security_partner_enquiry: {
    title: "Security partner enquiry",
    vendorFromPage: true,
    variantField: "enquiry_type",
    summary: ["product_area", "seats"],
  },
  // Cybersecurity and IT solution pages (CyberServices and CyberSolutions templates)
  cyber_service_enquiry: {
    title: "Cyber & IT service enquiry",
    variantField: "enquiry_type",
    summary: ["product_page", "service"],
    fields: { product_page: { label: "Service page" }, service: { label: "Service needed" } },
  },
  // AV, cloud, Microsoft migration and storage service pages on the shared tabbed form
  service_tabbed_enquiry: {
    title: "Service page enquiry",
    titleForPage: tabbedEnquiryTitle,
    variantField: "enquiry_type",
    summary: [
      "product_page", "space_type", "property_type", "rooms", "users", "devices", "servers",
      "workstations", "m365_users", "quantity", "units",
    ],
  },
  absen_enquiry: {
    title: "Absen LED enquiry",
    // The page asks "What do you need?" first
    variantField: "enquiry_type",
    summary: ["application", "series", "size"],
  },
  neat_enquiry: {
    title: "Neat enquiry",
    variantField: "enquiry_type",
    variants: { rooms: "Neat rooms" },
    summary: ["interest", "rooms"],
  },
  cctv_amc_enquiry: {
    title: "CCTV AMC enquiry",
    variantField: "Service",
    fields: { Service: { label: "What do you need?" } },
  },
  cctv_consultation: {
    title: "CCTV consultation",
    variantField: "Service",
    fields: { Service: { label: "What do you need?" } },
  },
  barco_demo_request: {
    title: "Barco ClickShare demo",
    summary: ["date", "time", "emirate", "products"],
    summaryLimit: 4,
    fields: {
      date: { label: "Preferred date", type: "date" },
      time: { label: "Preferred time" },
      emirate: { label: "Location" },
      products: { label: "Products" },
      job: { label: "Job title" },
    },
  },
  it_amc_hero_callback: {
    title: "IT AMC callback (top of page)",
    summary: ["users"],
  },
  new_office_hero_callback: {
    title: "New office IT setup callback",
    summary: ["users"],
  },
  elv_callback: {
    title: "ELV & surveillance callback",
    titleForPage: (path) => {
      if (path.includes("access-control")) return "Access control callback";
      if (path.includes("visitor-management")) return "Visitor management callback";
      if (path.includes("queue-management")) return "Queue management callback";
      if (path.includes("video-analytics")) return "AI video analytics & ANPR callback";
      return undefined;
    },
    summary: ["service"],
  },
  managed_it_callback: {
    title: "Managed IT callback",
    titleForPage: (path) => {
      if (path.includes("it-relocation")) return "IT relocation callback";
      if (path.includes("on-call-it-support")) return "On-call IT support callback";
      if (path.includes("resident-onsite-engineers")) return "Resident & on-site engineers callback";
      return undefined;
    },
    summary: ["requirement"],
  },
  it_amc_footer_callback: {
    title: "Callback request (end of page)",
    titleForPage: (path) => {
      if (path.includes("it-amc-dubai")) return "IT AMC callback (end of page)";
      if (path.includes("immersive-room")) return "Immersive room enquiry";
      if (path.includes("townhall")) return "Townhall enquiry";
      if (path.includes("wireless-presentation")) return "Wireless presentation enquiry";
      return undefined;
    },
    summary: ["users", "roomType", "Timeline", "audience"],
    fields: { roomType: { label: "Room type" } },
  },
  meeting_room_consultation: {
    title: "Meeting room consultation",
    titleForPage: (path) => (path.includes("absen") ? "Absen LED enquiry" : undefined),
    // The Absen page asks "What do you need?" first; the meeting room page has no type.
    variantField: "enquiry_type",
    summary: ["users", "contract", "application", "series", "size"],
    fields: {
      contract: {
        label: "Current contract ends",
        options: { "3": "Within 3 months", "3-6": "3 – 6 months", "6+": "6+ months" },
      },
      users: {
        label: "Number of users",
        options: { "1-25": "1 – 25", "26-100": "26 – 100", "100+": "100+" },
      },
    },
  },
  it_amc_switching_callback: {
    title: "Switching IT AMC provider callback",
    summary: ["Employees", "ContractEnds"],
    fields: {
      Employees: {
        label: "Number of users",
        options: { "0-9": "0-10", "10-24": "10-15", "25-49": "15-40", "50-100": "40-100" },
      },
      ContractEnds: { label: "Current contract ends", type: "date" },
    },
  },
  yealink_quote_request: {
    title: "Yealink quote request",
    summary: ["products", "category", "installation"],
    fields: {
      category: { label: "Product category" },
      products: { label: "Products" },
      installation: { label: "Installation" },
    },
  },
  yealink_demo_request: {
    title: "Yealink demo request",
    summary: ["date", "products", "platform"],
    fields: {
      date: { label: "Preferred demo date", type: "date" },
      category: { label: "Product category" },
      products: { label: "Products" },
      platform: { label: "Meeting platform" },
      rooms: { label: "Number of rooms or users" },
    },
  },
  cctv_quote_request: { title: "CCTV quote request" },
  cabling_enquiry: { title: "Structured cabling enquiry" },
  video_conferencing_enquiry: { title: "Video conferencing enquiry" },
  career_application: {
    title: "Job application",
    summary: ["role"],
    fields: { role: { label: "Role" } },
  },
};

export function formDefinition(formKey: string): FormDefinition {
  return (FORM_REGISTRY as Record<string, FormDefinition>)[formKey] ?? { title: humanize(formKey) || "Website form" };
}

/** "it_amc_hero-callback" / "currentModel" → "It amc hero callback" / "Current model". */
export function humanize(value: string) {
  const text = value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim()
    .toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function pagePath(pageUrl: string) {
  try {
    return new URL(pageUrl).pathname;
  } catch {
    return pageUrl;
  }
}

const VENDOR_NAMES: Record<string, string> = {
  crowdstrike: "CrowdStrike",
  eset: "ESET",
  mimecast: "Mimecast",
  "palo-alto-networks": "Palo Alto Networks",
  safetica: "Safetica",
  sentinelone: "SentinelOne",
  veeam: "Veeam",
};

function vendorFromUrl(pageUrl: string) {
  const slug = pagePath(pageUrl).split("/").filter(Boolean).pop() ?? "";
  const match = Object.keys(VENDOR_NAMES).find((vendor) => slug.startsWith(vendor));
  return match ? VENDOR_NAMES[match] : "";
}

function formatDate(value: string, type: "date" | "month") {
  const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value.trim());
  if (!match) return value;
  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, day ? Number(day) : 1);
  if (Number.isNaN(date.valueOf())) return value;
  return type === "date" && day
    ? date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" })
    : date.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}

/** Turns a saved answer value into plain words for the admin. */
export function formatAnswerValue(value: FormAnswerValue, field?: FieldDefinition): string {
  if (Array.isArray(value)) return value.map((item) => formatAnswerValue(item, field)).join(", ");
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  const text = String(value);
  if (field?.options?.[text]) return field.options[text];
  if (field?.type) return formatDate(text, field.type);
  return text;
}

export type DisplayItem = { key: string; label: string; value: string };

export type SubmissionView = {
  /** Readable form name: page-specific where the form is shared, with the vendor where relevant. */
  title: string;
  /** The form type the visitor chose, when the form has types. */
  variant: { code: string; title: string; options: string[] } | null;
  /** The answers that matter most for this form. */
  summary: DisplayItem[];
  /** The visitor's free-text message, kept apart from the other answers. */
  message: { label: string; value: string } | null;
  /** Every other answer the visitor gave. */
  details: DisplayItem[];
  /** Website tracking fields; shown folded away. */
  technical: DisplayItem[];
};

const normalizeKey = (key: string) => key.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
const CODE_PATTERN = /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/;
const cleanLabel = (label: string) => label.replace(/\s*\(optional\)\s*$/i, "").trim();

/** Builds everything the admin shows for one submission, using its form's definition. */
export function describeSubmission(
  submission: Pick<FormSubmission, "formKey" | "pageUrl" | "answers">,
): SubmissionView {
  const definition = formDefinition(submission.formKey);
  const fields = { ...SHARED_FIELDS, ...(definition.fields ?? {}) };
  const answers: FormAnswer[] = submission.answers ?? [];
  const technicalKeys = new Set(TECHNICAL_KEYS);
  const messageKeys = new Set(MESSAGE_KEYS);

  const labelFor = (answer: FormAnswer) => fields[answer.key]?.label || cleanLabel(answer.label) || humanize(answer.key);
  const item = (answer: FormAnswer): DisplayItem => ({
    key: answer.key,
    label: labelFor(answer),
    value: formatAnswerValue(answer.value, fields[answer.key]),
  });

  // The form type. Three shapes are saved:
  // - tab picker (radio): label = the chosen tab's text, value = its code ("renewal")
  // - single tab (hidden): label = "Enquiry type", value = the code ("commercial-tv")
  // - select: label = the question, value = the visible text ("New display")
  let variant: SubmissionView["variant"] = null;
  const variantAnswer = definition.variantField
    ? answers.find((answer) => answer.key === definition.variantField)
    : undefined;
  if (variantAnswer) {
    const code = Array.isArray(variantAnswer.value) ? variantAnswer.value[0] ?? "" : String(variantAnswer.value ?? "");
    const savedLabel = variantAnswer.label?.trim() ?? "";
    const labelIsFieldName = normalizeKey(savedLabel) === normalizeKey(variantAnswer.key);
    let title = definition.variants?.[code] ?? "";
    if (!title) {
      if (!CODE_PATTERN.test(code)) title = code;
      else if (savedLabel && !labelIsFieldName) title = savedLabel;
      else title = humanize(code);
    }
    if (title) variant = { code, title, options: Object.values(definition.variants ?? {}) };
  }

  const path = pagePath(submission.pageUrl);
  const vendor = definition.vendorFromPage ? vendorFromUrl(submission.pageUrl) : "";
  const baseTitle = definition.titleForPage?.(path) ?? definition.title;
  const title = vendor ? `${baseTitle} · ${vendor}` : baseTitle;

  let message: SubmissionView["message"] = null;
  const technical: DisplayItem[] = [];
  const rest: FormAnswer[] = [];
  for (const answer of answers) {
    if (variant && answer === variantAnswer) continue;
    const key = normalizeKey(answer.key);
    if (technicalKeys.has(key)) {
      technical.push({ key: answer.key, label: answer.key, value: formatAnswerValue(answer.value) });
    } else if (!message && messageKeys.has(key) && typeof answer.value === "string") {
      const label = fields[answer.key]?.label || cleanLabel(answer.label);
      message = { label: label && normalizeKey(label) !== key ? label : "Their message", value: answer.value };
    } else {
      rest.push(answer);
    }
  }

  // Most important answers: the form's priority list, or the first two answers if it has none.
  const limit = definition.summaryLimit ?? 3;
  const summaryAnswers = definition.summary
    ? definition.summary
      .map((key) => rest.find((answer) => answer.key === key))
      .filter((answer): answer is FormAnswer => Boolean(answer))
      .slice(0, limit)
    : rest.slice(0, 2);

  return {
    title,
    variant,
    summary: summaryAnswers.map(item),
    message,
    details: rest.filter((answer) => !summaryAnswers.includes(answer)).map(item),
    technical,
  };
}
