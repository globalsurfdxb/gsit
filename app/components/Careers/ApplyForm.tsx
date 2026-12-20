"use client";

import { useId, useState, type FormEvent } from "react";
import { FileUp } from "lucide-react";
import { submitFormElement } from "@/app/lib/form-submissions";
import SendingText from "@/app/components/common/forms/SendingText";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import RequiredMark from "@/app/components/common/forms/RequiredMark";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import { fieldErrorsFrom, formErrorMessage, type FormFieldErrors } from "@/app/lib/form-validation";
import { uploadExtensionsFor } from "@/app/types/formSubmission";
import { uploadFileError } from "@/app/lib/upload-validation";
import { applyData, CAREERS_EMAIL } from "./data";

const FORM_KEY = "career_application";
const FILE_FIELD = "cv";
const ACCEPT = uploadExtensionsFor(FORM_KEY).map((extension) => `.${extension}`).join(",");

const FIELDS = [
  { name: "name", label: "Full Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", placeholder: "+971" },
] as const;

const inputCls =
  "mt-2 h-12 w-full rounded-xl border border-[#D3D3D3] bg-white/70 px-3 text-[16px] text-paragraph outline-none transition-colors focus:border-primary";
const errorCls = "mt-1 block text-[14px] leading-5 text-red-700";

// Job application: the role is sent as a hidden answer, the CV as a required upload.
// Saved as a "Job application" form submission; on success the visitor goes to /thank-you.
export default function ApplyForm({ role }: { role: string }) {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [message, setMessage] = useState("");
  const [fileName, setFileName] = useState("");

  const clearError = (key: string) => {
    setErrors((current) => (current[key] ? { ...current, [key]: undefined } : current));
    setMessage("");
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrors({});
    setMessage("");
    try {
      await submitFormElement(event.currentTarget, { category: "job_application", formKey: FORM_KEY });
    } catch (cause) {
      const next = fieldErrorsFrom(cause);
      setErrors(next);
      setMessage(
        Object.keys(next).length
          ? ""
          : formErrorMessage(cause, `Sorry, your application did not send. Please try again, or email your CV to ${CAREERS_EMAIL}.`),
      );
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form className="mt-6" onSubmit={handleSubmit} noValidate>
      <input type="hidden" name="role" value={role} />
      <p className="rounded-xl bg-[#E8F0FB] px-4 py-3 text-18 text-primary">{role}</p>

      <div className="mt-5 flex flex-col gap-4">
        {FIELDS.map((field) => {
          const error = errors[field.name];
          const inputId = `${id}-${field.name}`;
          return (
            <label key={field.name} htmlFor={inputId} className="block text-[16px] leading-6 text-paragraph">
              {field.label}
              <RequiredMark />
              <input
                id={inputId}
                name={field.name}
                type={field.type}
                required
                autoComplete={field.autoComplete}
                placeholder={"placeholder" in field ? field.placeholder : undefined}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${inputId}-error` : undefined}
                onInput={inputFilterFor(field.name, field.type)}
                onChange={() => clearError(field.name)}
                className={inputCls}
              />
              {error && <span id={`${inputId}-error`} role="alert" className={errorCls}>{error}</span>}
            </label>
          );
        })}

        <div className="block text-[16px] leading-6 text-paragraph">
          {/* Separate <label> so the saved attachment is labelled "Upload your CV" */}
          <label htmlFor={`${id}-cv`}>Upload your CV<RequiredMark /></label>
          <span className="mt-2 flex h-12 items-center justify-between gap-3 rounded-xl border border-[#D3D3D3] bg-white/70 pl-3 pr-1.5 focus-within:border-primary">
            <span className="min-w-0 truncate" title={fileName || undefined}>{fileName || "No file chosen"}</span>
            <span className="relative inline-flex h-9 shrink-0 items-center gap-2 overflow-hidden rounded-lg border border-primary px-4 text-[14px] text-primary">
              Upload file
              <FileUp className="size-4" strokeWidth={1.5} aria-hidden />
              <input
                id={`${id}-cv`}
                name={FILE_FIELD}
                type="file"
                accept={ACCEPT}
                aria-invalid={Boolean(errors[FILE_FIELD])}
                aria-describedby={`${id}-cv-hint${errors[FILE_FIELD] ? ` ${id}-cv-error` : ""}`}
                onChange={async (event) => {
                  const input = event.currentTarget;
                  const file = input.files?.[0];
                  setFileName(file?.name ?? "");
                  clearError(FILE_FIELD);
                  // Check the CV straight away (type, size, real content), not only on submit.
                  const error = file ? await uploadFileError(file, FORM_KEY) : null;
                  // Ignore the result if another file was picked meanwhile.
                  if (error && input.files?.[0] === file) setErrors((current) => ({ ...current, [FILE_FIELD]: error }));
                }}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
            </span>
          </span>
          <span id={`${id}-cv-hint`} className="mt-2 block text-paragraph/80">{applyData.fileHint}</span>
          {errors[FILE_FIELD] && <span id={`${id}-cv-error`} role="alert" className={errorCls}>{errors[FILE_FIELD]}</span>}
        </div>
      </div>

      <RecaptchaCheckbox className="mt-4" />
      <button
        type="submit"
        disabled={sending}
        aria-busy={sending}
        className="mt-6 flex h-[52px] w-full items-center justify-center rounded-2xl bg-primary text-[18px] leading-none text-white transition-colors hover:bg-[#152d7a] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {sending ? <SendingText /> : applyData.submitText}
      </button>
      {message && <p role="alert" className="mt-3 text-[14px] leading-5 text-red-700">{message}</p>}
      <p className="mt-3 text-center text-[14px] leading-5 text-paragraph">{applyData.afterText}</p>
    </form>
  );
}
