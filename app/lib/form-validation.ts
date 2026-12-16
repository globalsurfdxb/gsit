export type ContactField = "name" | "email" | "phone";
export type ContactInputField = ContactField | "company";
export type FormFieldErrors = Partial<Record<string, string>>;

// Form keys whose phone field may be left empty. Phone is required on every
// form today; add a key here only if a form should accept no phone number.
export const OPTIONAL_PHONE_FORM_KEYS = new Set<string>([]);

const CONTACT_FIELD_ALIASES: Record<string, ContactInputField> = {
  name: "name",
  fullname: "name",
  email: "email",
  workemail: "email",
  emailid: "email",
  phone: "phone",
  phonenumber: "phone",
  mobilenumber: "phone",
  company: "company",
  companyname: "company",
  organization: "company",
};

export function contactFieldForName(name: string): ContactInputField | null {
  return CONTACT_FIELD_ALIASES[name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()] ?? null;
}

type ContactValues = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
};

function stringValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

// Keep every message here to one short line (about 32 characters or less):
// floating field errors (pop-up, callback form) have room for one line only.
function phoneError(value: string) {
  // `*` (not `+`) so a lone "+" falls through to the digit-count message below.
  if (!/^\+?[\d\s().-]*$/.test(value)) {
    return "Phone can only contain digits.";
  }

  const digits = value.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return "Phone number must be 7–15 digits.";
  }
  if (/^([\d])\1+$/.test(digits)) {
    return "Enter a valid phone number.";
  }

  return "";
}

export function validateContact(
  contact: ContactValues,
  options: { phoneRequired: boolean },
): FormFieldErrors {
  const errors: FormFieldErrors = {};
  const name = stringValue(contact.name);
  const email = stringValue(contact.email);
  const phone = stringValue(contact.phone);

  if (!name) {
    errors.name = "Enter your name.";
  } else if (!/^[\p{L}\p{M} .\u2019'-]+$/u.test(name)) {
    // e.g. "hp3456" or "John_1": has letters, but numbers/symbols aren't allowed
    errors.name = "Name can only contain letters.";
  } else if ((name.match(/\p{L}/gu)?.length ?? 0) < 2) {
    errors.name = "Name needs at least two letters.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!phone && options.phoneRequired) {
    errors.phone = "Enter a phone number.";
  } else if (phone) {
    const message = phoneError(phone);
    if (message) errors.phone = message;
  }

  return errors;
}

const POSITIVE_INTEGER_ANSWER_LABELS: Record<string, string> = {
  units: "Number of units",
  sites: "Number of sites",
  devices: "Number of devices",
  fortigates: "Number of FortiGates",
  logs_gb_per_day: "Logs per day (GB)",
  vm_count: "Number of VMs",
};

export function validateNumericAnswers(
  formKey: string,
  answers: readonly { key: string; label: string; value: unknown }[],
): FormFieldErrors {
  // The shared tabbed form, on vendor and service pages
  if (formKey !== "fortinet_tabbed_enquiry" && formKey !== "service_tabbed_enquiry") return {};

  const errors: FormFieldErrors = {};
  for (const answer of answers) {
    const label = POSITIVE_INTEGER_ANSWER_LABELS[answer.key];
    if (!label || answer.value === "" || answer.value === null) continue;
    if (typeof answer.value !== "string" && typeof answer.value !== "number") {
      errors[answer.key] = `${label} must be a positive whole number.`;
      continue;
    }
    const value = typeof answer.value === "number" ? answer.value : Number(answer.value.trim());
    if (!Number.isFinite(value)) {
      errors[answer.key] = `Enter a valid number for ${label.toLowerCase()}.`;
    } else if (value < 1) {
      errors[answer.key] = `${label} must be at least 1.`;
    } else if (!Number.isInteger(value)) {
      errors[answer.key] = `${label} must be a whole number.`;
    }
  }

  return errors;
}

export function validateNumberControls(form: HTMLFormElement): FormFieldErrors {
  const errors: FormFieldErrors = {};

  for (const element of Array.from(form.elements)) {
    if (typeof HTMLInputElement === "undefined" || !(element instanceof HTMLInputElement) || element.type !== "number" || !element.name) continue;
    const rawValue = element.value.trim();
    if (!rawValue) continue;

    const value = Number(rawValue);
    const label = element.labels?.[0]?.textContent?.trim() || element.name.replace(/[_-]+/g, " ");
    const min = element.min === "" ? undefined : Number(element.min);
    const max = element.max === "" ? undefined : Number(element.max);
    const step = element.step === "any" ? undefined : Number(element.step || 1);
    const stepBase = min ?? 0;

    if (!Number.isFinite(value)) {
      errors[element.name] = `Enter a valid number for ${label.toLowerCase()}.`;
    } else if (min !== undefined && value < min) {
      errors[element.name] = `${label} must be at least ${min}.`;
    } else if (max !== undefined && value > max) {
      errors[element.name] = `${label} must be no more than ${max}.`;
    } else if (step && Number.isFinite(step) && Math.abs((value - stepBase) / step - Math.round((value - stepBase) / step)) > 1e-9) {
      errors[element.name] = `${label} must use valid number increments.`;
    }
  }

  return errors;
}

export class FormValidationError extends Error {
  constructor(public readonly fieldErrors: FormFieldErrors) {
    super("Please correct the highlighted fields.");
    this.name = "FormValidationError";
  }
}

export function fieldErrorsFrom(error: unknown): FormFieldErrors {
  return error instanceof FormValidationError ? error.fieldErrors : {};
}

export function formErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}
