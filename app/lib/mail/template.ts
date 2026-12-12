import type { FormCategory, FormSubmission } from "@/app/types/formSubmission";
import { FORM_KEY_CATEGORIES } from "@/app/types/formSubmission";
import { describeSubmission, pagePath } from "@/app/lib/form-registry";

/**
 * The notification email sent to a mail group. Email clients ignore <style> blocks and
 * most modern CSS, so the layout uses tables with inline styles only.
 */

export type MailableSubmission = Pick<FormSubmission, "formKey" | "pageUrl" | "contact" | "answers" | "attachments">;

// Site theme (app/globals.css).
const PRIMARY = "#114A9F";
const PRIMARY_DARK = "#0B3474";
const PAGE_BG = "#F5F9FC";
const TEXT = "#1A1A1A";
const MUTED = "#525252";
const SOFT = "#8F8F8F";
const BORDER = "#E3E8EF";
const FONT = `'DM Sans', 'Segoe UI', Helvetica, Arial, sans-serif`;

const CATEGORY_LABELS: Record<FormCategory, string> = {
  general_enquiry: "General enquiry",
  product_enquiry: "Product enquiry",
  callback_request: "Callback request",
  demo_request: "Demo request",
  consultation_request: "Consultation request",
  job_application: "Job application",
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Escapes and keeps line breaks, for free text. */
const multiline = (value: string) => escapeHtml(value).replace(/\r?\n/g, "<br>");

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

function sectionTitle(text: string) {
  return `<tr><td style="padding:28px 32px 10px;font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${PRIMARY}">${escapeHtml(text)}</td></tr>`;
}

function button(href: string, label: string, filled: boolean) {
  const style = filled
    ? `background:${PRIMARY};color:#ffffff;border:1px solid ${PRIMARY}`
    : `background:#ffffff;color:${PRIMARY};border:1px solid ${PRIMARY}`;
  return `<a href="${escapeHtml(href)}" style="${style};display:inline-block;padding:10px 18px;border-radius:999px;font-family:${FONT};font-size:14px;font-weight:600;text-decoration:none;margin:0 8px 8px 0">${escapeHtml(label)}</a>`;
}

/** Rows of label / value, in a bordered card. */
function detailsCard(rows: [string, string][]) {
  const body = rows
    .map(
      ([label, value], index) => `<tr>
  <td valign="top" style="padding:12px 16px;width:38%;font-family:${FONT};font-size:13px;color:${MUTED};${index ? `border-top:1px solid ${BORDER};` : ""}">${escapeHtml(label)}</td>
  <td valign="top" style="padding:12px 16px;font-family:${FONT};font-size:14px;font-weight:500;color:${TEXT};${index ? `border-top:1px solid ${BORDER};` : ""}">${multiline(value)}</td>
</tr>`,
    )
    .join("");
  return `<tr><td style="padding:0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${BORDER};border-radius:12px;border-collapse:separate">${body}</table></td></tr>`;
}

export function buildEmail(submission: MailableSubmission, adminUrl?: string, submittedAt = new Date()) {
  const view = describeSubmission(submission);
  // "IT AMC callback (top of page)" → "IT AMC callback": where the form sits on the page means nothing to the reader.
  const title = view.title.replace(/\s*\((?:top|end|bottom) of (?:the )?page\)/gi, "").trim();
  const { contact } = submission;
  const category = CATEGORY_LABELS[FORM_KEY_CATEGORIES[submission.formKey as keyof typeof FORM_KEY_CATEGORIES]] ?? "Website form";
  const when = submittedAt.toLocaleString("en-GB", {
    timeZone: "Asia/Dubai",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const displayName = contact.name || contact.email || "A website visitor";
  const logoUrl = process.env.MAIL_LOGO_URL;

  const answers: [string, string][] = [
    ...(view.variant ? [["Enquiry type", view.variant.title] as [string, string]] : []),
    ...view.summary.map((item) => [item.label, item.value] as [string, string]),
    ...view.details.map((item) => [item.label, item.value] as [string, string]),
  ].filter(([, value]) => value && value !== "—");

  const contactRows: [string, string][] = (
    [
      ["Name", contact.name],
      ["Email", contact.email],
      ["Phone", contact.phone],
      ["Company", contact.company],
    ] as [string, string][]
  ).filter(([, value]) => value);

  const phoneHref = contact.phone ? `tel:${contact.phone.replace(/[^\d+]/g, "")}` : "";
  const quickActions = [
    contact.email ? button(`mailto:${contact.email}`, "Reply by email", true) : "",
    phoneHref ? button(phoneHref, `Call ${contact.phone}`, false) : "",
  ].join("");

  const attachments = (submission.attachments ?? [])
    .map((file) => {
      const name = `${escapeHtml(file.name)} <span style="color:${SOFT};font-weight:400">· ${formatSize(file.size)}</span>`;
      return `<tr><td style="padding:0 32px 8px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAGE_BG};border-radius:10px">
    <tr>
      <td style="padding:12px 16px;font-family:${FONT};font-size:13px;color:${MUTED}">${escapeHtml(file.label)}<br><span style="font-size:14px;font-weight:600;color:${TEXT}">${name}</span></td>
      <td align="right" style="padding:12px 16px;font-family:${FONT};font-size:13px;white-space:nowrap">${
        file.url
          ? `<a href="${escapeHtml(file.url)}" style="color:${PRIMARY};font-weight:600;text-decoration:none">Download &rarr;</a>`
          : `<span style="color:${SOFT}">Open in admin</span>`
      }</td>
    </tr>
  </table>
</td></tr>`;
    })
    .join("");

  const logo = logoUrl
    ? `<img src="${escapeHtml(logoUrl)}" alt="GS IT" height="32" style="display:block;height:32px;border:0">`
    : `<span style="font-family:${FONT};font-size:22px;font-weight:700;letter-spacing:0.5px;color:#ffffff">GS<span style="color:#7FB2FF">.</span>IT</span>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:${PAGE_BG};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(`${displayName} sent the ${title} form`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAGE_BG}">
<tr><td align="center" style="padding:32px 12px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(17,74,159,0.08)">

    <tr><td style="background:${PRIMARY};background-image:linear-gradient(135deg,${PRIMARY} 0%,${PRIMARY_DARK} 100%);padding:28px 32px 32px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td>${logo}</td>
          <td align="right"><span style="display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,0.16);font-family:${FONT};font-size:12px;font-weight:600;color:#ffffff">${escapeHtml(category)}</span></td>
        </tr>
      </table>
      <div style="padding-top:28px;font-family:${FONT};font-size:13px;color:#C9DBF7">New form submission</div>
      <div style="padding-top:6px;font-family:${FONT};font-size:24px;line-height:1.3;font-weight:700;color:#ffffff">${escapeHtml(title)}</div>
      <div style="padding-top:8px;font-family:${FONT};font-size:13px;color:#C9DBF7">${escapeHtml(when)}</div>
    </td></tr>

    <tr><td style="padding:28px 32px 0">
      <div style="font-family:${FONT};font-size:16px;line-height:1.5;color:${TEXT}"><strong>${escapeHtml(displayName)}</strong>${contact.company ? ` from <strong>${escapeHtml(contact.company)}</strong>` : ""} has sent an enquiry.</div>
      ${quickActions ? `<div style="padding-top:16px">${quickActions}</div>` : ""}
    </td></tr>

    ${contactRows.length ? sectionTitle("Contact details") + detailsCard(contactRows) : ""}

    ${view.message ? `${sectionTitle(view.message.label)}
    <tr><td style="padding:0 32px">
      <div style="background:${PAGE_BG};border-left:4px solid ${PRIMARY};border-radius:8px;padding:16px 18px;font-family:${FONT};font-size:15px;line-height:1.6;color:${TEXT}">${multiline(view.message.value)}</div>
    </td></tr>` : ""}

    ${answers.length ? sectionTitle("Enquiry details") + detailsCard(answers) : ""}

    ${attachments ? sectionTitle("Attachments") + attachments : ""}

    <tr><td style="padding:28px 32px 32px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${BORDER}">
        <tr><td style="padding-top:20px;font-family:${FONT};font-size:13px;color:${MUTED}">
          Sent from <a href="${escapeHtml(submission.pageUrl)}" style="color:${PRIMARY};text-decoration:none;font-weight:600">${escapeHtml(pagePath(submission.pageUrl))}</a>
        </td>
        ${adminUrl ? `<td align="right" style="padding-top:20px">${button(adminUrl, "Open in admin", true).replace("margin:0 8px 8px 0", "margin:0")}</td>` : ""}
        </tr>
      </table>
    </td></tr>
  </table>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
    <tr><td align="center" style="padding:20px 24px;font-family:${FONT};font-size:12px;line-height:1.6;color:${SOFT}">
      You get this email because you are in a mail group for this form on the GS IT website.<br>
      Press Reply to answer ${escapeHtml(displayName)} directly.
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    `New form submission: ${title}`,
    `${category} · ${when}`,
    "",
    "CONTACT",
    ...contactRows.map(([label, value]) => `${label}: ${value}`),
    ...(view.message ? ["", view.message.label.toUpperCase(), view.message.value] : []),
    ...(answers.length ? ["", "ENQUIRY DETAILS", ...answers.map(([label, value]) => `${label}: ${value}`)] : []),
    ...(submission.attachments?.length
      ? ["", "ATTACHMENTS", ...submission.attachments.map((file) => `${file.label}: ${file.name}${file.url ? ` ${file.url}` : ""}`)]
      : []),
    "",
    `Page: ${submission.pageUrl}`,
    ...(adminUrl ? [`Open in admin: ${adminUrl}`] : []),
  ].join("\n");

  const subject = `New ${title}: ${displayName}`.slice(0, 200);
  return { subject, html, text };
}
