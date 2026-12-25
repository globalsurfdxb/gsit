"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import CustomButton from "@/app/components/common/CustomButton";
import FieldError from "@/app/components/common/forms/FieldError";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import RequiredMark, { withoutStar } from "@/app/components/common/forms/RequiredMark";
import { submitFormElement } from "@/app/lib/form-submissions";
import SendingText from "@/app/components/common/forms/SendingText";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import { fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";

export interface GetStartedData {
  tag: string;
  heading: string;
  highlightLast: number;
  description: string;
  backgroundImage: string;
  // optional: a crop of the photo for phones, shown on its own above the text with no fade
  mobileImage?: string;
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
      await submitFormElement(el, { category: "service_enquiry", formKey: "cctv_quote_request" });
      el.reset();
      setStatus("success");
    } catch (cause) {
      setStatus("error");
      const errors = fieldErrorsFrom(cause);
      setFieldErrors(errors);
      setErrorMessage(Object.keys(errors).length ? "" : cause instanceof Error ? cause.message : form.errorText);
    }
  }

  // Name, email and phone are required; company is optional, as on every site form
  // (the "*" in the page data's company label is dropped). One field per row.
  const fields = [
    { key: "name", name: "Name", type: "text", autoComplete: "name", label: labels.name, placeholder: labels.namePlaceholder, required: true },
    { key: "company", name: "Company", type: "text", autoComplete: "organization", label: labels.company.replace(/\s*\*\s*$/, ""), placeholder: labels.companyPlaceholder, required: false },
    { key: "email", name: "EmailId", type: "email", autoComplete: "email", label: labels.email, placeholder: labels.emailPlaceholder, required: true },
    { key: "phone", name: "Phone", type: "tel", autoComplete: "tel", label: labels.phone, placeholder: labels.phonePlaceholder, required: true },
  ];

  const image = data.backgroundImage;
  const mobileImage = image ? data.mobileImage : undefined;

  return (
    <section id={id} className="relative w-full scroll-mt-8 overflow-hidden rounded-2xl bg-white">
      {image && (
        <>
          {mobileImage ? (
            // Phones only: the cropped photo on its own, no fade. It keeps its shape as the screen widens
            // (16:10, then 2:1); the position keeps the camera in view at both. Tablets (768–1023px) show no photo.
            <div className="relative aspect-[16/10] sm:aspect-[2/1] md:hidden">
              <Image src={mobileImage} alt="" aria-hidden="true" fill sizes="100vw" className="object-cover object-[50%_68%]" />
            </div>
          ) : (
            // Mobile & tablet: the photo is a banner on top of the section, fading into white.
            // The fade runs 8px past the photo so no seam shows at its bottom edge.
            <div className="relative h-[220px] sm:h-[280px] lg:hidden">
              <Image src={image} alt="" aria-hidden="true" fill sizes="100vw" className="object-cover object-right" />
              <div className="absolute inset-x-0 top-0 -bottom-2 bg-[linear-gradient(180deg,rgba(255,255,255,0)_35%,rgba(255,255,255,0.5)_62%,rgba(255,255,255,0.88)_82%,#fff_94%)]" />
            </div>
          )}
          {/* Desktop: the photo is the section background, white behind the text fading out to the right */}
          <div className="absolute inset-0 hidden lg:block">
            <Image src={image} alt="" aria-hidden="true" fill sizes="100vw" className="object-cover object-right" />
            <div className="absolute inset-0 bg-linear-to-r from-white from-35% via-white/80 via-55% to-transparent" />
          </div>
        </>
      )}

      {/* grid-cols-1 + min-w-0: the 304px reCAPTCHA must not stretch the column past the screen.
          From lg the form column keeps at least 420px so its two field columns stay wide
          enough for one-line error messages; the copy column gives up the width instead. */}
      <div className={`container relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(420px,1fr)] lg:gap-12 2xl:py-[100px] ${image && !mobileImage ? "pt-2 pb-82 lg:pt-82" : "py-82"}`}>
        <div className="min-w-0">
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
          className="min-w-0 scroll-mt-24 rounded-2xl border border-white/70 bg-white/75 p-5 shadow-[0px_8px_24px_0px_#114A9F1A] backdrop-blur-md sm:p-6"
        >
          <h3 className="text-27-medium text-primary">{form.title}</h3>
          <p className="mt-2 text-18 text-paragraph">{form.subtitle}</p>

          {/* Two columns from sm (Name | Company, Email | Phone), message full width.
              gap-y-5 (20px): room for the floating error under each field, nothing reserved. */}
          <div className="mt-5 grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
            {fields.map((f) => (
              <Field key={f.key} label={f.label} htmlFor={`cq-${f.key}`} required={f.required}>
                <input
                  id={`cq-${f.key}`}
                  name={f.name}
                  type={f.type}
                  required={f.required}
                  autoComplete={f.autoComplete}
                  placeholder={f.placeholder}
                  aria-invalid={Boolean(fieldErrors[f.key])}
                  aria-describedby={`cq-${f.key}-error`}
                  onInput={inputFilterFor(f.name, f.type)}
                  onChange={clearError(f.key)}
                  className={inputClass}
                />
                <FieldError id={`cq-${f.key}-error`} message={fieldErrors[f.key]} floating />
              </Field>
            ))}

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

          <RecaptchaCheckbox className="mt-5" />
          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-6 w-full cursor-pointer rounded-[12px] bg-primary px-8 py-3 text-16 text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? <SendingText text={form.sendingText} /> : form.submitText}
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

function Field({ label, htmlFor, children, className = "", required = false }: { label: string; htmlFor: string; children: ReactNode; className?: string; required?: boolean }) {
  return (
    // relative: anchors the floating FieldError just below the input
    <div className={`relative flex min-w-0 flex-col gap-2 ${className}`}>
      <label htmlFor={htmlFor} className="text-16 text-[#333]">
        {withoutStar(label)}
        {required && <RequiredMark />}
      </label>
      {children}
    </div>
  );
}
