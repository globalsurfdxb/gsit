"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitFormElement } from "@/app/lib/form-submissions";
import CustomButton from "@/app/components/common/CustomButton";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import RequiredMark from "@/app/components/common/forms/RequiredMark";
import { fieldErrorsFrom, formErrorMessage, type FormFieldErrors } from "@/app/lib/form-validation";

type Status = "idle" | "sending" | "done" | "error";

type Copy = { messagePlaceholder: string; submit: string; nextTitle: string; steps: string[] };

const FIELDS = [
  { name: "name", label: "Name", type: "text", placeholder: "Enter your name", autoComplete: "name" },
  { name: "company", label: "Company", type: "text", placeholder: "Company name or website", autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", placeholder: "Enter email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "Enter phone number", autoComplete: "tel" },
] as const;

// Underlined fields on the light card. Errors float below the line, so nothing shifts when one shows.
const field =
  "w-full border-0 border-b border-[#d3d3d3] bg-transparent px-0 text-18 text-[#111] outline-none transition-colors placeholder:text-[#b3b3b3] focus:border-primary aria-[invalid=true]:border-[#c41a1a]";
const label = "text-16 font-medium text-paragraph";

// Contact page form: two fields per row once the card is wide enough, a submit button and what happens next.
// The form is a container: fields, button and steps change layout with the card's width, not the screen's.
export default function ContactForm({ copy }: { copy: Copy }) {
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
        <p className="text-18 text-paragraph">A GS IT specialist will call you back shortly.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-2 cursor-pointer text-16 text-primary underline underline-offset-4">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact GS IT" className="@container">
      <div className="grid gap-x-[25px] gap-y-[22px] @min-[400px]:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.name} className="relative grid gap-2">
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
              className={`${field} pb-2.5 pt-2`}
            />
            <FieldError floating id={`contact-${f.name}-error`} message={errors[f.name]} />
          </div>
        ))}
        <div className="grid gap-1 @min-[400px]:col-span-2">
          <label htmlFor="contact-message" className={label}>
            Message
          </label>
          <textarea id="contact-message" name="message" rows={3} placeholder={copy.messagePlaceholder} className={`${field} resize-none pb-4 pt-1`} />
        </div>
      </div>

      <input type="hidden" name="page" value="contact-it-services-dubai" />

      <RecaptchaCheckbox className="mt-8" />
      <CustomButton
        submit
        disabled={status === "sending"}
        text={status === "sending" ? "Sending…" : copy.submit}
        dark
        bgButton="bg-primary"
        className="mt-8 md:min-w-[253px]"
      />
      {message && (
        <p role="alert" className="mt-3 text-14 text-[#c41a1a]">
          {message}
        </p>
      )}

      <p id="contact-next" className="mt-8 text-18 font-medium text-paragraph lg:mt-10">
        {copy.nextTitle}
      </p>
      {/* Stacked, then one row once all three steps fit side by side */}
      <ol aria-labelledby="contact-next" className="mt-4 grid list-none gap-3 p-0 lg:mt-4 @min-[740px]:flex @min-[740px]:gap-x-7">
        {copy.steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2.5 text-[15px] leading-[1.4] text-primary lg:text-[16px]">
            <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-[#dce9fc] text-[14px] leading-none">
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
    </form>
  );
}
