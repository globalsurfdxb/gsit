"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, type FormEvent } from "react";
import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import FieldError from "@/app/components/common/forms/FieldError";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import RequiredMark from "@/app/components/common/forms/RequiredMark";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import { contactData } from "@/app/components/common/data";
import CustomButton from "@/app/components/common/CustomButton";
import { submitFormElement } from "@/app/lib/form-submissions";
import SendingText from "@/app/components/common/forms/SendingText";
import { fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";
import FormSelect from "@/app/components/common/forms/FormSelect";

export interface CtaData {
  tag: string;
  heading: string;
  highlightLast: number;
  text: string;
  steps: string[];
  image: string;
  contacts?: { text: string; href: string; icon: string }[]; // phone / email buttons under the steps
  form: {
    title: string;
    sub: string;
    serviceLabel: string;
    servicePlaceholder: string;
    serviceDefault?: string; // sent as the Service when the visitor leaves it empty
    services: string[];
    serviceHelp: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitText: string;
    note: string;
    doneText: string;
  };
}

type Status = "idle" | "sending" | "sent" | "error";

const input =
  "w-full rounded-[10px] border border-[#d3d3d3] bg-white/80 px-2.5 py-3 text-[14px] leading-5 text-paragraph outline-none placeholder:text-[#999] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary aria-[invalid=true]:border-[#c41a1a]";
const label = "text-[16px] leading-[1.4] text-paragraph";

// Closing home-page section: next steps on the left, an enquiry form on a frosted card over the photo on the right.
// Submits to /api/form-submissions as "home_enquiry".
export default function Cta({ data }: { data: CtaData }) {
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
    // Service is optional: when left empty, send the default answer ("Not sure yet") instead
    const service = el.elements.namedItem("Service");
    if (form.serviceDefault && service instanceof HTMLSelectElement && !service.value) service.value = form.serviceDefault;
    try {
      await submitFormElement(el, { category: "general_enquiry", formKey: "home_enquiry" });
      el.reset();
      setStatus("sent");
    } catch (cause) {
      const fe = fieldErrorsFrom(cause);
      setErrors(fe);
      setErrorMessage(Object.keys(fe).length ? "" : cause instanceof Error ? cause.message : "");
      setStatus("error");
    }
  }

  const field = (key: string, name: string, lbl: string, type: string, placeholder: string, autoComplete: string) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`hc-${key}`} className={label}>
        {lbl}
        <RequiredMark />
      </label>
      <input
        id={`hc-${key}`}
        name={name}
        type={type}
        maxLength={255}
        required
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `hc-${key}-error` : undefined}
        onInput={inputFilterFor(name, type)}
        onChange={clear(key)}
        className={input}
      />
      {errors[key] && <FieldError id={`hc-${key}-error`} message={errors[key]} />}
    </div>
  );

  return (
    <section id="contact" aria-labelledby="hc-heading" className="relative scroll-mt-4 overflow-hidden rounded-2xl bg-white">
      <img src={data.image} alt="" loading="lazy" className="absolute inset-0 hidden h-full w-full object-cover object-right lg:block" />
      {/* white fade: solid under the copy, clear towards the photo on the right */}
      <div className="absolute inset-0 hidden lg:block lg:bg-[linear-gradient(90deg,#fff_0%,#fff_38%,rgba(255,255,255,0.6)_58%,rgba(255,255,255,0)_80%)]" />

      <div className="container relative py-82">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] xl:grid-cols-[minmax(0,1fr)_600px] xl:gap-[72px]">
          <div className="lg:pt-1">
            <SectionTag text={data.tag} />
            <div id="hc-heading" className="mt-4 lg:mt-6">
              <HeadingTag as="h2" text={data.heading} highlightLast={data.highlightLast} />
            </div>
            <p className="mt-4 max-w-[60ch] text-18 text-paragraph lg:mt-6">{data.text}</p>
            <ol className="mt-6 grid list-none gap-5 p-0 lg:mt-8">
              {data.steps.map((s, i) => (
                <li key={s} className="flex items-baseline gap-4 text-18 leading-[1.4] tracking-[-0.02em] text-primary lg:text-[20px]">
                  <span aria-hidden="true" className="text-18 lg:text-[24px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
            {data.contacts && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {data.contacts.map((c, i) => (
                  <CustomButton key={c.href} text={c.text} href={c.href} leadingIcon={c.icon} icon="" keepCase dark={i === 0} bgButton={i === 0 ? "bg-primary" : "bg-white"} />
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={onSubmit}
            aria-labelledby="hc-form-title"
            className="flex w-full flex-col gap-4 rounded-2xl border border-white/70 bg-white/55 p-5 shadow-[0_24px_48px_-24px_rgba(17,74,159,0.25)] backdrop-blur-xl sm:p-6"
          >
            <div>
              <p id="hc-form-title" className="text-[24px] leading-[1.35] tracking-[-0.03em] text-primary">
                {form.title}
              </p>
              <p className="mt-1 text-[14px] leading-[1.5] text-paragraph">{form.sub}</p>
            </div>

            {status === "sent" ? (
              <p role="status" className="text-[16px] leading-[1.5] text-primary">
                {form.doneText}
              </p>
            ) : (
              <>
                <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
                  {field("name", "Name", "Name", "text", "your name", "name")}
                  {field("company", "Company", "Company", "text", "company name", "organization")}
                  {field("email", "EmailId", "Work Email", "email", "your email address", "email")}
                  {field("phone", "Phone", "Phone", "tel", "+971", "tel")}

                  {/* Service: optional dropdown that scrolls normally and never locks the page */}
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label htmlFor="hc-service" className={label}>
                      {form.serviceLabel}
                    </label>
                    <FormSelect
                      id="hc-service"
                      name="Service"
                      clearable
                      placeholder={form.servicePlaceholder}
                      options={form.services}
                      describedBy="hc-service-help"
                      className={input}
                    />
                    <p id="hc-service-help" className="text-[14px] leading-[1.4] text-paragraph">
                      {form.serviceHelp}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label htmlFor="hc-msg" className={label}>
                      {form.messageLabel}
                    </label>
                    <textarea
                      id="hc-msg"
                      name="Message"
                      rows={3}
                      maxLength={1000}
                      placeholder={form.messagePlaceholder}
                      className={`${input} min-h-[76px] resize-y`}
                    />
                  </div>
                </div>

                <RecaptchaCheckbox />

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full cursor-pointer rounded-[15px] bg-primary px-6 py-3 text-[16px] leading-[1.25] text-white transition-colors hover:bg-[#032c69] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? <SendingText /> : form.submitText}
                </button>

                {status === "error" && !Object.keys(errors).length && (
                  <p role="alert" className="text-[14px] text-[#c41a1a]">
                    {errorMessage || `Sorry, your enquiry did not send. Please try again, or call us on ${contactData.phone}.`}
                  </p>
                )}

                <p className="text-center text-[14px] leading-[1.4] text-paragraph">{form.note}</p>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
