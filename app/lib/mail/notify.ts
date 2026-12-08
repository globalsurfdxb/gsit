import { Resend } from "resend";
import { connectDB } from "@/lib/db/connect";
import MailGroup, { type MailGroupDoc } from "@/app/models/MailGroup";
import { buildEmail, type MailableSubmission } from "./template";

const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

export function isEmail(value: string) {
  return EMAIL_PATTERN.test(value) && value.length <= 254;
}

/** Trims, lowercases, drops blanks and duplicates. Returns null if any address is invalid. */
export function cleanEmailList(value: unknown, max = 20): string[] | null {
  if (!Array.isArray(value)) return [];
  const list = [...new Set(value.map((item) => String(item ?? "").trim().toLowerCase()).filter(Boolean))];
  if (list.length > max || !list.every(isEmail)) return null;
  return list;
}

/** The default group, created empty on first use so the admin always sees it. */
export async function ensureDefaultGroup() {
  await connectDB();
  return MailGroup.findOneAndUpdate(
    { isDefault: true },
    { $setOnInsert: { name: "Default", isDefault: true, enabled: true, to: [], cc: [], bcc: [], formKeys: [] } },
    { new: true, upsert: true },
  );
}

/** The group that handles a form: the one listing it, else the default group. */
export async function groupForForm(formKey: string) {
  await connectDB();
  const listed = await MailGroup.findOne({ formKeys: formKey, isDefault: false }).lean<MailGroupDoc>();
  return listed ?? (await MailGroup.findOne({ isDefault: true }).lean<MailGroupDoc>());
}

function mailConfig() {
  const apiKey = process.env.RESEND_API_KEY_GS;
  const from = process.env.MAIL_FROM_GS || "GS IT Website <onboarding@resend.dev>";
  return apiKey ? { resend: new Resend(apiKey), from } : null;
}

type Recipients = Pick<MailGroupDoc, "to" | "cc" | "bcc">;

async function send(recipients: Recipients, submission: MailableSubmission, adminUrl?: string, subjectPrefix = "") {
  const config = mailConfig();
  if (!config) throw new Error("RESEND_API_KEY is not set");
  const { subject, html, text } = buildEmail(submission, adminUrl);
  const replyTo = isEmail(submission.contact.email) ? submission.contact.email : undefined;
  const { data, error } = await config.resend.emails.send({
    from: config.from,
    to: recipients.to,
    cc: recipients.cc.length ? recipients.cc : undefined,
    bcc: recipients.bcc.length ? recipients.bcc : undefined,
    replyTo,
    subject: subjectPrefix + subject,
    html,
    text,
  });
  if (error) throw new Error(error.message);
  return data?.id;
}

/**
 * Emails a new submission to its form's group. Never throws: a mail problem must not
 * affect the visitor, so failures are only logged.
 */
export async function notifySubmission(submission: MailableSubmission, adminUrl?: string) {
  try {
    const group = await groupForForm(submission.formKey);
    if (!group || !group.enabled || group.to.length === 0) return;
    await send(group, submission, adminUrl);
  } catch (error) {
    console.error("Form notification email failed", error);
  }
}

/** Sends a sample submission to a group's addresses, for the admin "Send test" button. */
export async function sendTestEmail(recipients: Recipients) {
  return send(
    recipients,
    {
      formKey: "cabling_enquiry",
      pageUrl: "https://example.com/structured-cabling",
      contact: { name: "Test Visitor", email: "test.visitor@example.com", phone: "+971 50 000 0000", company: "Test Company LLC" },
      answers: [
        { key: "service", label: "Service needed", value: "Office fit-out cabling" },
        { key: "points", label: "Number of points", value: 48 },
        { key: "location", label: "Location", value: "Business Bay, Dubai" },
        {
          key: "message",
          label: "Message",
          value: "This is a test email from the admin Mail Groups page.\nIf you can read this, the group is set up correctly.",
        },
      ],
      attachments: [
        { field: "floorPlan", label: "Floor plan", name: "office-floor-plan.pdf", size: 820000, type: "application/pdf", path: "", url: "https://example.com/floor-plan.pdf" },
      ],
    },
    undefined,
    "[TEST] ",
  );
}
