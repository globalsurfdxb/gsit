"use client";

import { useState } from "react";
import { submitFormElement } from "@/app/lib/form-submissions";
import SendingText from "@/app/components/common/forms/SendingText";
import FormSelect from "@/app/components/common/forms/FormSelect";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import CalendarField, { isoDate } from "@/app/components/common/forms/CalendarField";
import { keepNameChars, keepPhoneChars } from "@/app/components/common/forms/inputFilters";
import RequiredMark, { withoutStar } from "@/app/components/common/forms/RequiredMark";
import { fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";

import { toTitleCase } from "@/app/components/common/titleCase";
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
  const [contractEnds, setContractEnds] = useState("");
  // Only read when the calendar is open (in the browser), so server and browser never disagree
  const today = isoDate(new Date());
  const { labels } = data;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // capture before the await
    setStatus("sending");
    setErrorMessage("");
    setFieldErrors({});

    try {
      await submitFormElement(form, {
        category: "service_enquiry",
        formKey: "it_amc_switching_callback",
      });
      form.reset();
      setContractEnds("");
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
      <h2 className="text-24 font-semibold leading-[1.458] tracking-[-0.03em] text-primary">{toTitleCase(data.title)}</h2>
      <p className="  mb-6 text-16 text-pharagraph !leading-[1.4]">{data.subtitle}</p>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Field label={labels.name} htmlFor="cb-name" required>
          <input id="cb-name" name="Name" type="text" required onInput={keepNameChars} aria-invalid={Boolean(fieldErrors.name)} aria-describedby="cb-name-error" onChange={() => { setFieldErrors((current) => ({ ...current, name: undefined })); setStatus("idle"); setErrorMessage(""); }} className={inputClass} />
          <FieldError id="cb-name-error" message={fieldErrors.name} floating />
        </Field>

        <Field label={labels.company} htmlFor="cb-company">
          <input id="cb-company" name="Company" type="text" className={inputClass} />
        </Field>

        <Field label={labels.email} htmlFor="cb-email" required>
          <input id="cb-email" name="EmailId" type="email" required aria-invalid={Boolean(fieldErrors.email)} aria-describedby="cb-email-error" onChange={() => { setFieldErrors((current) => ({ ...current, email: undefined })); setStatus("idle"); setErrorMessage(""); }} className={inputClass} />
          <FieldError id="cb-email-error" message={fieldErrors.email} floating />
        </Field>

        <Field label={labels.phone} htmlFor="cb-phone" required>
          <input id="cb-phone" name="Phone" type="tel" required aria-invalid={Boolean(fieldErrors.phone)} aria-describedby="cb-phone-error" onInput={keepPhoneChars} onChange={() => { setFieldErrors((current) => ({ ...current, phone: undefined })); setStatus("idle"); setErrorMessage(""); }} className={inputClass} />
          <FieldError id="cb-phone-error" message={fieldErrors.phone} floating />
        </Field>

        <Field label={labels.contract} htmlFor="cb-contract">
          {/* Site calendar pop-up; the date is sent in a hidden input as YYYY-MM-DD. The contract end is ahead: today or later. */}
          <CalendarField
            id="cb-contract"
            name="ContractEnds"
            value={contractEnds}
            onChange={setContractEnds}
            min={today}
            dialogLabel={`Choose the ${withoutStar(labels.contract).toLowerCase()}`}
            className={inputClass}
          />
        </Field>

        <Field label={labels.users} htmlFor="cb-users">
          <FormSelect
            id="cb-users"
            name="Employees"
            clearable
            placeholder={labels.usersPlaceholder}
            options={data.userRanges}
            className={inputClass}
          />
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
        {status === "sending" ? <SendingText text={data.sendingText} /> : data.submitText}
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
  required = false,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div className="relative flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm text-paragraph">
        {withoutStar(label)}
        {required && <RequiredMark />}
      </label>
      {children}
    </div>
  );
}
