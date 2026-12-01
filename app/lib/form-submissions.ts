import type {
  CreateFormSubmissionInput,
  FormAnswer,
  FormCategory,
  FormContact,
  FormKey,
} from "@/app/types/formSubmission";

const API_URL = "/api/form-submissions";

const CONTACT_KEYS: Record<string, keyof FormContact> = {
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

const INTERNAL_FIELDS = new Set(["page", "referralpageurl", "popup"]);

function normalizedKey(value: string) {
  return value.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
}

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
    const key = normalizedKey(name);
    const contactKey = CONTACT_KEYS[key];

    if (contactKey) {
      contact[contactKey] = Array.isArray(value) ? value[0] ?? "" : value;
      continue;
    }
    if (INTERNAL_FIELDS.has(key) || value === "") continue;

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
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, pageUrl: window.location.href }),
  });

  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new Error(result?.message ?? "Unable to submit this form");
  }

  return response.json();
}
