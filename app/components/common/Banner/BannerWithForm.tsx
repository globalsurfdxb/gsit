"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import CustomButton from "@/app/components/common/CustomButton";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";
import { submitFormSubmission } from "@/app/lib/form-submissions";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import { fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";
import type { FormKey } from "@/app/types/formSubmission";

/* ----------------------------- types ----------------------------- */

export interface ButtonItem {
  text: string;
  icon: string; // lucide icon name or image path (same as BannerMain)
  hoverScroll?: boolean;
  bgButton: string;
  dark: boolean;
  href: string;
}

export interface PointsItem {
  value?: string;
  desc?: string;
}

export interface FormData {
  title: string;
  subtitle: string;
  submitText: string;
  userOptions: string[];
}

export interface BannerFormItem {
  tag: string;
  heading: string;
  highlightLast: number;
  description: string;
  backgroundImage: string;
  mobbanner: string;
  buttons: ButtonItem[];
  points?: PointsItem[];
  form: FormData;
}

interface BannerWithFormProps {
  bannerData: BannerFormItem;
  descstyle?: string;
  classpointdes?: string;
  formKey: FormKey;
  onSubmit?: (values: FormValues) => void | Promise<void>;
}

export interface FormValues {
  name: string;
  email: string;
  phone: string;
  users: string;
}

/* --------------------------- animations --------------------------- */

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const formCard: Variants = {
  hidden: { opacity: 0, x: 48 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 },
  },
};

/* --------------------------- shared styles --------------------------- */

const labelClass = "block text-[14px] lg:text-16 3xl:text-[16px] text-paragraph mb-2";
const fieldClass =
  "w-full h-12 3xl:h-[48px] rounded-lg border border-[#E5E5E5] bg-white/70 px-3 text-[14px] lg:text-16 text-paragraph outline-none transition-all duration-300 focus:border-primary focus:bg-white ";

/* --------------------------- component --------------------------- */

export default function BannerWithForm({
  bannerData,
  descstyle,
  classpointdes,
  formKey,
  onSubmit,
}: BannerWithFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    phone: "",
    users: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});
  const reduceMotion = useReducedMotion();

  const handleChange =
    (key: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setValues((prev) => ({ ...prev, [key]: e.target.value }));
      if (key === "name" || key === "email" || key === "phone") {
        setFieldErrors((current) => ({ ...current, [key]: undefined }));
      }
      setSubmitMessage("");
      setSubmitError(false);
    };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    setSubmitting(true);
    setSubmitMessage("");
    setSubmitError(false);
    setFieldErrors({});
    try {
      await submitFormSubmission({
        category: "callback_request",
        formKey,
        pageUrl: window.location.href,
        contact: { name: values.name, email: values.email, phone: values.phone },
        answers: [{ key: "users", label: "Number of users", value: values.users }],
      }, [], formElement);
      await onSubmit?.(values);
      setValues({ name: "", email: "", phone: "", users: "" });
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

  const { form } = bannerData;

  return (
    <section className="rounded-2xl">
      {/* Phones: image on top, fading into the content below. Tablet and up use the background image. */}
      {bannerData.mobbanner && (
        <div className="relative md:hidden">
          <Image src={bannerData.mobbanner} width={300} height={400} alt="" className="w-full rounded-t-2xl" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bottom-[-1px]"
            style={{
              backgroundImage:
                "linear-gradient(0deg, rgb(255, 255, 255) 1%, rgb(255 255 255 / 0%) 25%, rgb(255 255 255 / 0%) 60%)",
            }}
          />
        </div>
      )}
    <div
      className="xl:min-h-[79.44dvh] 3xl:min-h-[765px] flex items-center w-full md:rounded-2xl relative overflow-hidden xl:mt-[11px] md:bg-cover md:bg-right md:bg-no-repeat md:bg-[image:var(--banner-bg)]"
      style={{ "--banner-bg": `url('${bannerData.backgroundImage}')` } as React.CSSProperties}
    >
      {/* desktop white fade from the left (image -> content) */}
      <div
        className="hidden md:block absolute inset-0 rounded-2xl pointer-events-none md:max-w-[100%] 2xl:max-w-[62%]"
        style={{
          backgroundImage:
            "linear-gradient(270.05deg, #e3e2e400 .04%, #ffffffad 28.62%, #fff 55.84% 93.96%)",
        }}
      />

      <div
        className="container rounded-b-2xl lg:rounded-b-2xlrelative bg-white md:!bg-none md:!bg-transparent"
        style={{
          backgroundImage:
            "linear-gradient(0deg,#FFFFFF 0%, #FFFFFF 68.14%, rgba(255, 255, 255, 0) 96.96%)",
        }}
      >
        <motion.div
          variants={container}
          initial={reduceMotion ? "show" : "hidden"}
          animate="show"
          className="py-4 md:py-52 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-6 xl:gap-12 3xl:gap-[100px]"
        >
          {/* ------------------------- LEFT CONTENT ------------------------- */}
          <div className="relative lg:w-[58%] 3xl:w-[57.47%]">
            <motion.div variants={fadeUp}>
              <SectionTag text={bannerData.tag} />
            </motion.div>

            <motion.div variants={fadeUp} className="my-4 md:mt-[26px]">
              <HeadingTag
                as="h1"
                highlightLast={bannerData.highlightLast}
                text={bannerData.heading}
              />
            </motion.div>

            <motion.p
              variants={fadeUp}
              className={`${descstyle ?? ""} text-paragraph text-[16px] lg:text-[18px] 3xl:text-[24px] leading-[1.625] lg:leading-[1.778] 3xl:leading-[1.334] tracking-[-3%]`}
            >
              {bannerData.description}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col md:flex-row items-center gap-4 md:gap-8 pt-52"
            >
              {bannerData.buttons.map((btn, i) => (
                <CustomButton
                  key={i}
                  text={btn.text}
                  icon={btn.icon}
                  bgButton={btn.bgButton}
                  dark={btn.dark}
                  href={btn.href}
                  hoverScroll={btn.hoverScroll}
                />
              ))}
            </motion.div>

            {bannerData.points && bannerData.points.length > 1 && (
              <motion.div
                variants={fadeUp}
                className="mt-52 grid grid-cols-2 lg:flex   gap-4 3xl:gap-7 3xl:gap-10.5"
              >
                {bannerData.points.map((point, i) => (
                  <div key={i} className={`${classpointdes ?? ""} lg:flex-1`}>
                    <p className="text-primary text-24 lg:!text-[16px] xl:!text-[20px] 2xl:text-[24px] font-medium !leading-[1.6] lg:!leading-[1.3334] tracking-[-3%]">
                      {point.value}
                    </p>
                    <p className="mt-2 text-paragraph text-[16px] lg:text-[14px] xl:text-[16px] font-medium lg:font-normal xl:!whitespace-pre-line">
                      {point.desc}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* ------------------------- RIGHT FORM CARD ------------------------- */}
          <motion.form
            variants={formCard}
            onSubmit={handleSubmit}
            className="w-full lg:w-[42%] lg:max-w-[540px] 3xl:max-w-[540px] rounded-2xl border border-white/50 bg-white/55 p-5 lg:p-6 shadow-[0_8px_32px_0_rgba(17,74,159,0.10)] backdrop-blur-xl"
          >
            <h2 className="text-primary text-[22px] lg:text-[24px] font-medium leading-[1.2] tracking-[-3%]">
              {form.title}
            </h2>
            <p className="mt-1 text-paragraph text-[14px] lg:text-[16px]">{form.subtitle}</p>

            <div className="mt-5 flex flex-col gap-4">
              <div>
                <label htmlFor="cb-name" className={labelClass}>
                  Name
                </label>
                <input
                  id="cb-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange("name")}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby="cb-name-error"
                  className={fieldClass}
                />
                <FieldError id="cb-name-error" message={fieldErrors.name} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cb-email" className={labelClass}>
                    Work email
                  </label>
                  <input
                    id="cb-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange("email")}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby="cb-email-error"
                    className={fieldClass}
                  />
                  <FieldError id="cb-email-error" message={fieldErrors.email} />
                </div>
                <div>
                  <label htmlFor="cb-phone" className={labelClass}>
                    Phone number
                  </label>
                  <input
                    id="cb-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={values.phone}
                    onChange={handleChange("phone")}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    aria-describedby="cb-phone-error"
                    className={fieldClass}
                  />
                  <FieldError id="cb-phone-error" message={fieldErrors.phone} />
                </div>
              </div>

              <div>
                <label htmlFor="cb-users" className={labelClass}>
                  Number of users
                </label>
                <div className="relative">
                  <select
                    id="cb-users"
                    required
                    value={values.users}
                    onChange={handleChange("users")}
                    className={`${fieldClass} appearance-none pr-10 cursor-pointer ${
                      values.users ? "" : "text-paragraph/80"
                    }`}
                  >
                    <option value="" disabled>
                      Select number of users
                    </option>
                    {form.userOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-paragraph"
                    strokeWidth={1.5}
                  />
                </div>
              </div>

              <RecaptchaCheckbox />
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={reduceMotion ? undefined : { scale: 1.015 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                className="mt-1 h-[45px] w-full rounded-lg bg-primary text-white text-[14px] lg:text-[16px] font-medium shadow-[0_6px_16px_rgba(17,74,159,0.25)] transition-colors duration-300 hover:bg-[#0d3a7d] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? "Sending..." : form.submitText}
              </motion.button>
              {submitMessage && (
                <p role={submitError ? "alert" : "status"} className={`text-sm ${submitError ? "text-red-600" : "text-green-700"}`}>
                  {submitMessage}
                </p>
              )}
            </div>
          </motion.form>
        </motion.div>
      </div>
    </div>
    </section>
  );
}
