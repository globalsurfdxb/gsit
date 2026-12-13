"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, type FormEvent } from "react";
import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import FieldError from "@/app/components/common/forms/FieldError";
import { contactData } from "@/app/components/common/data";
import { Linked } from "@/app/components/common/TextLinks";
import { submitFormElement } from "@/app/lib/form-submissions";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import { fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";
import type { ConsultData } from "./types";

type Status = "idle" | "sending" | "sent" | "error";

const input =
  "w-full rounded-[10px] border border-[#d3d3d3] bg-white px-2.5 py-2 text-[14px] leading-5 text-paragraph outline-none placeholder:text-[#999] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary";
const label = "text-[14px] leading-[1.4] text-paragraph";
const chip = "inline-flex items-center gap-2.5 rounded-lg border border-[#ebf2fd] bg-[#f5f9fc] px-4 py-2.5 text-[16px] text-primary";

// Closing "free consultation" section: next steps and contacts on the left, the form on the right, over a faded photo.
// Submits to /api/form-submissions as "cctv_consultation" (phone required).
export default function ConsultCta({ data }: { data: ConsultData }) {
  const { form } = data;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [errorMessage, setErrorMessage] = useState("");

  const clear = (field: string) => () => {
    if (!errors[field] && status !== "error") return;
    setErrors((e) => ({ ...e, [field]: undefined }));
    setErrorMessage("");
    setStatus("idle");
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    setStatus("sending");
    setErrors({});
    setErrorMessage("");
    try {
      await submitFormElement(el, { category: "consultation_request", formKey: "cctv_consultation" });
      el.reset();
      setStatus("sent");
    } catch (cause) {
      const fe = fieldErrorsFrom(cause);
      setErrors(fe);
      setErrorMessage(Object.keys(fe).length ? "" : cause instanceof Error ? cause.message : "");
      setStatus("error");
    }
  }

  const field = (key: string, name: string, lbl: string, type: string, placeholder: string, required: boolean, autoComplete: string) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`cc-${key}`} className={label}>
        {lbl}
      </label>
      <input
        id={`cc-${key}`}
        name={name}
        type={type}
        maxLength={255}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `cc-${key}-error` : undefined}
        onChange={clear(key)}
        className={input}
      />
      {errors[key] && <FieldError id={`cc-${key}-error`} message={errors[key]} />}
    </div>
  );

  return (
    <section
      aria-labelledby="cc-heading"
      className="relative overflow-hidden rounded-2xl bg-white lg:flex lg:min-h-[480px] lg:items-center"
    >
      {data.image && (
        <>
          {/* Mobile & tablet: the photo is a banner on top of the section, fading into white */}
          <div className="relative h-[220px] sm:h-[280px] lg:hidden">
            <img
              src={data.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-right"
            />
            <div className="absolute inset-x-0 top-0 -bottom-2 bg-[linear-gradient(180deg,rgba(255,255,255,0)_35%,rgba(255,255,255,0.5)_62%,rgba(255,255,255,0.88)_82%,#fff_94%)]" />
          </div>
          {/* Desktop: the photo is the section background, faded behind the copy */}
          <div className="absolute inset-0 hidden lg:block">
            <img
              src={data.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-right"
            />
            <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,#fff_0%,#fff_45%,rgba(255,255,255,0.75)_62%,rgba(255,255,255,0)_85%)]" />
          </div>
        </>
      )}
      <div
        className={`container relative z-[2] w-full ${data.image ? "pt-2 pb-82 lg:pt-82" : "py-82"}`}
      >
        {/* grid-cols-1 + min-w-0: the 304px reCAPTCHA must not stretch the column past the screen. */}
        <div className="grid grid-cols-1 items-center gap-8 xl:grid-cols-[minmax(0,1fr)_480px] xl:gap-[72px]">
          <div className="min-w-0 max-w-[640px]">
            <SectionTag text={data.tag} />
            <div className="mt-4" id="cc-heading">
              <HeadingTag
                as="h2"
                text={data.heading}
                highlightLast={data.highlightLast}
              />
            </div>
            {data.text && (
              <p className="mt-4 max-w-[65ch] text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px] 3xl:leading-[1.445]">
                {data.text}
              </p>
            )}
            <ol
              className={`grid list-none gap-4 p-0 ${data.text ? "mt-8" : "mt-6"}`}
            >
              {data.steps.map((s, i) => (
                <li
                  key={s.title}
                  className="grid grid-cols-[42px_1fr] item items-start lg:items-center gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="md:block flex size-[42px] items-center justify-center rounded-lg bg-primary text-[16px] font-medium text-white"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <b className="block text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-primary">
                      {s.title}
                    </b>
                    <span className="text-[16px] leading-[1.55] text-paragraph">
                      {s.text}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
            {data.help && (
              <p className="mt-6 border-l-2 border-primary pl-3 text-[16px] leading-[1.625] text-paragraph min-[1680px]:text-[18px] min-[1680px]:leading-[1.445]">
                <Linked value={data.help} />
              </p>
            )}
            <ul
              className={`flex flex-wrap gap-3 ${data.help ? "mt-6" : "mt-8"}`}
            >
              <li>
                <a href={contactData.phoneHref} className={chip}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
                  </svg>
                  {contactData.phone}
                </a>
              </li>
              <li>
                <a href={contactData.emailHref} className={chip}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="5" width="19" height="14" rx="2" />
                    <path d="M3 6.5l9 6.5 9-6.5" />
                  </svg>
                  {contactData.email}
                </a>
              </li>
            </ul>
          </div>

          <div id={data.id} className="min-w-0 scroll-mt-4">
            <form
              onSubmit={onSubmit}
              aria-labelledby="cc-form-title"
              className="flex w-full flex-col gap-[18px] rounded-2xl border border-[#d3d3d3] bg-white p-4 sm:p-6 shadow-[0_24px_48px_-24px_rgba(17,74,159,0.25)] xl:max-w-[480px]"
            >
              <div>
                <p
                  id="cc-form-title"
                  className="text-[22px] leading-[1.35] font-medium tracking-[-0.03em] text-primary"
                >
                  {form.title}
                </p>
                <p className="mt-1 text-[15px] leading-[1.5] text-paragraph">
                  {form.sub}
                </p>
              </div>
              {status === "sent" ? (
                <p
                  role="status"
                  className="text-[16px] leading-[1.5] text-primary"
                >
                  {form.doneText}
                </p>
              ) : (
                <>
                  <div className="grid gap-x-3.5 gap-y-3 sm:grid-cols-2">
                    {field(
                      "name",
                      "Name",
                      "Name*",
                      "text",
                      "Your name",
                      true,
                      "name",
                    )}
                    {field(
                      "company",
                      "Company",
                      "Company",
                      "text",
                      form.companyPlaceholder,
                      false,
                      "organization",
                    )}
                    {field(
                      "email",
                      "EmailId",
                      "Email*",
                      "email",
                      "Your email address",
                      true,
                      "email",
                    )}
                    {field(
                      "phone",
                      "Phone",
                      "Phone*",
                      "tel",
                      "+971",
                      true,
                      "tel",
                    )}
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label htmlFor="cc-service" className={label}>
                        {form.serviceLabel}
                      </label>
                      <select
                        id="cc-service"
                        name="Service"
                        required
                        defaultValue=""
                        className={`${input} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23525252'%20stroke-width='1.5'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] bg-[length:18px] bg-[position:right_10px_center] bg-no-repeat pr-9`}
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {form.services.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label htmlFor="cc-msg" className={label}>
                        {form.messageLabel}
                      </label>
                      <textarea
                        id="cc-msg"
                        name="Message"
                        rows={3}
                        maxLength={1000}
                        placeholder={form.messagePlaceholder}
                        className={`${input} min-h-16 resize-y`}
                      />
                    </div>
                  </div>
                  <RecaptchaCheckbox />
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full cursor-pointer rounded-[15px] bg-[linear-gradient(90deg,#114a9f_0%,#032c69_100%)] px-6 py-[11px] text-[16px] leading-[1.25] text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary disabled:opacity-70"
                  >
                    {status === "sending" ? "Sending…" : form.submitText}
                  </button>
                  {status === "error" && !Object.keys(errors).length && (
                    <p role="alert" className="text-[14px] text-[#c41a1a]">
                      {errorMessage ||
                        `Sorry, your request did not send. Please try again, or call us on ${contactData.phone}.`}
                    </p>
                  )}
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
