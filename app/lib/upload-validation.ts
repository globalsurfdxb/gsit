import {
  FORM_UPLOAD_MAX_BYTES,
  FORM_UPLOAD_MAX_FILES,
  FORM_UPLOAD_MAX_TOTAL_BYTES,
  requiredUploadsFor,
  uploadExtensionsFor,
} from "@/app/types/formSubmission";
import { fileMatchesExtension } from "@/app/lib/file-signature";

// One check for a visitor's file, run in the browser (as soon as a file is picked,
// and again on submit) and in the API. Safe on both sides: it only reads the file's
// name, size and first bytes.

/** "CV.Final.PDF" -> "pdf" */
export const fileExtension = (name: string) => (name.includes(".") ? name.split(".").pop()!.toLowerCase() : "");

/** ["pdf", "doc", "docx"] -> "PDF, DOC or DOCX" */
function listTypes(extensions: readonly string[]) {
  const upper = extensions.map((extension) => extension.toUpperCase());
  return upper.length > 1 ? `${upper.slice(0, -1).join(", ")} or ${upper[upper.length - 1]}` : upper[0] ?? "";
}

/** Why this file cannot be sent with this form, or null when it can. */
export async function uploadFileError(file: File, formKey: string): Promise<string | null> {
  const extensions = uploadExtensionsFor(formKey);
  const extension = fileExtension(file.name);
  if (!extensions.includes(extension)) return `Upload a ${listTypes(extensions)} file.`;
  if (file.size === 0) return "This file is empty. Please choose another file.";
  if (file.size > FORM_UPLOAD_MAX_BYTES) return `Files must be ${FORM_UPLOAD_MAX_BYTES / (1024 * 1024)} MB or smaller.`;
  // A renamed file (e.g. a .exe or .zip called cv.pdf) is caught by its first bytes.
  if (!(await fileMatchesExtension(file, extension))) {
    return `This file does not look like a real ${extension.toUpperCase()} file. Please save or export it again and re-upload.`;
  }
  return null;
}

/**
 * Errors by field for all files of one submission: required files present, file
 * count, each file (see uploadFileError) and the total size. Empty when all is well.
 */
export async function uploadErrors(uploads: { field: string; file: File }[], formKey: string) {
  const errors: Record<string, string> = {};
  for (const { field, message } of requiredUploadsFor(formKey)) {
    if (!uploads.some((upload) => upload.field === field)) errors[field] = message;
  }
  if (Object.keys(errors).length > 0) return errors;
  if (uploads.length > FORM_UPLOAD_MAX_FILES) {
    errors[uploads[0].field] = `Attach up to ${FORM_UPLOAD_MAX_FILES} files.`;
    return errors;
  }
  for (const { field, file } of uploads) {
    const error = await uploadFileError(file, formKey);
    if (error) errors[field] = error;
  }
  const total = uploads.reduce((sum, { file }) => sum + file.size, 0);
  if (Object.keys(errors).length === 0 && total > FORM_UPLOAD_MAX_TOTAL_BYTES) {
    errors[uploads[uploads.length - 1].field] =
      `Attached files must be ${FORM_UPLOAD_MAX_TOTAL_BYTES / (1024 * 1024)} MB or smaller in total.`;
  }
  return errors;
}
