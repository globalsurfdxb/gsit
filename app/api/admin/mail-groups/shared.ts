import { FORM_KEY_CATEGORIES } from "@/app/types/formSubmission";
import { cleanEmailList } from "@/app/lib/mail/notify";

export type MailGroupInput = {
  name: string;
  enabled: boolean;
  to: string[];
  cc: string[];
  bcc: string[];
  formKeys: string[];
};

/** Checks an admin-sent group. Returns the cleaned group or an error message. */
export function parseGroup(body: unknown, isDefault: boolean): MailGroupInput | string {
  const input = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const name = String(input.name ?? "").trim().slice(0, 80);
  if (!isDefault && !name) return "Give the group a name";

  const to = cleanEmailList(input.to);
  const cc = cleanEmailList(input.cc);
  const bcc = cleanEmailList(input.bcc);
  if (!to) return "One of the To addresses is not a valid email";
  if (!cc) return "One of the CC addresses is not a valid email";
  if (!bcc) return "One of the BCC addresses is not a valid email";

  const enabled = input.enabled !== false;
  if (enabled && to.length === 0) return "Add at least one To address, or switch the group off";

  const known = new Set(Object.keys(FORM_KEY_CATEGORIES));
  const formKeys = isDefault
    ? []
    : [...new Set((Array.isArray(input.formKeys) ? input.formKeys : []).map(String))].filter((key) => known.has(key));

  return { name: isDefault ? name || "Default" : name, enabled, to, cc, bcc, formKeys };
}
