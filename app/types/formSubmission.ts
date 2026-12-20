/** The five categories new submissions are filed under, and the only ones the admin shows. */
export const FORM_CATEGORIES = [
  "general_enquiry",
  "product_enquiry",
  "service_enquiry",
  "demo_request",
  "job_application",
] as const;

export type FormCategory = (typeof FORM_CATEGORIES)[number];

/**
 * Retired categories. Submissions saved before the restructure keep them as they are;
 * the admin shows and filters them under the main category given here.
 */
export const LEGACY_FORM_CATEGORIES = {
  callback_request: "service_enquiry",
  consultation_request: "service_enquiry",
} as const satisfies Record<string, FormCategory>;

/** A category as saved on a submission: a main one, or a retired one on older records. */
export type StoredFormCategory = FormCategory | keyof typeof LEGACY_FORM_CATEGORIES;

/** The main category a saved category is shown under. */
export function mainCategory(category: string): FormCategory {
  return (LEGACY_FORM_CATEGORIES[category as keyof typeof LEGACY_FORM_CATEGORIES] ?? category) as FormCategory;
}

/** Every saved category shown under a main category, e.g. service_enquiry → service, callback, consultation. */
export function storedCategories(category: FormCategory): StoredFormCategory[] {
  const legacy = (Object.keys(LEGACY_FORM_CATEGORIES) as (keyof typeof LEGACY_FORM_CATEGORIES)[]).filter(
    (key) => LEGACY_FORM_CATEGORIES[key] === category,
  );
  return [category, ...legacy];
}

export const FORM_KEY_CATEGORIES = {
  // General: no product or service picked yet
  general_enquiry_popup: "general_enquiry",
  contact_page: "general_enquiry",
  home_enquiry: "general_enquiry",
  // Product: vendor, partner, product and store pages
  product_enquiry: "product_enquiry",
  fortinet_tabbed_enquiry: "product_enquiry",
  security_partner_enquiry: "product_enquiry",
  neat_enquiry: "product_enquiry",
  yealink_quote_request: "product_enquiry",
  absen_enquiry: "product_enquiry",
  // Service: service pages, including their callback and consultation forms
  cyber_service_enquiry: "service_enquiry",
  service_tabbed_enquiry: "service_enquiry",
  acronis_callback: "service_enquiry",
  it_amc_hero_callback: "service_enquiry",
  new_office_hero_callback: "service_enquiry",
  elv_callback: "service_enquiry",
  it_amc_footer_callback: "service_enquiry",
  it_amc_switching_callback: "service_enquiry",
  meeting_room_consultation: "service_enquiry",
  cctv_amc_enquiry: "service_enquiry",
  cctv_consultation: "service_enquiry",
  cctv_quote_request: "service_enquiry",
  cabling_enquiry: "service_enquiry",
  video_conferencing_enquiry: "service_enquiry",
  managed_it_callback: "service_enquiry",
  // Demo
  barco_demo_request: "demo_request",
  yealink_demo_request: "demo_request",
  // Job
  career_application: "job_application",
} as const satisfies Record<string, FormCategory>;

export type FormKey = keyof typeof FORM_KEY_CATEGORIES;

export const FORM_SUBMISSION_STATUSES = [
  "new",
  "in_progress",
  "contacted",
  "closed",
] as const;

export type FormSubmissionStatus = (typeof FORM_SUBMISSION_STATUSES)[number];

export interface FormContact {
  name: string;
  email: string;
  phone: string;
  company: string;
}

export type FormAnswerValue = string | number | boolean | string[] | null;

export interface FormAnswer {
  key: string;
  label: string;
  value: FormAnswerValue;
}

export type FormAnswers = FormAnswer[];

/** A visitor-uploaded file, stored in Dropbox with a share link. */
export interface FormAttachment {
  /** Field the file came from, e.g. "floorPlan". */
  field: string;
  /** Visible label of that field, e.g. "Floor plan". */
  label: string;
  /** Original file name as uploaded. */
  name: string;
  size: number;
  type: string;
  /** Dropbox path, used to delete the file or create its link. */
  path: string;
  /** Dropbox share link. Older uploads have none; it is created when first opened. */
  url?: string;
}

/** An internal note an admin adds to a submission. Never shown to visitors. */
export interface FormNote {
  text: string;
  createdAt: Date;
}

export const FORM_NOTE_MAX_LENGTH = 2000;

/** Limits for visitor file uploads, shared by the browser check and the API. */
export const FORM_UPLOAD_MAX_FILES = 3;
// Vercel accepts requests up to about 4.5 MB, so all files together must stay under 4 MB.
export const FORM_UPLOAD_MAX_BYTES = 4 * 1024 * 1024;
export const FORM_UPLOAD_MAX_TOTAL_BYTES = 4 * 1024 * 1024;
export const FORM_UPLOAD_EXTENSIONS = ["pdf", "png", "jpg", "jpeg", "webp", "heic", "dwg", "dxf"] as const;

// Forms that take other file types than FORM_UPLOAD_EXTENSIONS. Every type listed
// needs a check in app/lib/file-signature.ts.
const FORM_UPLOAD_EXTENSIONS_BY_KEY: Partial<Record<FormKey, readonly string[]>> = {
  career_application: ["pdf", "doc", "docx"], // CVs
};

/** File types a form accepts. */
export function uploadExtensionsFor(formKey: string): readonly string[] {
  return FORM_UPLOAD_EXTENSIONS_BY_KEY[formKey as FormKey] ?? FORM_UPLOAD_EXTENSIONS;
}

// File fields a form cannot be sent without, by input name.
const FORM_REQUIRED_UPLOADS: Partial<Record<FormKey, { field: string; message: string }[]>> = {
  career_application: [{ field: "cv", message: "Please attach your CV." }],
};

export function requiredUploadsFor(formKey: string) {
  return FORM_REQUIRED_UPLOADS[formKey as FormKey] ?? [];
}

/** Shape of a saved public form submission. */
export interface FormSubmission {
  /** Older records may hold a retired category; show it with mainCategory(). */
  category: StoredFormCategory;
  formKey: FormKey;
  /** Full page URL at the time of submission. */
  pageUrl: string;
  contact: FormContact;
  /** Form-specific values such as product, message, preferred date, or model. */
  answers: FormAnswers;
  /** Files uploaded with the form, if any. Missing on records saved before uploads existed. */
  attachments?: FormAttachment[];
  /** Internal team notes, oldest first. Missing on records saved before notes existed. */
  notes?: FormNote[];
  status: FormSubmissionStatus;
  submittedAt: Date;
  updatedAt: Date;
}

/** Accepted input for creating a submission; status and timestamps are server-managed. */
export interface CreateFormSubmissionInput {
  category: FormCategory;
  formKey: FormKey;
  pageUrl: string;
  contact?: Partial<FormContact>;
  answers?: FormAnswers;
}
