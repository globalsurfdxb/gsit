"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, X } from "lucide-react";
import { popups, type PopupField } from "./popupConfig";
import { submitFormElement } from "@/app/lib/form-submissions";
import SendingText from "@/app/components/common/forms/SendingText";
import FormSelect from "@/app/components/common/forms/FormSelect";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import RequiredMark, { withoutStar } from "@/app/components/common/forms/RequiredMark";
import { contactFieldForName, fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";

import { toTitleCase } from "@/app/components/common/titleCase";
const OPEN_EVENT = "popup:open";

/** Open a popup from any code: openPopup("enquiry", { interest: "Backup health review" }) */
export function openPopup(id: string, preset: Record<string, string> = {}) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { id, preset } }));
}

const fieldCls =
  "w-full rounded-lg border border-[#D3D3D3] bg-white px-4 text-[16px] text-paragraph outline-none focus:border-primary focus:ring-1 ";
const labelCls = "block mb-2 text-[14px] text-paragraph";

function Field({ f, preset, errors, onChange }: {
  f: PopupField;
  preset?: string;
  errors: FormFieldErrors;
  onChange: (field: keyof FormFieldErrors) => void;
}) {
  const id = `popup-${f.name}`;
  const mappedField = contactFieldForName(f.name);
  const required = mappedField !== "company" && f.required;
  const errorField = mappedField && mappedField !== "company" ? mappedField : null;
  const errorId = `${id}-error`;
  return (
    <div className={`relative ${f.half ? "" : "sm:col-span-2"}`}>
      <label htmlFor={id} className={labelCls}>
        {withoutStar(f.label)}
        {required && <RequiredMark />}
      </label>
      {f.type === "select" ? (
        <FormSelect
          id={id}
          name={f.name}
          required={required}
          options={f.options ?? []}
          defaultValue={preset && f.options?.includes(preset) ? preset : f.options?.[0]}
          onChange={() => errorField && onChange(errorField)}
          invalid={Boolean(errorField && errors[errorField])}
          describedBy={errorField ? errorId : undefined}
          className={`${fieldCls} h-[50px]`}
        />
      ) : f.type === "textarea" ? (
        <textarea id={id} name={f.name} defaultValue={preset} required={required} placeholder={f.placeholder} rows={4} className={`${fieldCls} py-3`} />
      ) : (
        <input id={id} name={f.name} type={f.type} defaultValue={preset} required={required} placeholder={f.placeholder} aria-invalid={Boolean(errorField && errors[errorField])} aria-describedby={errorField ? errorId : undefined} onInput={inputFilterFor(f.name, f.type)} onChange={() => errorField && onChange(errorField)} className={`${fieldCls} h-[50px]`} />
      )}
      {errorField && <FieldError id={errorId} message={errors[errorField]} floating />}
    </div>
  );
}

export default function PopupHost() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<{ id: string; preset: Record<string, string>; n: number } | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});

  const config = active ? popups[active.id] : null;

  // open: from data attributes, legacy #enquire links, or openPopup()
  useEffect(() => {
    const open = (id: string, preset: Record<string, string> = {}) => {
      if (!popups[id]) return;
      setStatus("idle");
      setFieldErrors({});
      setErrorMessage("");
      setActive((prev) => ({ id, preset, n: (prev?.n ?? 0) + 1 }));
    };

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(
        '[data-popup], [data-enquiry], a[href="#enquire"], a[href^="#popup-"], [data-href="#enquire"], [data-href^="#popup-"]'
      );
      if (!el) return;
      e.preventDefault();
      e.stopPropagation();

      const preset: Record<string, string> = {};
      if (el.dataset.interest) preset.interest = el.dataset.interest; // legacy
      for (const [k, v] of Object.entries(el.dataset)) {
        // data-preset-interest="x"  ->  { interest: "x" }
        if (k.startsWith("preset") && v) {
          const name = k.slice(6);
          preset[name.charAt(0).toLowerCase() + name.slice(1)] = v;
        }
      }
      // data-href: a button carrying the link target (CustomButton with hideUrl)
      const hash = (el.getAttribute("data-href") ?? el.getAttribute("href"))?.match(/^#popup-(.+)$/)?.[1];
      open(el.dataset.popup ?? hash ?? "enquiry", preset);
    };

    const onEvent = (e: Event) => {
      const { id, preset } = (e as CustomEvent).detail;
      open(id, preset);
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener(OPEN_EVENT, onEvent);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(OPEN_EVENT, onEvent);
    };
  }, []);

  // Opened with show(), not showModal(): showModal() puts the dialog in the browser's
  // top layer, and reCAPTCHA's image challenge (appended to <body>) can never sit above it.
  // The modal behaviour (backdrop, Esc, locked page, focus) is handled here instead.
  const [isOpen, setIsOpen] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);

  // show the dialog after the new content has rendered
  useEffect(() => {
    const d = dialogRef.current;
    if (active && d && !d.open) {
      openerRef.current = document.activeElement as HTMLElement | null;
      d.show();
      setIsOpen(true);
      document.documentElement.style.overflow = "hidden";
      d.querySelector<HTMLElement>('input, [role="combobox"], textarea')?.focus();
    }
  }, [active]);

  const close = () => {
    dialogRef.current?.close();
    setIsOpen(false);
    document.documentElement.style.overflow = "";
    openerRef.current?.focus?.();
  };

  // While open: Esc closes, and the site content is locked (inert). The reCAPTCHA
  // challenge lives outside #site-content, so it stays clickable.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) close(); // an open dropdown handles Esc itself
    };
    document.addEventListener("keydown", onKey);
    const site = document.getElementById("site-content");
    site?.setAttribute("inert", "");
    return () => {
      document.removeEventListener("keydown", onKey);
      site?.removeAttribute("inert");
    };
  }, [isOpen]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!config || !active) return;
    setStatus("sending");
    setErrorMessage("");
    setFieldErrors({});
    try {
      await submitFormElement(e.currentTarget, {
        category: "general_enquiry",
        formKey: "general_enquiry_popup",
      });
      setStatus("done");
    } catch (cause) {
      setStatus("error");
      const errors = fieldErrorsFrom(cause);
      setFieldErrors(errors);
      setErrorMessage(Object.keys(errors).length ? "" : cause instanceof Error ? cause.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <>
    {/* Our own backdrop (::backdrop only exists with showModal()) */}
    <div
      aria-hidden="true"
      onClick={close}
      className={`fixed inset-0 z-[999] bg-[rgb(10_31_68/0.6)] transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    />
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-modal="true"
      aria-labelledby="popup-title"
      className="enquiry-dialog fixed inset-0 z-[1000] m-auto w-[calc(100%-32px)] max-w-[520px] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-2xl bg-white p-6 md:p-9"
    >
      {config && active && (
        <>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF2FF] text-primary"
          >
            <X className="h-4 w-4" />
          </button>

          <h2 id="popup-title" className="text-primary text-[28px] leading-[1.2] tracking-[-3%]">
            {toTitleCase(config.title)}
          </h2>
          {config.description && (
            <p className="mt-2 pr-10 text-paragraph text-17">{config.description}</p>
          )}

          {status === "done" ? (
            <p className="mt-8 rounded-lg bg-bgF5F9FC p-5 text-primary text-17">
              {config.successMessage}
            </p>
          ) : (
            <form
              key={`${active.id}-${active.n}`}
              onSubmit={onSubmit}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {config.fields.map((f) => (
                <Field
                  key={f.name}
                  f={f}
                  preset={active.preset[f.name]}
                  errors={fieldErrors}
                  onChange={(field) => {
                    setFieldErrors((current) => ({ ...current, [field]: undefined }));
                    setStatus("idle");
                    setErrorMessage("");
                  }}
                />
              ))}

              <RecaptchaCheckbox className="sm:col-span-2" />
              <button
                type="submit"
                disabled={status === "sending"}
                className="sm:col-span-2 flex h-[58px] w-full items-center justify-center gap-2 rounded-full bg-primary text-white text-[16px] transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === "sending" ? <SendingText /> : config.submitLabel}
                <ArrowRight className="h-5 w-5" />
              </button>

              {status === "error" && !Object.keys(fieldErrors).length && (
                <p role="alert" className="sm:col-span-2 text-[14px] text-colorred">
                  {errorMessage}
                </p>
              )}
            </form>
          )}
        </>
      )}
    </dialog>
    </>
  );
}
