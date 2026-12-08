import { NextRequest, NextResponse, after } from "next/server";
import { notifySubmission } from "@/app/lib/mail/notify";
import { connectDB } from "@/lib/db/connect";
import FormSubmission from "@/app/models/FormSubmission";
import {
  FORM_KEY_CATEGORIES,
  FORM_UPLOAD_EXTENSIONS,
  FORM_UPLOAD_MAX_BYTES,
  FORM_UPLOAD_MAX_FILES,
  FORM_UPLOAD_MAX_TOTAL_BYTES,
  type CreateFormSubmissionInput,
  type FormAnswer,
  type FormAttachment,
} from "@/app/types/formSubmission";
import { OPTIONAL_PHONE_FORM_KEYS, validateContact, validateNumericAnswers } from "@/app/lib/form-validation";
import { deleteDropboxFile, uploadPrivateToDropbox } from "@/lib/utils/connectDropbox";
import { getPublicDropboxLink } from "@/app/lib/form-attachments";
import { fileMatchesExtension } from "@/app/lib/file-signature";
import { clientIp, hitRateLimit, tooManyRequests } from "@/app/lib/rate-limit";
import { RECAPTCHA_HEADER } from "@/app/lib/recaptcha";
import { verifyRecaptcha } from "@/app/lib/recaptcha-server";

// Generous limits per visitor IP: real enquiries never reach them, bots do.
const FORM_LIMIT = 12;
const FORM_WINDOW_MS = 10 * 60 * 1000;
const UPLOAD_LIMIT = 10;
const UPLOAD_WINDOW_MS = 60 * 60 * 1000;

// Largest request accepted, checked before the body is read: the files plus room
// for the form answers and multipart overhead. Without files, answers only.
const MAX_MULTIPART_BYTES = FORM_UPLOAD_MAX_TOTAL_BYTES + 512 * 1024;
const MAX_JSON_BYTES = 1024 * 1024;

type UploadInput = { field: string; label: string; file: File };
type RequestBody = Partial<CreateFormSubmissionInput> & { files?: unknown };

/** Reads a JSON body, or a multipart body with the JSON in "payload" and files in "files". */
async function readBody(request: NextRequest): Promise<{ body: RequestBody; uploads: UploadInput[] } | null> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("multipart/form-data")) {
    return { body: (await request.json()) as RequestBody, uploads: [] };
  }

  const form = await request.formData();
  const rawPayload = form.get("payload");
  if (typeof rawPayload !== "string") return null;
  const body = JSON.parse(rawPayload) as RequestBody;
  const files = form.getAll("files").filter((item): item is File => typeof item !== "string");
  const meta = Array.isArray(body.files) ? body.files : [];
  if (files.length !== meta.length) return null;

  const uploads: UploadInput[] = [];
  for (const [index, file] of files.entries()) {
    const item = meta[index] as { field?: unknown; label?: unknown } | null;
    const field = cleanString(item?.field, 100);
    if (!field) return null;
    uploads.push({ field, label: cleanString(item?.label, 200) || field, file });
  }
  return { body, uploads };
}

async function uploadErrors(uploads: UploadInput[]) {
  const errors: Record<string, string> = {};
  if (uploads.length > FORM_UPLOAD_MAX_FILES) {
    errors[uploads[0].field] = `Attach up to ${FORM_UPLOAD_MAX_FILES} files.`;
    return errors;
  }
  for (const { field, file } of uploads) {
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!(FORM_UPLOAD_EXTENSIONS as readonly string[]).includes(extension)) {
      errors[field] = `Upload a ${FORM_UPLOAD_EXTENSIONS.map((item) => item.toUpperCase()).join(", ")} file.`;
    } else if (file.size === 0 || file.size > FORM_UPLOAD_MAX_BYTES) {
      errors[field] = `Files must be ${FORM_UPLOAD_MAX_BYTES / (1024 * 1024)} MB or smaller.`;
    } else if (!(await fileMatchesExtension(file, extension))) {
      errors[field] = `This file does not look like a real ${extension.toUpperCase()} file. Please save or export it again and re-upload.`;
    }
  }
  const total = uploads.reduce((sum, { file }) => sum + file.size, 0);
  if (Object.keys(errors).length === 0 && total > FORM_UPLOAD_MAX_TOTAL_BYTES) {
    errors[uploads[uploads.length - 1].field] =
      `Attached files must be ${FORM_UPLOAD_MAX_TOTAL_BYTES / (1024 * 1024)} MB or smaller in total.`;
  }
  return errors;
}

function safeFileName(name: string) {
  const cleaned = name.replace(/\s+/g, "-").replace(/[^a-z0-9.-]/gi, "").replace(/^[.-]+/, "");
  return cleaned.slice(-120) || "file";
}

function cleanString(value: unknown, maxLength = 500) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isAnswer(value: unknown): value is FormAnswer {
  if (!value || typeof value !== "object") return false;
  const answer = value as Partial<FormAnswer>;
  const answerValue = answer.value;
  const validValue =
    typeof answerValue === "string" ||
    typeof answerValue === "number" ||
    typeof answerValue === "boolean" ||
    answerValue === null ||
    (Array.isArray(answerValue) && answerValue.every((item) => typeof item === "string"));

  return (
    typeof answer.key === "string" && answer.key.length <= 100 &&
    typeof answer.label === "string" && answer.label.length <= 200 &&
    validValue
  );
}

export async function POST(request: NextRequest) {
  try {
    // Checked before the body is read, so a flood is turned away cheaply.
    const ip = clientIp(request);
    const formLimit = await hitRateLimit(`form:${ip}`, FORM_LIMIT, FORM_WINDOW_MS);
    if (!formLimit.allowed) {
      return tooManyRequests(
        (wait) => `You have sent several forms in a short time. Please try again in ${wait}.`,
        formLimit.retryAfterSeconds,
      );
    }
    // Turn away oversized requests from their declared size, before reading them.
    const isMultipart = (request.headers.get("content-type") ?? "").includes("multipart/form-data");
    const declaredSize = Number(request.headers.get("content-length") ?? 0);
    if (declaredSize > (isMultipart ? MAX_MULTIPART_BYTES : MAX_JSON_BYTES)) {
      return NextResponse.json(
        {
          message: isMultipart
            ? `Attached files must be ${FORM_UPLOAD_MAX_TOTAL_BYTES / (1024 * 1024)} MB or smaller in total.`
            : "This form is too large to send.",
        },
        { status: 413 },
      );
    }

    // The token comes in a header, so a bot is turned away before its body or files are read.
    const recaptcha = await verifyRecaptcha(request.headers.get(RECAPTCHA_HEADER), ip);
    if (!recaptcha.ok) {
      return NextResponse.json({ message: recaptcha.message }, { status: recaptcha.status });
    }

    // The site only sends multipart when files are attached.
    if (isMultipart) {
      const uploadLimit = await hitRateLimit(`form-upload:${ip}`, UPLOAD_LIMIT, UPLOAD_WINDOW_MS);
      if (!uploadLimit.allowed) {
        return tooManyRequests(
          (wait) => `You have uploaded several files recently. Please try again in ${wait}, or send the form without the file.`,
          uploadLimit.retryAfterSeconds,
        );
      }
    }

    const parsed = await readBody(request);
    if (!parsed) {
      return NextResponse.json({ message: "Invalid form upload" }, { status: 400 });
    }
    const { body, uploads } = parsed;
    const formKey = cleanString(body.formKey, 80) as keyof typeof FORM_KEY_CATEGORIES;
    const expectedCategory = FORM_KEY_CATEGORIES[formKey];
    const pageUrl = cleanString(body.pageUrl, 2048);

    if (!expectedCategory || body.category !== expectedCategory) {
      return NextResponse.json({ message: "Unknown form or category" }, { status: 400 });
    }

    try {
      const parsedUrl = new URL(pageUrl);
      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") throw new Error();
    } catch {
      return NextResponse.json({ message: "A valid page URL is required" }, { status: 400 });
    }

    const contactInput = body.contact && typeof body.contact === "object" ? body.contact : {};
    const contact = {
      name: cleanString(contactInput.name, 160),
      email: cleanString(contactInput.email, 254).toLowerCase(),
      phone: cleanString(contactInput.phone, 80),
      company: cleanString(contactInput.company, 200),
    };

    const contactErrors = validateContact(contact, {
      phoneRequired: !OPTIONAL_PHONE_FORM_KEYS.has(formKey),
    });
    if (Object.keys(contactErrors).length > 0) {
      return NextResponse.json(
        {
          message: "Please correct your contact details.",
          errors: Object.entries(contactErrors).map(([field, message]) => ({ field, message })),
        },
        { status: 400 },
      );
    }

    const answers = Array.isArray(body.answers) ? body.answers : [];
    if (answers.length > 100 || !answers.every(isAnswer)) {
      return NextResponse.json({ message: "Invalid form answers" }, { status: 400 });
    }

    const answerErrors = validateNumericAnswers(formKey, answers);
    if (Object.keys(answerErrors).length > 0) {
      return NextResponse.json(
        {
          message: "Please correct the highlighted fields.",
          errors: Object.entries(answerErrors).map(([field, message]) => ({ field, message })),
        },
        { status: 400 },
      );
    }

    const fileErrors = await uploadErrors(uploads);
    if (Object.keys(fileErrors).length > 0) {
      return NextResponse.json(
        {
          message: "Please check the attached file.",
          errors: Object.entries(fileErrors).map(([field, message]) => ({ field, message })),
        },
        { status: 400 },
      );
    }

    // Upload before saving, so a saved enquiry never points at a missing file.
    const attachments: FormAttachment[] = [];
    if (uploads.length > 0) {
      const month = new Date().toISOString().slice(0, 7);
      try {
        for (const { field, label, file } of uploads) {
          const path = await uploadPrivateToDropbox(
            file,
            `/form-uploads/${month}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${safeFileName(file.name)}`,
          );
          let url: string;
          try {
            url = await getPublicDropboxLink(path);
          } catch (error) {
            await deleteDropboxFile(path).catch(() => {});
            throw error;
          }
          attachments.push({
            url,
            field,
            label,
            name: cleanString(file.name, 255),
            size: file.size,
            type: cleanString(file.type, 100),
            path,
          });
        }
      } catch (error) {
        console.error("Form file upload failed", error);
        await Promise.allSettled(attachments.map((item) => deleteDropboxFile(item.path)));
        return NextResponse.json(
          {
            message: "We could not upload your file.",
            errors: [{
              field: uploads[attachments.length]?.field ?? uploads[0].field,
              message: "We could not upload this file. Please try again, or send the form without it.",
            }],
          },
          { status: 502 },
        );
      }
    }

    const payload = {
      category: expectedCategory,
      formKey,
      pageUrl,
      contact,
      answers: answers.map((answer) => ({
        key: cleanString(answer.key, 100),
        label: cleanString(answer.label, 200),
        value: Array.isArray(answer.value)
          ? answer.value.map((item) => cleanString(item, 5000))
          : typeof answer.value === "string"
            ? cleanString(answer.value, 5000)
            : answer.value,
      })),
      attachments,
    };

    await connectDB();
    let submission;
    try {
      submission = await FormSubmission.create(payload);
    } catch (error) {
      await Promise.allSettled(attachments.map((item) => deleteDropboxFile(item.path)));
      throw error;
    }
    // Email the form's mail group once the visitor has their answer; a mail failure is only logged.
    const adminUrl = `${new URL(request.url).origin}/admin/form-submissions`;
    after(() => notifySubmission(payload, adminUrl));
    return NextResponse.json(
      { message: "Form submitted successfully", id: submission._id },
      { status: 201 },
    );
  } catch (error) {
    console.error("Form submission failed", error);
    return NextResponse.json({ message: "Unable to submit this form" }, { status: 500 });
  }
}
