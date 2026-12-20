"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Building2, CheckCircle2, Mail, MessageSquare, Phone, User, type LucideIcon } from "lucide-react";
import SectionTag from "@/app/components/common/SectionTag";
import { useSyncedModel } from "./ModelSync";
import HeadingTag from "@/app/components/common/HeadingTag";
import { submitFormElement } from "@/app/lib/form-submissions";
import SendingText from "@/app/components/common/forms/SendingText";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  contactFieldForName,
  fieldErrorsFrom,
  formErrorMessage,
  type ContactField,
  type FormFieldErrors,
} from "@/app/lib/form-validation";

export interface EnquiryDataType {
  tag: string;
  heading: string;
  highlightLast: number;
  text: string;
  product: string; // sent as a hidden field
  endpoint: string;
  submitText: string;
  sendingText: string;
  successText: string;
  errorText: string;
  messageLabel?: string; // defaults to "Message"
  messagePlaceholder?: string; // defaults to "Tell us about your project"
  // Optional dropdown before the message, first option preselected. Option values that are page models
  // (see ModelSync) follow the model picked elsewhere on the page.
  select?: { name: string; label: string; options: (string | { value: string; label: string })[] };
}

type Status = "idle" | "sending" | "success" | "error";

interface Field {
  name: string;
  label: string;
  type: "text" | "email" | "tel";
  autoComplete: string;
  placeholder: string;
  required: boolean;
  icon: LucideIcon;
}

const FIELDS: Field[] = [
  { name: "Name", label: "Full name", type: "text", autoComplete: "name", placeholder: "Your name", required: true, icon: User },
  { name: "Company", label: "Company", type: "text", autoComplete: "organization", placeholder: "Company name", required: false, icon: Building2 },
  { name: "Email", label: "Work email", type: "email", autoComplete: "email", placeholder: "Your email", required: true, icon: Mail },
  { name: "Phone", label: "Phone", type: "tel", autoComplete: "tel", placeholder: "Your phone number", required: true, icon: Phone },
];

// const POINTS = ["test", "test2", "test3"];

const inputBase =
  "w-full rounded-[10px] border border-[#e3eff6] bg-white py-3 pl-11 pr-4 text-[15.5px] text-[#111] placeholder:text-[#9a9a9a] outline-none transition-colors hover:border-[#b9c6dc] focus:border-[#c7d9fb] focus:ring-1 focus:ring-[#ebf2fd] aria-[invalid=true]:border-[#c41a1a]";

const iconBase = "pointer-events-none absolute left-3.5 size-[18px] text-[#8a97ad] transition-colors group-focus-within:text-primary";

export default function EnquiryForm({ data }: { data: EnquiryDataType }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});
  const options = (data.select?.options ?? []).map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  const [selected, setSelected] = useSyncedModel(options.map((o) => o.value));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // capture before the await
    setStatus("sending");
    setErrorMessage("");
    setFieldErrors({});
    try {
      await submitFormElement(form, {
        category: "product_enquiry",
        formKey: "product_enquiry",
      });
      form.reset();
      setStatus("success");
    } catch (cause) {
      setStatus("error");
      const nextErrors = fieldErrorsFrom(cause);
      setFieldErrors(nextErrors);
      setErrorMessage(Object.keys(nextErrors).length ? "" : formErrorMessage(cause, data.errorText));
    }
  }

  return (
    <section id="enquiry" aria-labelledby="enquiry-heading" className="bg-white py-82 rounded-2xl scroll-mt-8">
      <div className="container grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14">
        <div>
          <SectionTag text={data.tag} />
          <div id="enquiry-heading">
            <HeadingTag as="h2" text={data.heading} highlightLast={data.highlightLast} className="home-banner-heading mt-4" />
          </div>
          <p className="mt-4 max-w-[48ch] text-18 text-paragraph">{data.text}</p>
          {/* <ul className="mt-6 grid gap-3 border-t border-[#e3e8f0] pt-6">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[15.5px] text-[#111]">
                <CheckCircle2 strokeWidth={1} className="size-5 shrink-0 text-primary" aria-hidden />
                {p}
              </li>
            ))}
          </ul> */}
        </div>

        <div className="rounded-2xl border border-[#ebf2fd] bg-gradient-to-b from-[#f2f2f9] to-[#f3f6ff] p-5 sm:p-7 lg:p-8">
          {status === "success" ? (
            <div role="status" className="grid justify-items-start gap-4 py-6">
              <span className="grid size-12 place-items-center rounded-full bg-[#eef8f0] text-[#0a7a1e]">
                <CheckCircle2 strokeWidth={1} className="size-7" aria-hidden />
              </span>
              <p className="text-[20px] font-medium tracking-[-0.02em] text-[#111]">Enquiry sent</p>
              <p className="max-w-[44ch] text-[15.5px] text-paragraph">{data.successText}</p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-16 font-medium text-primary underline-offset-4 hover:underline"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
              {/* gap-y-5 (20px): room for the floating error under each field, nothing reserved */}
              <p className="text-[13.5px] text-paragraph sm:col-span-2">
                Fields marked <span className="text-[#c41a1a]">*</span> are required.
              </p>

              {FIELDS.map((f) => {
                const Icon = f.icon;
                const mappedKey = contactFieldForName(f.name);
                const required = mappedKey !== "company" && f.required;
                const errorKey = mappedKey && mappedKey !== "company" ? mappedKey as ContactField : null;
                const fieldErrorId = `enq-${f.name}-error`;
                return (
                  <div key={f.name} className="relative grid min-w-0 content-start gap-1.5">
                    <label htmlFor={`enq-${f.name}`} className="text-[14px] font-medium text-[#111]">
                      {f.label}
                      {required && <span className="ml-0.5 text-[#c41a1a]" aria-hidden>*</span>}
                    </label>
                    <div className="group relative flex items-center">
                      <Icon strokeWidth={1} className={iconBase} aria-hidden />
                      <input
                        id={`enq-${f.name}`}
                        name={f.name}
                        type={f.type}
                        autoComplete={f.autoComplete}
                        placeholder={f.placeholder}
                        required={required}
                        aria-invalid={Boolean(errorKey && fieldErrors[errorKey])}
                        aria-describedby={errorKey ? fieldErrorId : undefined}
                        onInput={inputFilterFor(f.name, f.type)}
                        onChange={() => {
                          if (errorKey) setFieldErrors((current) => ({ ...current, [errorKey]: undefined }));
                          setStatus("idle");
                        }}
                        className={inputBase}
                      />
                    </div>
                    <FieldError id={fieldErrorId} message={errorKey ? fieldErrors[errorKey] : undefined} floating />
                  </div>
                );
              })}

              {data.select && (
                <div className="grid gap-1.5 sm:col-span-2">
                  <label htmlFor={`enq-${data.select.name}`} className="text-[14px] font-medium text-[#111]">
                    {data.select.label}
                  </label>
                  <Select
                    name={data.select.name}
                    value={selected}
                    onValueChange={setSelected}
                  >
                    <SelectTrigger
                      id={`enq-${data.select.name}`}
                      className="h-auto min-h-[48px] rounded-[10px] border-[#e3eff6] bg-white px-4 py-3 text-[15.5px] font-normal shadow-none transition-colors hover:border-[#b9c6dc] focus:border-[#c7d9fb] focus:ring-1 focus:ring-[#ebf2fd] focus:ring-offset-0 [&>svg]:size-4 [&>svg]:text-[#8a97ad] [&>svg]:opacity-100"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="max-h-72 rounded-xl border-[#dbe7f5] bg-white p-1.5 text-[#111] shadow-[0_12px_32px_rgb(15_23_42/0.14)]">
                      {options.map((o) => (
                        <SelectItem
                          key={o.value}
                          value={o.value}
                          className="rounded-lg py-2.5 pl-3 pr-9 text-[15px] text-[#111] focus:bg-[#eff6ff] focus:text-[#114a9f]"
                        >
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="grid gap-1.5 sm:col-span-2">
                <label htmlFor="enq-Message" className="text-[14px] font-medium text-[#111]">
                  {data.messageLabel ?? "Message"} <span className="font-normal text-paragraph">(optional)</span>
                </label>
                <div className="group relative flex">
                  <MessageSquare strokeWidth={1} className={`${iconBase} top-3.5`} aria-hidden />
                  <textarea
                    id="enq-Message"
                    name="Message"
                    rows={4}
                    placeholder={data.messagePlaceholder ?? "Tell us about your project"}
                    className={`${inputBase} resize-y`}
                  />
                </div>
              </div>

              <input type="hidden" name="Product" value={data.product} />

              <RecaptchaCheckbox className="sm:col-span-2" />
              {/* Note sits under the button up to 1260px; side by side only on wider screens */}
              <div className="flex flex-col items-start gap-3 sm:col-span-2 min-[1261px]:flex-row min-[1261px]:items-center min-[1261px]:justify-between">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[15px] border border-primary bg-primary px-7 py-3.5 text-16 font-medium text-white shadow-[0_0_2px_0_#0000000a,0_8px_8px_0_#00000014] transition-colors hover:bg-[#152d7a] disabled:cursor-wait disabled:opacity-60 sm:w-auto lg:px-8 lg:py-4 lg:text-[17px] lg:font-light"
                >
                  {status === "sending" ? <SendingText text={data.sendingText} /> : data.submitText}
                  <ArrowRight strokeWidth={1} className="size-5" aria-hidden />
                </button>
                <p className="text-[13px] text-paragraph">We only use your details to reply to this enquiry.</p>
              </div>

              {status === "error" && !Object.keys(fieldErrors).length && (
                <p role="alert" className="rounded-[10px] border border-[#f3c9c9] bg-[#fdf3f3] px-4 py-3 text-[14.5px] text-[#c41a1a] sm:col-span-2">
                  {errorMessage || data.errorText}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
