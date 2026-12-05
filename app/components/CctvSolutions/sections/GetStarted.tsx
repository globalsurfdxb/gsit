"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import CustomButton from "@/app/components/common/CustomButton";
import FieldError from "@/app/components/common/forms/FieldError";
import { submitFormElement } from "@/app/lib/form-submissions";
import { fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";

export interface GetStartedData {
  tag: string;
  heading: string;
  highlightLast: number;
  description: string;
  backgroundImage: string;
  steps: { title: string; description: string }[];
  buttons: { text: string; href: string; dark: boolean }[];
  email?: { text: string; address: string }; // "Or email hello@gs-it.ae" line under the buttons
  shortcuts?: { title: string; text: string; strong?: string }[]; // other ways to start; `strong` is bolded inside the text
  form: {
    title: string;
    subtitle: string;
    labels: {
      name: string;
      phone: string;
      email: string;
      need: string;
      needPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    needs: string[];
    submitText: string;
    sendingText: string;
    successText: string;
    errorText: string;
  };
}

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full rounded-[10px] border border-[#E5E5E5] bg-[#F7F9FC] px-3 py-2.5 text-16 text-[#333] outline-none transition-colors placeholder:text-paragraphlte focus:border-primary focus:ring-2 focus:ring-primary/15";

// "Get started": closing CTA with the three next steps and a CCTV quote form.
// Submits to /api/form-submissions under the "cctv_quote_request" form key.
export default function GetStarted({ data, id }: { data: GetStartedData; id?: string }) {
  const { form } = data;
  const { labels } = form;
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});

  const clearError = (field: string) => () => {
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("idle");
    setErrorMessage("");
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget; // capture before the await
    setStatus("sending");
    setErrorMessage("");
    setFieldErrors({});

    try {
      await submitFormElement(el, { category: "consultation_request", formKey: "cctv_quote_request" });
      el.reset();
      setStatus("success");
    } catch (cause) {
      setStatus("error");
      const errors = fieldErrorsFrom(cause);
      setFieldErrors(errors);
      setErrorMessage(Object.keys(errors).length ? "" : cause instanceof Error ? cause.message : form.errorText);
    }
  }

  return (
    <section
      id={id}
      className="relative w-full scroll-mt-8 overflow-hidden rounded-2xl bg-white bg-cover bg-right"
      style={{ backgroundImage: `url('${data.backgroundImage}')` }}
    >
      {/* White behind the text, fading out to the right; mostly white on mobile so the form stays readable */}
      <div className="absolute inset-0 bg-white/85 lg:bg-transparent lg:bg-linear-to-r lg:from-white lg:from-35% lg:via-white/80 lg:via-55% lg:to-transparent" />

      <div className="container relative grid grid-cols-1 items-center gap-10 py-82 lg:grid-cols-[1.4fr_1fr] lg:gap-12 2xl:py-[100px]">
        <div>
          <SectionTag text={data.tag} />
          <div className="mt-4 md:mt-6.5">
            <HeadingTag as="h2" text={data.heading} highlightLast={data.highlightLast} />
          </div>
          <p className="mt-4 max-w-[62ch] text-18 text-paragraph 2xl:mt-6">{data.description}</p>

          <ol className="mt-6 flex flex-col gap-5 lg:mt-8">
            {data.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[auto_1fr] items-baseline gap-x-3 lg:gap-x-4">
                <span className="text-24 text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-18 font-medium text-primary">{s.title}</h3>
                <p className="col-start-2 text-18 text-paragraph">{s.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-3 md:flex-row lg:mt-10">
            {data.buttons.map((b) => (
              <CustomButton
                key={b.text}
                text={b.text}
                href={b.href}
                icon="ArrowRight"
                bgButton={b.dark ? "bg-primary" : "bg-white"}
                dark={b.dark}
              />
            ))}
          </div>
          {data.email && (
            <p className="mt-4 text-16 text-paragraph">
              {data.email.text}{" "}
              <a href={`mailto:${data.email.address}`} className="text-primary underline underline-offset-4 hover:no-underline">
                {data.email.address}
              </a>
            </p>
          )}
        </div>

        <form
          id="cctv-quote"
          onSubmit={onSubmit}
          className="scroll-mt-24 rounded-2xl border border-white/70 bg-white/75 p-5 shadow-[0px_8px_24px_0px_#114A9F1A] backdrop-blur-md sm:p-6"
        >
          <h3 className="text-27-medium text-primary">{form.title}</h3>
          <p className="mt-2 text-18 text-paragraph">{form.subtitle}</p>

          <div className="mt-5 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
            <Field label={labels.name} htmlFor="cq-name" className="sm:col-span-2">
              <input id="cq-name" name="Name" type="text" required autoComplete="name" aria-invalid={Boolean(fieldErrors.name)} aria-describedby="cq-name-error" onChange={clearError("name")} className={inputClass} />
              <FieldError id="cq-name-error" message={fieldErrors.name} />
            </Field>

            <Field label={labels.email} htmlFor="cq-email">
              <input id="cq-email" name="EmailId" type="email" required autoComplete="email" placeholder="you@company.com" aria-invalid={Boolean(fieldErrors.email)} aria-describedby="cq-email-error" onChange={clearError("email")} className={inputClass} />
              <FieldError id="cq-email-error" message={fieldErrors.email} />
            </Field>

            <Field label={labels.phone} htmlFor="cq-phone">
              <input id="cq-phone" name="Phone" type="tel" required autoComplete="tel" placeholder="+971" aria-invalid={Boolean(fieldErrors.phone)} aria-describedby="cq-phone-error" onChange={clearError("phone")} className={inputClass} />
              <FieldError id="cq-phone-error" message={fieldErrors.phone} />
            </Field>

            <Field label={labels.need} htmlFor="cq-need" className="sm:col-span-2">
              <div className="relative mb-5">
                <select id="cq-need" name="Need" defaultValue="" className={`${inputClass} appearance-none pr-9`}>
                  <option value="">{labels.needPlaceholder}</option>
                  {form.needs.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-primary" strokeWidth={1.2} />
              </div>
            </Field>

            <Field label={labels.message} htmlFor="cq-message" className="sm:col-span-2">
              <textarea
                id="cq-message"
                name="Comment"
                rows={3}
                maxLength={2000}
                placeholder={labels.messagePlaceholder}
                className={`${inputClass} resize-none`}
              />
            </Field>
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-6 w-full cursor-pointer rounded-[12px] bg-primary px-8 py-3 text-16 text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? form.sendingText : form.submitText}
          </button>

          <p aria-live="polite" className="text-sm">
            {status === "success" && <span className="mt-3 block text-green-700">{form.successText}</span>}
            {status === "error" && !Object.keys(fieldErrors).length && (
              <span className="mt-3 block text-red-600">{errorMessage || form.errorText}</span>
            )}
          </p>
        </form>

        {data.shortcuts && (
          <ul className="grid gap-3 md:grid-cols-3 lg:col-span-2">
            {data.shortcuts.map((s) => {
              const [before, after] = s.strong ? s.text.split(s.strong) : [s.text, undefined];
              return (
                <li key={s.title} className="rounded-2xl border border-white/70 bg-white/75 p-4 backdrop-blur-md lg:p-5">
                  <h3 className="text-18 font-medium text-primary">{s.title}</h3>
                  <p className="mt-1 text-16 text-paragraph">
                    {before}
                    {s.strong && after !== undefined && (
                      <>
                        <b className="font-medium text-[#333]">{s.strong}</b>
                        {after}
                      </>
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

function Field({ label, htmlFor, className = "", children }: { label: string; htmlFor: string; className?: string; children: ReactNode }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={htmlFor} className="text-16 text-paragraph">
        {label}
      </label>
      {children}
    </div>
  );
}
