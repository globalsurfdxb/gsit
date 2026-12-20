"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitFormElement } from "@/app/lib/form-submissions";
import SendingText from "@/app/components/common/forms/SendingText";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import RequiredMark from "@/app/components/common/forms/RequiredMark";
import { fieldErrorsFrom, formErrorMessage, type FormFieldErrors } from "@/app/lib/form-validation";
import { formCopy } from "./data";

type Status = "idle" | "sending" | "done" | "error";

const FIELDS = [
  { name: "name", label: "Name", type: "text", placeholder: "Enter your name", autoComplete: "name" },
  { name: "company", label: "Company", type: "text", placeholder: "Company name or website", autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", placeholder: "Enter email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "Enter phone number", autoComplete: "tel" },
] as const;

const input =
  "w-full border-0 border-b border-[#d3d3d3] bg-transparent px-0 py-3.5 text-paragraph text-16 text-[#111] outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-primary aria-[invalid=true]:border-[#c41a1a] lg:text-18";
const label = "text-16 text-[#111] font-medium";

// Contact page form: underlined fields, a submit button and what happens next
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setErrors({});
    setMessage("");
    try {
      await submitFormElement(form, { category: "general_enquiry", formKey: "contact_page" });
      form.reset();
      setStatus("done");
    } catch (cause) {
      const next = fieldErrorsFrom(cause);
      setErrors(next);
      setMessage(Object.keys(next).length ? "" : formErrorMessage(cause, "Sorry, your enquiry did not send. Please try again, or call us."));
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-start gap-3 py-6" role="status">
        <CheckCircle2 strokeWidth={1.25} className="size-11 text-[#1e7b34]" aria-hidden />
        <h2 className="text-24 font-medium text-[#111]">Thank You. Your Enquiry Is In.</h2>
        <p className="text-16 text-paragraph lg:text-18">A GS IT specialist will call you back shortly.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-2 cursor-pointer text-16 text-primary underline underline-offset-4">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact GS IT" className="grid gap-2">
      {FIELDS.map((f) => (
        <div key={f.name} className="grid gap-1">
          <label htmlFor={`contact-${f.name}`} className={label}>
            {f.label}
            {f.name !== "company" && <RequiredMark />}
          </label>
          <input
            id={`contact-${f.name}`}
            name={f.name}
            type={f.type}
            placeholder={f.placeholder}
            autoComplete={f.autoComplete}
            required={f.name !== "company"}
            onInput={inputFilterFor(f.name, f.type)}
            aria-invalid={errors[f.name] ? true : undefined}
            aria-describedby={`contact-${f.name}-error`}
            className={input}
          />
          <FieldError id={`contact-${f.name}-error`} message={errors[f.name]} />
        </div>
      ))}
      <div className="grid gap-2">
        <label htmlFor="contact-message" className={label}>
          Message
        </label>
        <textarea id="contact-message" name="message" rows={3} placeholder={formCopy.messagePlaceholder} className={`${input} resize-y`} />
      </div>

      <input type="hidden" name="page" value="contact-it-services-dubai" />

      <div>
        <RecaptchaCheckbox />
        <button
          type="submit"
          disabled={status === "sending"}
          className="min-w-[220px] mt-3 lg:mt-6 cursor-pointer rounded-full bg-primary px-10 py-3.5 text-16 text-white transition-colors hover:bg-[#152d7a] disabled:opacity-70"
        >
          {status === "sending" ? <SendingText /> : formCopy.submit}
        </button>
        {message && (
          <p role="alert" className="mt-3 text-14 text-[#c41a1a]">
            {message}
          </p>
        )}
        <ol className="mt-6 grid list-decimal gap-2 pl-6 text-18 text-paragraph">
          {formCopy.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
    </form>
  );
}
