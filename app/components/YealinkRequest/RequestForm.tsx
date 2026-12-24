"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { submitFormElement } from "@/app/lib/form-submissions";
import SendingText from "@/app/components/common/forms/SendingText";
import FormSelect, { focusFirstInvalid } from "@/app/components/common/forms/FormSelect";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import { fieldErrorsFrom, validateNumberControls, type FormFieldErrors } from "@/app/lib/form-validation";
import CalendarField from "@/app/components/common/forms/CalendarField";
import type { RequestFormData } from "./data";

type Status = "idle" | "sending" | "error";

const fieldCls =
  "w-full rounded-[10px] border border-[#e3eff6] bg-white px-[14px] py-3 text-[15.5px] text-[#111] outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-[#8a8a8a] focus:border-primary focus:shadow-[0_0_0_3px_rgb(17_74_159/0.15)]";
const invalidCls = "[&_:invalid]:border-[#c41a1a] [&_button:has(~select:invalid)]:border-[#c41a1a]";
const labelCls = "text-[14px] text-[#111]";
const errCls = "m-0 text-[14px] text-[#c41a1a]";
const chipCls =
  "inline-block rounded-[10px] border border-[#D3D3D3] bg-white px-3.5 py-[9px] text-[14.5px] text-[#111] transition-colors duration-200 peer-checked:border-primary peer-checked:bg-[#eef5ff] peer-checked:text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary";

function Legend({ n, text }: { n: number; text: string }) {
  return (
    <legend className="mb-3 flex items-center gap-3 p-0 text-[19px] font-medium tracking-[-0.02em] text-[#111]">
      <span className="grid size-8 place-items-center rounded-lg bg-primary text-[14px] text-white">{n}</span>
      {text}
    </legend>
  );
}

const Req = () => <i aria-hidden="true" className="not-italic text-[#c41a1a]"> *</i>;

// Today as yyyy-mm-dd in the visitor's time zone
const today = () => {
  const t = new Date();
  return new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

// Finds the model a ?product= link refers to, e.g. "Yealink VCM36-W" -> Accessories / VCM36-W (longest match wins)
function matchProduct(categories: Record<string, string[]>, product: string) {
  const p = product.replace(/^Yealink\s+/i, "").toLowerCase();
  let best: { category: string; model: string } | null = null;
  for (const [category, models] of Object.entries(categories)) {
    for (const model of models) {
      const m = model.toLowerCase();
      if (p.startsWith(m) && (!best || m.length > best.model.length)) best = { category, model };
    }
  }
  return best;
}

// Messages for number inputs that fail the browser check: the shared min/max/step rules,
// plus input the browser could not read as a number at all (e.g. just "-" or "e").
function numberFieldErrors(form: HTMLFormElement): FormFieldErrors {
  const errors = validateNumberControls(form);
  for (const el of Array.from(form.querySelectorAll<HTMLInputElement>("input[type=number]"))) {
    if (el.validity.badInput && !errors[el.name]) {
      const label = el.labels?.[0]?.textContent?.trim() || el.name;
      errors[el.name] = `Enter a valid number for ${label.toLowerCase()}.`;
    }
  }
  return errors;
}

// Yealink quote or demo request: category, products, a choice chip group, then contact details.
// On success the visitor is sent to the thank-you page.
export default function RequestForm({ data }: { data: RequestFormData }) {
  const router = useRouter();
  const [category, setCategory] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [minDate, setMinDate] = useState<string>();
  const [status, setStatus] = useState<Status>("idle");
  const [tried, setTried] = useState(false);
  const [productsErr, setProductsErr] = useState(false);
  const [dateErr, setDateErr] = useState(false);
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});

  // Set in the browser so the server render and the visitor's date never disagree.
  // A link such as ?product=Yealink%20VCM36-W opens with that product ticked.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time setup from the browser clock and URL */
    setMinDate(today());
    const product = new URLSearchParams(window.location.search).get("product");
    const match = product ? matchProduct(data.categories, product) : null;
    if (match) {
      setCategory(match.category);
      setPicked([match.model]);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [data.categories]);

  const models = category ? data.categories[category] ?? [] : [];

  const toggle = (model: string) => {
    setPicked((cur) => (cur.includes(model) ? cur.filter((m) => m !== model) : [...cur, model]));
    setProductsErr(false);
  };

  const clearError = (name: string) => setFieldErrors((cur) => ({ ...cur, [name]: undefined }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const ok = form.checkValidity();
    const productsOk = !data.productsRequired || picked.length > 0;
    // Demo date (site calendar pop-up, sent in a hidden input): required, today or later
    const dateOk = !data.date || (date !== "" && (!minDate || date >= minDate));
    setTried(true);
    setProductsErr(Boolean(category) && !productsOk);
    setDateErr(!dateOk);
    if (!ok || !productsOk || !dateOk) {
      // Number fields (quantities, rooms) get their own message, e.g. "Number of rooms
      // must be at least 1.", instead of the generic "fill in the highlighted fields".
      const numberErrors = numberFieldErrors(form);
      setFieldErrors(numberErrors);
      const invalidControls = Array.from(form.querySelectorAll<HTMLElement>("input:invalid, select:invalid, textarea:invalid"));
      const onlyNumbers =
        productsOk && invalidControls.length > 0 && invalidControls.every((el) => el instanceof HTMLInputElement && el.type === "number");
      setMessage(onlyNumbers ? Object.values(numberErrors).join(" ") : data.invalidText);
      if (!focusFirstInvalid(form)) {
        if (!productsOk) form.querySelector<HTMLElement>("input[name=products]")?.focus();
        else if (!dateOk) document.getElementById("r-date")?.focus();
      }
      return;
    }

    setMessage("");
    setFieldErrors({});
    setStatus("sending");
    try {
      await submitFormElement(form, data.submission);
      router.push(data.thankYouUrl);
    } catch (cause) {
      setStatus("error");
      const errors = fieldErrorsFrom(cause);
      setFieldErrors(errors);
      setMessage(Object.keys(errors).length ? "" : cause instanceof Error ? cause.message : data.errorText);
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className={`grid grid-cols-1 gap-8 rounded-2xl border border-[#e3e8f0] bg-white p-[clamp(20px,3vw,36px)] ${tried ? invalidCls : ""}`}>
      <fieldset className="m-0 grid min-w-0 gap-4 border-0 p-0">
        <Legend n={1} text={data.needsLegend} />
        <p className=" text-16 text-paragraph">{data.needsHint}</p>

        <div className="grid gap-1.5">
          <label htmlFor="r-category" className={labelCls}>
            {data.categoryLabel}
            <Req />
          </label>
          <FormSelect
            id="r-category"
            name="category"
            required
            placeholder={data.categoryEmpty}
            options={Object.keys(data.categories)}
            value={category}
            onChange={(v) => {
              setCategory(v);
              setPicked([]);
              setProductsErr(false);
            }}
            className={fieldCls}
          />
        </div>

        {category && (
          <div className="grid gap-2">
            <p className={labelCls}>
              {data.productsLabel}
              {data.productsRequired && <Req />}
            </p>
            <p className="text-[14px] text-paragraph">{data.productsHint}</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {models.map((model, i) => {
                const on = picked.includes(model);
                const name = `Yealink ${model}`;
                return (
                  <div
                    key={model}
                    className={`flex min-h-[50px] items-center justify-between gap-3 rounded-[10px] border px-3.5 py-2 transition-colors ${on ? "border-primary bg-[#eef5ff]" : "border-[#e3e8f0] bg-white"}`}
                  >
                    <label htmlFor={`r-p-${i}`} className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-[15px] text-[#111]">
                      <input
                        id={`r-p-${i}`}
                        type="checkbox"
                        name="products"
                        value={name}
                        checked={on}
                        onChange={() => toggle(model)}
                        className="size-[18px] flex-none cursor-pointer accent-primary"
                      />
                      <span className="truncate">{name}</span>
                    </label>
                    {data.quantities && on && (
                      <>
                        <label htmlFor={`r-q-${i}`} className="sr-only">
                          Quantity of {name}
                        </label>
                        <input
                          id={`r-q-${i}`}
                          type="number"
                          name={`Quantity: ${name}`}
                          min={1}
                          step={1}
                          defaultValue={1}
                          inputMode="numeric"
                          onChange={() => clearError(`Quantity: ${name}`)}
                          className="w-[72px] flex-none rounded-lg border border-[#d3dbe6] bg-white px-2 py-1.5 text-center text-[15px] text-[#111] outline-none focus:border-primary"
                        />
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            {productsErr && <p className={errCls}>{data.productsError}</p>}
            {Object.entries(fieldErrors)
              .filter(([key, value]) => key.startsWith("Quantity: ") && value)
              .map(([key, value]) => (
                <p key={key} role="alert" className={errCls}>{value}</p>
              ))}
          </div>
        )}

        <div className="grid gap-2" role="radiogroup" aria-labelledby="r-choice-label">
          <p id="r-choice-label" className={labelCls}>
            {data.choice.label}
          </p>
          <div className="flex flex-wrap gap-2">
            {data.choice.options.map((o) => (
              <label key={o} className="relative cursor-pointer">
                <input type="radio" name={data.choice.name} value={o} defaultChecked={o === data.choice.default} className="peer absolute inset-0 m-0 cursor-pointer opacity-0" />
                <span className={chipCls}>{o}</span>
              </label>
            ))}
          </div>
        </div>

        {data.rooms && (
          <div className="relative grid gap-1.5 sm:max-w-[calc(50%-7px)]">
            <label htmlFor="r-rooms" className={labelCls}>
              {data.rooms.label}
            </label>
            <input
              id="r-rooms"
              name="rooms"
              type="number"
              min={1}
              step={1}
              inputMode="numeric"
              placeholder={data.rooms.placeholder}
              aria-invalid={Boolean(fieldErrors.rooms)}
              aria-describedby="r-rooms-error"
              onChange={() => clearError("rooms")}
              className={fieldCls}
            />
            <FieldError id="r-rooms-error" message={fieldErrors.rooms} floating />
          </div>
        )}
      </fieldset>

      <fieldset className="m-0 grid min-w-0 gap-4 border-0 p-0">
        <Legend n={2} text={data.detailsLegend} />
        {/* gap-y-5 (20px): room for the floating error under each field, nothing reserved */}
        <div className="grid grid-cols-1 gap-x-3.5 gap-y-5 sm:grid-cols-2">
          {(
            [
              { name: "name", label: "Name", type: "text", auto: "name" },
              { name: "company", label: "Company name", type: "text", auto: "organization" },
              { name: "email", label: "Email", type: "email", auto: "email" },
              { name: "phone", label: "Contact number", type: "tel", auto: "tel", placeholder: "+971" },
            ] as const
          ).map((f) => (
            <div key={f.name} className="relative grid min-w-0 content-start gap-1.5">
              <label htmlFor={`r-${f.name}`} className={labelCls}>
                {f.label}
                <Req />
              </label>
              <input
                id={`r-${f.name}`}
                name={f.name}
                type={f.type}
                required
                autoComplete={f.auto}
                placeholder={"placeholder" in f ? f.placeholder : undefined}
                aria-invalid={Boolean(fieldErrors[f.name])}
                aria-describedby={`r-${f.name}-error`}
                onInput={inputFilterFor(f.name, f.type)}
                onChange={() => clearError(f.name)}
                className={fieldCls}
              />
              <FieldError id={`r-${f.name}-error`} message={fieldErrors[f.name]} floating />
            </div>
          ))}
          {data.date && (
            <div className="relative grid min-w-0 content-start gap-1.5">
              <label htmlFor="r-date" className={labelCls}>
                {data.date.label}
                <Req />
              </label>
              <CalendarField
                id="r-date"
                name="date"
                value={date}
                onChange={(next) => {
                  setDate(next);
                  setDateErr(false);
                }}
                min={minDate}
                invalid={dateErr}
                describedBy="r-date-error"
                dialogLabel={`Choose the ${data.date.label.toLowerCase()}`}
                className={`${fieldCls} cursor-pointer`}
              />
              <FieldError id="r-date-error" message={dateErr ? data.date.error : undefined} floating />
            </div>
          )}
          <div className="grid gap-1.5 sm:col-span-2">
            <label htmlFor="r-message" className={labelCls}>
              {data.messageLabel}
            </label>
            <textarea id="r-message" name="message" rows={3} className={`${fieldCls} resize-y`} />
          </div>
        </div>
      </fieldset>

      <div className="grid gap-3">
        <RecaptchaCheckbox />
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[50px] bg-primary px-8 py-4 text-[16px] font-medium text-white shadow-[0_0_2px_0_#0000000a,0_8px_8px_0_#00000014] transition-colors hover:bg-[#152d7a] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:justify-self-start"
        >
          {status === "sending" ? <SendingText text={data.sendingText} /> : data.submitText}
          <ArrowRight strokeWidth={1.6} aria-hidden className="size-5" />
        </button>
        {message && (
          <p role="alert" className={errCls}>
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
