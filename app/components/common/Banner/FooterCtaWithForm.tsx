"use client";

import {
  useEffect,
  useState,
  type FormEvent,
} from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";
import CustomButton from "../CustomButton";
import { contactData } from "@/app/components/common/data";
import { submitFormSubmission } from "@/app/lib/form-submissions";
import SendingText from "@/app/components/common/forms/SendingText";
import FormSelect from "@/app/components/common/forms/FormSelect";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import RequiredMark, { withoutStar } from "@/app/components/common/forms/RequiredMark";
import { contactFieldForName, fieldErrorsFrom, type ContactField, type FormFieldErrors } from "@/app/lib/form-validation";
import type { FormKey } from "@/app/types/formSubmission";
import { toTitleCase } from "@/app/components/common/titleCase";

export interface FeatureItem {
  backgroundImage: string;
  mobbanner: string;
  tag: string;
  heading: string;
  highlightLast: number;
  description?: string;
  cta?: string; // omit when the form is the only action
  ctaHref?: string;
  ctaOutline?: boolean; // outlined main button instead of the filled one
  secondaryCta?: string;
  secondaryCtaHref?: string;
  ctaIcon?: string; // lucide icon name shown before the primary button text, e.g. "Phone"
  secondaryCtaIcon?: string; // lucide icon name shown before the text, e.g. "Mail"
  points?: string[];
}

/** Submitted values, keyed by each field's `name`. */
export type FormValues = Record<string, string>;

export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  options?: string[]; // for "select"
  half?: boolean; // half width beside the next half field (sm and up)
  rows?: number; // for "textarea"
}

export interface CallbackFormData {
  title: string;
  titleAs?: "h2" | "p"; // tag of the form title (default h2)
  subtitle: string;
  submitText: string;
  fields?: FormField[]; // defaults to name, email, phone, number of users
  userOptions?: string[]; // options for the default "Number of users" select
}

interface ctaProps {
  data: FeatureItem;
  descclass?: string;
  sectionspace?: string;
  /** Set to null to hide the form */
  form?: CallbackFormData | null;
  formKey?: FormKey;
  onSubmit?: (values: FormValues) => void | Promise<void>;
  /** Extra copy under the description, e.g. a line with phone and email links */
  extra?: React.ReactNode;
  /** Show `extra` after the points instead of under the description */
  extraAfterPoints?: boolean;
  /** White section, no photo: copy and a two-column checklist on the left, a bordered form card on the right */
  plain?: boolean;
  /** Error messages float below the field instead of reserving a line under every field */
  floatingErrors?: boolean;

  /** Phones: white fade from the bottom of the photo upward. Needs `--cta-ratio` (photo height ÷ width) on a parent, as CallbackSection sets. Default off. */
  mobileImageFade?: boolean;

  /** Submit with the shared CustomButton instead of the plain full-width button. Left off: the plain button, as before */
  customSubmit?: boolean;

}

const defaultUserOptions = ["1 - 10", "11 - 25", "26 - 50", "51 - 100", "100+"];

const defaultFields = (userOptions = defaultUserOptions): FormField[] => [
  { name: "name", label: "Name", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
  { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
  {
    name: "users",
    label: "Number of users",
    type: "select",
    required: true,
    placeholder: "Select number of users",
    options: userOptions,
  },
];

const defaultForm: CallbackFormData = {
  title: "Request a Call Back",
  subtitle: "Let's discuss your IT support needs",
  submitText: "Request Call Back",
};

const emptyValues = (fields: FormField[]): FormValues =>
  Object.fromEntries(fields.map((f) => [f.name, ""]));

const formCard: Variants = {
  hidden: { opacity: 0, x: 48 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 },
  },
};

const labelClass =
  "block mb-2 text-[16px] !leading-[1] text-paragraph font-normal";

const fieldClass =
  "w-full h-[48px] rounded-xl border border-[#E5E7EB] bg-[#F7F9FC] px-3 text-[16px] text-[#333] outline-none focus:border-primary";

const textareaClass =
  "w-full rounded-xl border border-[#E5E7EB] bg-[#F7F9FC] px-3 py-3 text-[16px] text-[#333] outline-none focus:border-primary resize-none placeholder:text-[#979797]";

export default function FooterCtaWithForm({
  data,
  descclass,
  sectionspace = "",
  form = defaultForm,
  formKey = "it_amc_footer_callback",
  onSubmit,
  extra,
  extraAfterPoints = false,
  plain = false,
  floatingErrors = false,
<<<<<<< HEAD
  mobileImageFade = false,
=======
  customSubmit = false,
>>>>>>> a555d57534b7e8193daeeefe75f4470a594b466a
}: ctaProps) {
  const [isMobile, setIsMobile] = useState(false);
  const fields = form ? form.fields ?? defaultFields(form.userOptions) : [];
  const [values, setValues] = useState<FormValues>(() => emptyValues(fields));
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});
  const reduceMotion = useReducedMotion();
  const FormTitle = form?.titleAs ?? "h2";

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const changeValue = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    const contactField = contactFieldForName(key);
    if (contactField && contactField !== "company") {
      setFieldErrors((current) => ({ ...current, [contactField]: undefined }));
    }
    setSubmitMessage("");
    setSubmitError(false);
  };

  const handleChange = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => changeValue(key, e.target.value);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    setSubmitting(true);
    setSubmitMessage("");
    setSubmitError(false);
    setFieldErrors({});
    try {
      const contact = {
        name: values.name ?? "",
        email: values.email ?? "",
        phone: values.phone ?? "",
        company: values.company ?? "",
      };
      const answers = Object.entries(values)
        .filter(([key, value]) => !["name", "email", "phone", "company"].includes(key.toLowerCase()) && value !== "")
        .map(([key, value]) => ({
          key,
          label: fields.find((field) => field.name === key)?.label ?? key,
          value,
        }));
      await submitFormSubmission({
        category: "service_enquiry",
        formKey,
        pageUrl: window.location.href,
        contact,
        answers,
      }, [], formElement);
      await onSubmit?.(values);
      setValues(emptyValues(fields));
      setSubmitMessage("Thanks, your request has been received.");
    } catch (cause) {
      const errors = fieldErrorsFrom(cause);
      setFieldErrors(errors);
      setSubmitError(true);
      setSubmitMessage(Object.keys(errors).length ? "" : cause instanceof Error ? cause.message : "We could not send your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const formEl = form ? (
            <motion.form
              variants={reduceMotion ? undefined : formCard}
              initial={reduceMotion ? undefined : "hidden"}
              whileInView={reduceMotion ? undefined : "show"}
              viewport={{ once: true, amount: 0.2 }}
              onSubmit={handleSubmit}
              className={plain
                ? "w-full shrink-0 rounded-2xl border border-[#E5E7EB] bg-white p-6"
                : "w-full xl:w-[542px] xl:max-w-[542px] shrink-0 rounded-[18px] border border-white/50 bg-white/40 p-6 shadow-[0_8px_32px_0_rgba(17,74,159,0.10)] backdrop-blur-xl"}
            >
              <div>
                <FormTitle className="text-primary text-24  leading-[1.333] tracking-[-0.03em]">
                  {FormTitle === "h2" ? toTitleCase(form.title) : form.title}
                </FormTitle>
                <p className="mt-1 text-paragraph text-18 leading-[1.444]">
                  {form.subtitle}
                </p>
              </div>

              <div className={`mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-3 ${floatingErrors ? "gap-y-5" : "gap-y-4"}`}>
                {fields.map((field) => {
                  const id = `cb-${field.name}`;
                  const value = values[field.name] ?? "";
                  const mappedField = contactFieldForName(field.name);
                  const required = mappedField !== "company" && field.required;
                  const label = withoutStar(field.label);
                  const errorField = mappedField && mappedField !== "company" ? mappedField as ContactField : null;
                  const errorId = `${id}-error`;
                  return (
                    <div key={field.name} className={`${field.half ? "" : "sm:col-span-2"} ${floatingErrors ? "relative" : ""}`}>
                      <label htmlFor={id} className={labelClass}>
                        {label}
                        {required && <RequiredMark />}
                      </label>

                      {field.type === "select" ? (
                        <FormSelect
                          id={id}
                          name={field.name}
                          required={required}
                          clearable={!required}
                          placeholder={field.placeholder ?? "Select an option"}
                          options={field.options ?? []}
                          value={value}
                          onChange={(v) => changeValue(field.name, v)}
                          invalid={Boolean(errorField && fieldErrors[errorField])}
                          describedBy={errorField ? errorId : undefined}
                          className={fieldClass}
                        />
                      ) : field.type === "textarea" ? (
                        <textarea
                          id={id}
                          name={field.name}
                          required={required}
                          rows={field.rows ?? 3}
                          placeholder={field.placeholder}
                          value={value}
                          onChange={handleChange(field.name)}
                          aria-invalid={Boolean(errorField && fieldErrors[errorField])}
                          aria-describedby={errorField ? errorId : undefined}
                          className={textareaClass}
                        />
                      ) : (
                        <input
                          id={id}
                          name={field.name}
                          type={field.type}
                          required={required}
                          autoComplete={field.autoComplete}
                          placeholder={field.placeholder}
                          value={value}
                          onInput={inputFilterFor(field.name, field.type)}
                          onChange={handleChange(field.name)}
                          aria-invalid={Boolean(errorField && fieldErrors[errorField])}
                          aria-describedby={errorField ? errorId : undefined}
                          className={fieldClass}
                        />
                      )}
                      {errorField && <FieldError id={errorId} message={fieldErrors[errorField]} floating={floatingErrors} />}
                    </div>
                  );
                })}

                <RecaptchaCheckbox />
                {customSubmit ? (
                  <div className="sm:col-span-2 mt-2">
                    <CustomButton
                      submit
                      disabled={submitting}
                      text={submitting ? "Sending…" : form.submitText}
                      icon="/assets/images/icons/fullarrow.svg"
                      dark
                      bgButton="bg-primary"
                      className="!w-full"
                    />
                  </div>
                ) : (
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={reduceMotion ? undefined : { scale: 1.015 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className="sm:col-span-2 mt-2 lg:mt-2 w-full h-[45px] rounded-xl
  bg-primary text-white text-[16px] leading-none
  transition-colors duration-300
  hover:bg-[#0d3a7d]
  disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? <SendingText /> : form.submitText}
                </motion.button>
                )}
                {submitMessage && (
                  <p role={submitError ? "alert" : "status"} className={`sm:col-span-2 text-sm ${submitError ? "text-red-600" : "text-green-700"}`}>
                    {submitMessage}
                  </p>
                )}
              </div>
            </motion.form>
  ) : null;

  if (plain) {
    return (
      <section className="relative overflow-hidden rounded-2xl bg-white">
        <div className="container relative z-[1] grid gap-8 py-10 xl:grid-cols-[1fr_520px] lg:items-center lg:gap-16 lg:py-[72px] 3xl:py-82">
          <div>
            {data.tag && <SectionTag text={data.tag} />}
            <div className={data.tag ? "mt-4" : ""}>
              <HeadingTag
                as="h2"
                highlightLast={data.highlightLast}
                className="text-heading md:whitespace-pre-line"
                text={data.heading}
                titlebrake="hidden "
              />
            </div>
            {data.description && (
              <p className={`text-18 text-paragraph ${descclass ?? ""} mt-4`}>{data.description}</p>
            )}
            {extra && !extraAfterPoints && <div className={`text-18 text-paragraph ${descclass ?? ""} mt-4`}>{extra}</div>}
            {data.points && data.points.length > 0 && (
              <ul className="mt-7 grid max-w-[640px] grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
                {data.points.map((item) => (
                  <li key={item} className="flex gap-4 text-18 text-paragraph">
                    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-6 w-6 lg:h-8 lg:w-8 shrink-0 text-primary">
                      <circle cx="16" cy="16" r="13" />
                      <path d="M10.5 16.5l3.5 3.5 7.5-8" />
                    </svg>
                    <span className="self-center">{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {extra && extraAfterPoints && <div className={`text-18 text-paragraph ${descclass ?? ""} mt-7`}>{extra}</div>}
            {/* {data.cta && (
              <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
                <CustomButton
                  text={data.cta}
                  dark={!data.ctaOutline}
                  bgButton={data.ctaOutline ? "bg-white" : undefined}
                  href={data.ctaHref}
                  leadingIcon={data.ctaIcon}
                  icon="/assets/images/icons/fullarrow.svg"
                />
                {data.secondaryCta && (
                  <CustomButton
                    text={data.secondaryCta}
                    dark={false}
                    bgButton="bg-white"
                    href={data.secondaryCtaHref}
                    leadingIcon={data.secondaryCtaIcon}
                    icon="/assets/images/icons/fullarrow.svg"
                  />
                )}
              </div>
            )} */}
            <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
                <CustomButton
                  text={`Call ${contactData.phone}`}
                  dark={!data.ctaOutline}
                  bgButton={data.ctaOutline ? "bg-white" : undefined}
                  href={contactData.phoneHref}
                  leadingIcon="Phone"
                  icon="/assets/images/icons/fullarrow.svg"
                />
                <CustomButton
                  text={contactData.email}
                  dark={false}
                  bgButton="bg-white"
                  href={contactData.emailHref}
                  leadingIcon="Mail"
                  icon="/assets/images/icons/fullarrow.svg"
                />
              </div>



          </div>
          {formEl}
        </div>
      </section>
    );
  }

  return (
    <section
      className={`py-8 xl:py-2 min-h-[60dvh] xl:min-h-[81.913dvh] flex items-center w-full bg-cover rounded-2xl relative overflow-hidden ${
        isMobile ? "bg-top " : "bg-right"
      }`}
      style={{
        backgroundImage: isMobile || !data.backgroundImage ? "none" : `url('${data.backgroundImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "right center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#fff",
      }}
    >
      {isMobile && data.mobbanner && (
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-3 top-3 bottom-0 rounded-2xl bg-no-repeat"
          style={{
            backgroundImage: `url('${data.mobbanner}')`,
            backgroundSize: "100% auto",
            backgroundPosition: "top center",
          }}
        />
      )}

      {/* Phones: the photo dissolves into white at its bottom, so no edge shows (like the fade built into the IT AMC mobile CTA photo).
          Same width as the photo layer and its height ÷ width ratio, so the fade ends exactly at the photo's bottom. */}
      {isMobile && data.mobbanner && mobileImageFade && (
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-3 top-3 bg-[linear-gradient(0deg,#fff_0%,#fff_3%,rgba(255,255,255,0.85)_12%,rgba(255,255,255,0.45)_24%,rgba(255,255,255,0.12)_34%,rgba(255,255,255,0)_42%)]"
          style={{ aspectRatio: "1 / var(--cta-ratio)" }}
        >
          <div className="absolute inset-x-0 -bottom-1 h-1.5 bg-white" />
        </div>
      )}

      <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,#fff_0%,#fff_38%,rgba(255,255,255,0.9)_48%,rgba(255,255,255,0.55)_60%,rgba(255,255,255,0.2)_70%,rgba(255,255,255,0)_80%)]" />

      <div className="hidden md:block 3xl:hidden absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(0deg,#fff_0%,rgba(255,255,255,0.82)_38%,rgba(255,255,255,0)_100%)]" />

      <div className="md:hidden absolute inset-0 rounded-2xl bg-[linear-gradient(180deg,transparent_0%,rgba(255,255,255,0.08)_32%,rgba(255,255,255,0.9)_56%,#fff_72%)]" />

      <div className="container relative z-10">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-10 lg:gap-8 max-md:pb-5">
          {/* ───────── Left content ───────── */}
          <div
            className={`${sectionspace} py-12 md:py-20 lg:py-52 relative xl:w-fit`}
          >
            <div className="relative flex flex-col gap-6 2xl:gap-6">
              <div>
                {data.tag && <SectionTag text={data.tag} />}
                <div className={data.tag ? "mt-4 md:mt-6.5" : ""}>
                  <HeadingTag
                    as="h2"
                    highlightLast={data.highlightLast}
                    className="text-heading md:whitespace-pre-line"
                    text={data.heading}
                    titlebrake="hidden "
                  />
                </div>
                {data.description && (
                  <p
                    className={`text-18 text-paragraph ${descclass ?? ""} mt-4 2xl:mt-6`}
                  >
                    {data.description}
                  </p>
                )}
                {extra && !extraAfterPoints && (
                  <div className={`text-18 text-paragraph ${descclass ?? ""} mt-4`}>{extra}</div>
                )}
              </div>

              {data.points && data.points.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-[max-content_max-content] w-fit gap-2 md:gap-6 xl:gap-x-[52px]">
                  {data.points.map((item, i) => (
                    <div className="flex gap-2 items-start" key={i}>
                      <div className="mt-[3px] md:mt-1 flex items-center w-5 h-5 shrink-0 rounded-full bg-primary justify-center">
                        <svg
                          width="8"
                          height="6"
                          viewBox="0 0 8 6"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M0.75 2.75L2.75 4.75L6.75 0.75"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <p className="text-primary text-18">{item}</p>
                    </div>
                  ))}
                </div>
              )}

              {extra && extraAfterPoints && (
                <div className={`text-18 text-paragraph ${descclass ?? ""}`}>{extra}</div>
              )}
            </div>

            {data.cta && (
            <div className="pt-6 md:pt-8 flex flex-col md:flex-row md:items-center gap-4">
              <CustomButton
                text={data.cta}
                dark={!data.ctaOutline}
                bgButton={data.ctaOutline ? "bg-white" : undefined}
                href={data.ctaHref}
                leadingIcon={data.ctaIcon}
                icon="/assets/images/icons/fullarrow.svg"
              />
              {data.secondaryCta && (
                <CustomButton
                  text={data.secondaryCta}
                  dark={false}
                  bgButton="bg-white"
                  href={data.secondaryCtaHref}
                  leadingIcon={data.secondaryCtaIcon}
                  icon="/assets/images/icons/fullarrow.svg"
                />
              )}
            </div>
            )}
          </div>

          {/* ───────── Right glass form card ───────── */}
          {formEl}
        </div>
      </div>
    </section>
  );
}
