"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react"; 
import { submitFormElement } from "@/app/lib/form-submissions";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import { fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";

const inputClass =
  "w-full rounded-[10px] border border-[#E5E5E5] bg-white px-3 py-[5px] text-sm text-gray-800 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15";

type Status = "idle" | "sending" | "success" | "error";

       export interface CallbackFormData {
  title: string;
  subtitle: string;
  endpoint: string;
  submitText: string;
  sendingText: string;
  successText: string;
  errorText: string;
  labels: {
    name: string;
    company: string;
    email: string;
    phone: string;
    contract: string;
    users: string;
    usersPlaceholder: string;
    comment: string;
    commentPlaceholder: string;
  };
  userRanges: { value: string; label: string }[];
}

export default function CallbackForm({ data }: { data: CallbackFormData }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});
  const { labels } = data;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // capture before the await
    setStatus("sending");
    setErrorMessage("");
    setFieldErrors({});

    try {
      await submitFormElement(form, {
        category: "callback_request",
        formKey: "it_amc_switching_callback",
      });
      form.reset();
      setStatus("success");
    } catch (cause) {
      setStatus("error");
      const errors = fieldErrorsFrom(cause);
      setFieldErrors(errors);
      setErrorMessage(Object.keys(errors).length ? "" : cause instanceof Error ? cause.message : data.errorText);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl bg-white p-5 shadow-[0px_8px_12px_0px_#114A9F1A] sm:p-6">
      <h2 className="text-24 font-semibold leading-[1.458] tracking-[-0.03em] text-primary">{data.title}</h2>
      <p className="  mb-6 text-16 text-pharagraph !leading-[1.4]">{data.subtitle}</p>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Field label={labels.name} htmlFor="cb-name">
          <input id="cb-name" name="Name" type="text" required aria-invalid={Boolean(fieldErrors.name)} aria-describedby="cb-name-error" onChange={() => { setFieldErrors((current) => ({ ...current, name: undefined })); setStatus("idle"); setErrorMessage(""); }} className={inputClass} />
          <FieldError id="cb-name-error" message={fieldErrors.name} floating />
        </Field>

        <Field label={labels.company} htmlFor="cb-company">
          <input id="cb-company" name="Company" type="text" className={inputClass} />
        </Field>

        <Field label={labels.email} htmlFor="cb-email">
          <input id="cb-email" name="EmailId" type="email" required aria-invalid={Boolean(fieldErrors.email)} aria-describedby="cb-email-error" onChange={() => { setFieldErrors((current) => ({ ...current, email: undefined })); setStatus("idle"); setErrorMessage(""); }} className={inputClass} />
          <FieldError id="cb-email-error" message={fieldErrors.email} floating />
        </Field>

        <Field label={labels.phone} htmlFor="cb-phone">
          <input id="cb-phone" name="Phone" type="tel" required aria-invalid={Boolean(fieldErrors.phone)} aria-describedby="cb-phone-error" onChange={() => { setFieldErrors((current) => ({ ...current, phone: undefined })); setStatus("idle"); setErrorMessage(""); }} className={inputClass} />
          <FieldError id="cb-phone-error" message={fieldErrors.phone} floating />
        </Field>

        <Field label={labels.contract} htmlFor="cb-contract">
          <input id="cb-contract" name="ContractEnds" type="date" className={inputClass} />
        </Field>

        <Field label={labels.users} htmlFor="cb-users">
          <div className="relative">
            <select
              id="cb-users"
              name="Employees"
              defaultValue=""
              className={`${inputClass} appearance-none pr-9`}
            >
              <option value="">{labels.usersPlaceholder}</option>
              {data.userRanges.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-6 -translate-y-1/2 text-black" strokeWidth={1} />
          </div>
        </Field>

        <div className="sm:col-span-2">
          <Field label={labels.comment} htmlFor="cb-comment">
            <textarea
              id="cb-comment"
              name="Comment"
              rows={3}
              maxLength={2000}
              placeholder={labels.commentPlaceholder}
              className={`${inputClass} resize-none min-h-16 3xlmin-h-20.5`}
            />
          </Field>
        </div>
      </div>

      <RecaptchaCheckbox className="mt-5" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-[15px] bg-gradient-to-r from-[#114A9F] to-[#032C69] px-[30px] py-3 text-base capitalize text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? data.sendingText : data.submitText}
      </button>

      <p aria-live="polite" className="  text-sm">
        {status === "success" && <span className="text-green-700 mt-3 block">{data.successText}</span>}
        {status === "error" && !Object.keys(fieldErrors).length && <span className="text-red-600 mt-3 block">{errorMessage || data.errorText}</span>}
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm text-paragraph">
        {label}
      </label>
      {children}
    </div>
  );
}
