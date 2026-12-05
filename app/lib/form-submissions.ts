import type {
  CreateFormSubmissionInput,
  FormAnswer,
  FormCategory,
  FormContact,
  FormKey,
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

const API_URL = "/api/form-submissions";

const INTERNAL_FIELDS = new Set(["page", "referralpageurl", "popup"]);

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

export async function submitFormElement(
  form: HTMLFormElement,
  metadata: { category: FormCategory; formKey: FormKey },
) {
  const grouped: Record<string, string[]> = {};
  for (const [key, value] of new FormData(form).entries()) {
    if (typeof value !== "string") continue;
    (grouped[key] ??= []).push(value);
  }

  const { contact, answers } = normalizeContact(grouped, form);
  const fieldErrors = {
    ...validateContact(contact, {
      phoneRequired: !OPTIONAL_PHONE_FORM_KEYS.has(metadata.formKey),
    }),
    ...validateNumberControls(form),
  };
  if (Object.keys(fieldErrors).length > 0) throw new FormValidationError(fieldErrors);

  return submitFormSubmission({
    ...metadata,
    pageUrl: window.location.href,
    contact,
    answers,
  });
}

export async function submitFormSubmission(
  payload: CreateFormSubmissionInput,
) {
  const fieldErrors = {
    ...validateContact(payload.contact ?? {}, {
      phoneRequired: !OPTIONAL_PHONE_FORM_KEYS.has(payload.formKey),
    }),
    ...validateNumericAnswers(payload.formKey, payload.answers ?? []),
  };
  if (Object.keys(fieldErrors).length > 0) throw new FormValidationError(fieldErrors);

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, pageUrl: window.location.href }),
  });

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
  window.location.assign("/thank-you");
  return result;
}
