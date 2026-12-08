"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import CustomButton from "@/app/components/common/CustomButton";
import FieldError from "@/app/components/common/forms/FieldError";
import { submitFormElement } from "@/app/lib/form-submissions";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import { fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";

export interface GetStartedData {
  tag: string;
  heading: string;
  highlightLast: number;
  description: string;
  backgroundImage: string;
  steps: { title: string; description: string }[];
  // icon: lucide icon shown before the text (e.g. "Mail", "Phone"); buttons with an icon have no arrow
  buttons: { text: string; href: string; dark?: boolean; icon?: string }[];
  form: {
    title: string;
    subtitle: string;
    labels: {
      name: string;
      namePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    submitText: string;
    sendingText: string;
    successText: string;
    errorText: string;
  };
}

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full rounded-[10px] border border-[#E5E5E5] bg-white/90 px-3 py-3 text-16 text-[#333] outline-none transition-colors placeholder:text-paragraphlte focus:border-primary focus:ring-2 focus:ring-primary/15";

// "Get started": closing CTA with the three next steps, email and call buttons, and a CCTV quote form.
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

  // Name, company, email and phone: all required, one per row
  const fields = [
    { key: "name", name: "Name", type: "text", autoComplete: "name", label: labels.name, placeholder: labels.namePlaceholder },
    { key: "company", name: "Company", type: "text", autoComplete: "organization", label: labels.company, placeholder: labels.companyPlaceholder },
    { key: "email", name: "EmailId", type: "email", autoComplete: "email", label: labels.email, placeholder: labels.emailPlaceholder },
    { key: "phone", name: "Phone", type: "tel", autoComplete: "tel", label: labels.phone, placeholder: labels.phonePlaceholder },
  ];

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
                leadingIcon={b.icon}
                icon={b.icon ? "" : "ArrowRight"}
                bgButton={b.dark ? "bg-primary" : "bg-white"}
                dark={!!b.dark}
                className="md:min-w-[260px] [&_.btntext]:first-letter:normal-case"
              />
            ))}
          </div>
        </div>

        <form
          id="cctv-quote"
          onSubmit={onSubmit}
          className="scroll-mt-24 rounded-2xl border border-white/70 bg-white/75 p-5 shadow-[0px_8px_24px_0px_#114A9F1A] backdrop-blur-md sm:p-6"
        >
          <h3 className="text-27-medium text-primary">{form.title}</h3>
          <p className="mt-2 text-18 text-paragraph">{form.subtitle}</p>

          <div className="mt-5 flex flex-col gap-1">
            {fields.map((f) => (
              <Field key={f.key} label={f.label} htmlFor={`cq-${f.key}`}>
                <input
                  id={`cq-${f.key}`}
                  name={f.name}
                  type={f.type}
                  required
                  autoComplete={f.autoComplete}
                  placeholder={f.placeholder}
                  aria-invalid={Boolean(fieldErrors[f.key])}
                  aria-describedby={`cq-${f.key}-error`}
                  onChange={clearError(f.key)}
                  className={inputClass}
                />
                <FieldError id={`cq-${f.key}-error`} message={fieldErrors[f.key]} />
              </Field>
            ))}

            <Field label={labels.message} htmlFor="cq-message">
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

          <RecaptchaCheckbox />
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
      </div>
    </section>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-16 text-[#333]">
        {label}
      </label>
      {children}
    </div>
  );
}
