import type {
  CreateFormSubmissionInput,
  FormAnswer,
  FormCategory,
  FormContact,
  FormKey,
} from "@/app/types/formSubmission";
import {
  FORM_UPLOAD_MAX_BYTES,
  FORM_UPLOAD_MAX_FILES,
  FORM_UPLOAD_MAX_TOTAL_BYTES,
  requiredUploadsFor,
  uploadExtensionsFor,
} from "@/app/types/formSubmission";
import {
  FormValidationError,
  OPTIONAL_PHONE_FORM_KEYS,
  contactFieldForName,
  validateContact,
  validateNumberControls,
  validateNumericAnswers,
  type FormFieldErrors,
} from "@/app/lib/form-validation";
import { RECAPTCHA_HEADER, readRecaptchaToken } from "@/app/lib/recaptcha";

const API_URL = "/api/form-submissions";

// grecaptcharesponse: the token Google puts in the form, sent separately, not as an answer.
const INTERNAL_FIELDS = new Set(["page", "referralpageurl", "popup", "grecaptcharesponse"]);

function fieldLabel(name: string, control?: Element | null) {
  const associatedLabels = control && "labels" in control
    ? Array.from((control as HTMLInputElement).labels ?? [])
    : [];
  const nestedLabel = control?.closest("label");
  const label = associatedLabels[0] ?? nestedLabel;
  const visibleText = label?.textContent?.replace(/\s+/g, " ").trim();
  if (visibleText) return visibleText.replace(/\s*\*\s*$/, "");

  const fieldName = name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim();
  return fieldName.charAt(0).toUpperCase() + fieldName.slice(1);
}

function normalizeContact(values: Record<string, string[]>, form: HTMLFormElement) {
  const contact: FormContact = { name: "", email: "", phone: "", company: "" };
  const answers: FormAnswer[] = [];

  for (const [name, valuesForField] of Object.entries(values)) {
    const controls = Array.from(form.elements).filter(
      (element) => "name" in element && element.name === name,
    );
    const hasCheckboxes = controls.some(
      (element) => "type" in element && element.type === "checkbox",
    );
    const value = hasCheckboxes || valuesForField.length > 1 ? valuesForField : valuesForField[0] ?? "";
    const contactKey = contactFieldForName(name);
    const normalizedName = name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

    if (contactKey) {
      contact[contactKey] = Array.isArray(value) ? value[0] ?? "" : value;
      continue;
    }
    if (INTERNAL_FIELDS.has(normalizedName) || value === "") continue;

    const control = controls.find((element) => "checked" in element && element.checked) ?? controls[0] ?? null;

    answers.push({ key: name, label: fieldLabel(name, control), value });
  }

  return { contact, answers };
}

/** A file picked in a form, with the field it came from. */
export type FormUpload = { field: string; label: string; file: File };

function validateUploads(uploads: FormUpload[], formKey: FormKey): FormFieldErrors {
  const errors: FormFieldErrors = {};
  for (const { field, message } of requiredUploadsFor(formKey)) {
    if (!uploads.some((upload) => upload.field === field)) errors[field] = message;
  }
  if (Object.keys(errors).length > 0) return errors;
  const extensions = uploadExtensionsFor(formKey);
  if (uploads.length > FORM_UPLOAD_MAX_FILES) {
    errors[uploads[0].field] = `Attach up to ${FORM_UPLOAD_MAX_FILES} files.`;
    return errors;
  }
  for (const { field, file } of uploads) {
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!extensions.includes(extension)) {
      errors[field] = `Upload a ${extensions.map((item) => item.toUpperCase()).join(", ")} file.`;
    } else if (file.size > FORM_UPLOAD_MAX_BYTES) {
      errors[field] = `Files must be ${FORM_UPLOAD_MAX_BYTES / (1024 * 1024)} MB or smaller.`;
    }
  }
  const total = uploads.reduce((sum, { file }) => sum + file.size, 0);
  if (Object.keys(errors).length === 0 && total > FORM_UPLOAD_MAX_TOTAL_BYTES) {
    errors[uploads[uploads.length - 1].field] =
      `Attached files must be ${FORM_UPLOAD_MAX_TOTAL_BYTES / (1024 * 1024)} MB or smaller in total.`;
  }
  return errors;
}

export async function submitFormElement(
  form: HTMLFormElement,
  metadata: { category: FormCategory; formKey: FormKey },
) {
  const grouped: Record<string, string[]> = {};
  const uploads: FormUpload[] = [];
  for (const [key, value] of new FormData(form).entries()) {
    if (typeof value !== "string") {
      // Empty file inputs still submit a nameless 0-byte File; skip those.
      if (value.size > 0 || value.name) {
        uploads.push({ field: key, label: fieldLabel(key, form.elements.namedItem(key) as Element | null), file: value });
      }
      continue;
    }
    (grouped[key] ??= []).push(value);
  }

  const { contact, answers } = normalizeContact(grouped, form);
  const fieldErrors = {
    ...validateContact(contact, {
      phoneRequired: !OPTIONAL_PHONE_FORM_KEYS.has(metadata.formKey),
    }),
    ...validateNumberControls(form),
    ...validateUploads(uploads, metadata.formKey),
  };
  if (Object.keys(fieldErrors).length > 0) throw new FormValidationError(fieldErrors);

  const result = await submitFormSubmission({
    ...metadata,
    pageUrl: window.location.href,
    contact,
    answers,
  }, uploads, form);
  // Empty the fields, so the browser does not refill them when the visitor comes back.
  form.reset();
  return result;
}

/**
 * Sends the visitor to the thank-you page. If they press Back, the browser may
 * show this page exactly as they left it (back/forward cache), with the form still
 * filled in and the button still "Submitting". Reloading it then starts every form fresh.
 */
function goToThankYouPage() {
  window.addEventListener(
    "pageshow",
    (event) => {
      if (event.persisted) window.location.reload();
    },
    { once: true },
  );
  window.location.assign("/thank-you");
}

export async function submitFormSubmission(
  payload: CreateFormSubmissionInput,
  uploads: FormUpload[] = [],
  /** The form holding the reCAPTCHA checkbox. */
  form?: HTMLFormElement | null,
) {
  const fieldErrors = {
    ...validateContact(payload.contact ?? {}, {
      phoneRequired: !OPTIONAL_PHONE_FORM_KEYS.has(payload.formKey),
    }),
    ...validateNumericAnswers(payload.formKey, payload.answers ?? []),
    ...validateUploads(uploads, payload.formKey),
  };
  if (Object.keys(fieldErrors).length > 0) throw new FormValidationError(fieldErrors);

  const body = { ...payload, pageUrl: window.location.href };
  // Null while reCAPTCHA is not configured; the server then does not ask for one.
  const recaptcha = await readRecaptchaToken(form);
  const recaptchaHeaders: Record<string, string> = recaptcha ? { [RECAPTCHA_HEADER]: recaptcha.token } : {};
  let response: Response;
  try {
    if (uploads.length > 0) {
      // Files go as multipart: the JSON payload in "payload", each file in "files",
      // and payload.files describing which field each file (by position) came from.
      const multipart = new FormData();
      multipart.append(
        "payload",
        JSON.stringify({ ...body, files: uploads.map(({ field, label }) => ({ field, label })) }),
      );
      for (const { file } of uploads) multipart.append("files", file);
      response = await fetch(API_URL, { method: "POST", headers: recaptchaHeaders, body: multipart });
    } else {
      response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...recaptchaHeaders },
        body: JSON.stringify(body),
      });
    }
  } finally {
    // The token is now used up: a retry needs a fresh tick.
    recaptcha?.reset();
  }

  if (!response.ok) {
    const result = await response.json().catch(() => null);
    const fieldErrors: FormFieldErrors = {};
    if (Array.isArray(result?.errors)) {
      for (const error of result.errors as { field?: unknown; message?: unknown }[]) {
        if (
          typeof error.field === "string" && error.field.length <= 100 &&
          typeof error.message === "string"
        ) {
          fieldErrors[error.field] = error.message;
        }
      }
    }
    if (Object.keys(fieldErrors).length > 0) throw new FormValidationError(fieldErrors);
    throw new Error(result?.message || "Unable to submit this form");
  }

  const result = await response.json();
  goToThankYouPage();
  return result;
}
