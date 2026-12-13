"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, type FormEvent } from "react";
import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";
import FieldError from "@/app/components/common/forms/FieldError";
import { submitFormElement } from "@/app/lib/form-submissions";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import { fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";

export interface QuoteData {
  tag: string;
  heading: string;
  highlightLast: number;
  text: string;
  image: string;
  contacts: { icon: string; text: string; href: string }[];
  form: {
    title: string;
    serviceLabel: string;
    servicePlaceholder: string;
    services: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitText: string;
    sendingText: string;
    doneText: string;
    errorText: string;
  };
}

type Status = "idle" | "sending" | "sent" | "error";

const input =
  "w-full rounded-[10px] border border-[#d3d3d3] bg-white px-3 py-2.5 text-[14px] leading-5 text-paragraph outline-none placeholder:text-[#999] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary";
const label = "mb-2 block text-[16px] leading-[1.445] text-paragraph 3xl:text-18";

// Closing quote section: copy and contact chips on the left, the AMC quote form on the right, over a faded photo.
// Submits to /api/form-submissions as "cctv_amc_enquiry" (phone required).
export default function QuoteForm({ data, id }: { data: QuoteData; id?: string }) {
  const { form } = data;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [errorMessage, setErrorMessage] = useState("");

  const clear = (field: string) => () => {
    setErrors((e) => ({ ...e, [field]: undefined }));
    setErrorMessage("");
    if (status === "error") setStatus("idle");
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    setStatus("sending");
    setErrors({});
    setErrorMessage("");
    try {
      await submitFormElement(el, { category: "consultation_request", formKey: "cctv_amc_enquiry" });
      el.reset();
      setStatus("sent");
    } catch (cause) {
      const fe = fieldErrorsFrom(cause);
      setErrors(fe);
      setErrorMessage(Object.keys(fe).length ? "" : cause instanceof Error ? cause.message : form.errorText);
      setStatus("error");
    }
  }

  const field = (key: string, name: string, lbl: string, type: string, placeholder: string, required: boolean, autoComplete: string) => (
    // Floating error: sits in the 20px row gap below the field instead of reserving
    // an empty line under every field (rows/blocks below must keep gap-y-5 / gap-5).
    <div className="relative">
      <label htmlFor={`am-${key}`} className={label}>
        {lbl}
      </label>
      <input
        id={`am-${key}`}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={`am-${key}-error`}
        onChange={clear(key)}
        className={input}
      />
      <FieldError id={`am-${key}-error`} message={errors[key]} floating />
    </div>
  );

  return (
    <section id={id} className="relative scroll-mt-4 overflow-hidden rounded-2xl bg-white">
      {data.image && (
        <>
          {/* Mobile & tablet: the photo is a banner on top of the section, fading into white */}
          <div className="relative h-[220px] sm:h-[280px] lg:hidden">
            <img src={data.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-right" />
            <div className="absolute inset-x-0 top-0 -bottom-2 bg-[linear-gradient(180deg,rgba(255,255,255,0)_35%,rgba(255,255,255,0.5)_62%,rgba(255,255,255,0.88)_82%,#fff_94%)]" />
          </div>
          {/* Desktop: the photo is the section background, faded behind the copy */}
          <div className="absolute inset-0 hidden lg:block">
            <img src={data.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-right" />
            <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,#fff_0%,#fff_45%,rgba(255,255,255,0.75)_62%,rgba(255,255,255,0)_85%)]" />
          </div>
        </>
      )}
      {/* grid-cols-1 (minmax(0,1fr)) + min-w-0: the select (sized to its longest
          option) and the 304px reCAPTCHA must not stretch the column past the screen. */}
      <div className={`container relative z-[2] grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-16 ${data.image ? "pt-2 pb-82 lg:pt-82" : "py-82"}`}>
        <div className="min-w-0">
          <SectionTag text={data.tag} />
          <div className="mt-4 xl:mt-6.5">
            <HeadingTag as="h2" text={data.heading} highlightLast={data.highlightLast} />
          </div>
          <p className="mt-4 max-w-[65ch] text-18 text-paragraph">{data.text}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {data.contacts.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  className="inline-flex items-center gap-2.5 rounded-lg border border-[#ebf2fd] bg-[#f5f9fc] px-4 py-2.5 text-[16px] text-primary"
                >
                  <SvgIcon markup={c.icon} className="size-5" />
                  {c.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 flex-col gap-5 rounded-2xl border border-[#e9e9e9] bg-white p-4 shadow-[0_24px_48px_-28px_rgba(17,74,159,0.3)] sm:p-6 md:p-8">
          <h3 className="text-[24px] leading-[1.5] font-medium tracking-[-0.03em] text-primary">{form.title}</h3>
          {status === "sent" ? (
            <p role="status" className="text-[16px] leading-[1.5] text-primary">
              {form.doneText}
            </p>
          ) : (
            <form onSubmit={onSubmit} noValidate={false} className="flex flex-col gap-5">
              <div>
                <label htmlFor="am-service" className={label}>
                  {form.serviceLabel}
                </label>
                <select id="am-service" name="Service" required defaultValue="" className={`${input} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23525252'%20stroke-width='1.5'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] bg-[length:18px] bg-[position:right_10px_center] bg-no-repeat pr-9`}>
                  <option value="" disabled>
                    {form.servicePlaceholder}
                  </option>
                  {form.services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="am-msg" className={label}>
                  {form.messageLabel}
                </label>
                <textarea id="am-msg" name="Comment" rows={3} maxLength={1000} placeholder={form.messagePlaceholder} className={`${input} min-h-24 resize-y`} />
              </div>
              <div className="grid gap-x-4 gap-y-5 md:grid-cols-2">
                {field("name", "Name", "Name*", "text", "Your name", true, "name")}
                {field("company", "Company", "Company name*", "text", "Company name", true, "organization")}
              </div>
              <div className="grid gap-x-4 gap-y-5 md:grid-cols-2">
                {field("email", "EmailId", "Email*", "email", "name@company.com", true, "email")}
                {field("phone", "Phone", "Phone*", "tel", "+971", true, "tel")}
              </div>
              <RecaptchaCheckbox />
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full cursor-pointer rounded-[15px] bg-[linear-gradient(90deg,#114a9f_0%,#032c69_100%)] px-[30px] py-3 text-[16px] leading-[1.25] text-white disabled:opacity-70"
              >
                {status === "sending" ? form.sendingText : form.submitText}
              </button>
              {status === "error" && !Object.keys(errors).length && (
                <p role="alert" className="text-[14px] text-[#c41a1a]">
                  {errorMessage || form.errorText}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
