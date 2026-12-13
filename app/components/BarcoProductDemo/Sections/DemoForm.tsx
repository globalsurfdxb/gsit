"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { submitFormElement } from "@/app/lib/form-submissions";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import { fieldErrorsFrom, type FormFieldErrors } from "@/app/lib/form-validation";

export interface DemoFormData {
  endpoint: string;
  detailsLegend: string;
  productsLegend: string;
  availabilityLegend: string;
  locations: string[];
  products: string[];
  times: string[];
  hint: string;
  submitText: string;
  sendingText: string;
  productsError: string;
  dateError: string;
  invalidText: string;
  errorText: string;
  successTitle: string;
  successText: string;
}

type Status = "idle" | "sending" | "done" | "error";

const fieldCls =
  "w-full rounded-[10px] border border-[#e3eff6] bg-white px-[14px] py-3 text-[15.5px] text-[#111] outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-[#8a8a8a] focus:border-primary focus:shadow-[0_0_0_3px_rgb(17_74_159/0.15)]";
const invalidCls = "[&_:invalid]:border-[#c41a1a]";
const legendCls = "mb-3 p-0 text-[17px] font-medium tracking-[-0.02em] text-[#111]";
const errCls = "m-0 text-[14px] text-[#c41a1a]";

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const displayDate = (value: string) => {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  return `${day}-${month}-${year}`;
};

function Field({ id, label, children, required = true }: { id: string; label: string; children: React.ReactNode; required?: boolean }) {
  return (
    // relative: anchors a floating FieldError just below the input, inside the row gap
    <div className="relative grid min-w-0 content-start gap-1.5">
      <label htmlFor={id} className="text-[14px] text-[#111]">
        {label} {required && <i className="not-italic text-[#c41a1a]">*</i>}
      </label>
      {children}
    </div>
  );
}

function Select({ id, name, options }: { id: string; name: string; options: string[] }) {
  return (
    <div className="relative">
      <select id={id} name={name} required defaultValue="" className={`${fieldCls} appearance-none pr-10`}>
        <option value="" disabled>
          Select
        </option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown
        strokeWidth={1}
        className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-paragraph"
      />
    </div>
  );
}

export default function DemoForm({ data }: { data: DemoFormData }) {
  const [status, setStatus] = useState<Status>("idle");
  const [tried, setTried] = useState(false);
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FormFieldErrors>({});
  const [productsErr, setProductsErr] = useState(false);
  const [dateErr, setDateErr] = useState(false);
  const [dateValue, setDateValue] = useState("");
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calendarPlacement, setCalendarPlacement] = useState<"above" | "below">("below");
  const [calendarMaxHeight, setCalendarMaxHeight] = useState<number>();
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  // Earliest bookable date is tomorrow
  const [minDate] = useState(() => {
    const t = new Date();
    t.setDate(t.getDate() + 1);
    return iso(t);
  });
  const doneRef = useRef<HTMLDivElement>(null);
  const datePickerRef = useRef<HTMLDivElement>(null);
  const dateTriggerRef = useRef<HTMLButtonElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  useEffect(() => {
    if (!calendarOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!datePickerRef.current?.contains(event.target as Node)) setCalendarOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCalendarOpen(false);
    };
    const closeOnPageScroll = () => setCalendarOpen(false);

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("scroll", closeOnPageScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("scroll", closeOnPageScroll);
    };
  }, [calendarOpen]);

  useEffect(() => {
    if (!calendarOpen) return;

    const frame = requestAnimationFrame(() => {
      const trigger = dateTriggerRef.current?.getBoundingClientRect();
      const calendar = calendarRef.current?.getBoundingClientRect();
      if (!trigger || !calendar) return;

      const spaceAbove = trigger.top - 8;
      const spaceBelow = window.innerHeight - trigger.bottom - 8;
      const placement = spaceBelow < calendar.height && spaceAbove > spaceBelow ? "above" : "below";
      setCalendarPlacement(placement);
      const availableSpace = placement === "above" ? spaceAbove : spaceBelow;
      setCalendarMaxHeight(Math.min(window.innerHeight - 24, Math.max(120, availableSpace)));
    });

    return () => cancelAnimationFrame(frame);
  }, [calendarOpen, visibleMonth]);

  const dateOk = (value: string) => {
    if (!value) return false;
    const day = new Date(`${value}T12:00:00`).getDay();
    return value >= minDate && day !== 0 && day !== 6;
  };

  const firstOfMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  const firstWeekday = firstOfMonth.getDay();
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
  const calendarCellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
  const calendarDays = Array.from({ length: calendarCellCount }, (_, index) => {
    const dayNumber = index - firstWeekday + 1;
    return dayNumber >= 1 && dayNumber <= daysInMonth
      ? new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), dayNumber)
      : null;
  });
  const minMonth = new Date(`${minDate}T12:00:00`);
  const canGoToPreviousMonth =
    visibleMonth.getFullYear() * 12 + visibleMonth.getMonth() > minMonth.getFullYear() * 12 + minMonth.getMonth();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setCalendarOpen(false);
    const form = e.currentTarget; // capture before the await
    const date = form.querySelector<HTMLInputElement>('input[name="date"]')?.value ?? "";
    const ok = form.checkValidity();
    const prod = form.querySelectorAll("input[name=products]:checked").length > 0;
    const dv = dateOk(date);

    setTried(true);
    setProductsErr(!prod);
    setDateErr(!dv);
    if (!ok || !prod || !dv) {
      setMessage(data.invalidText);
      const invalidControl = form.querySelector<HTMLElement>(":invalid");
      if (invalidControl) invalidControl.focus();
      else if (!dv) document.getElementById("date-picker-trigger")?.focus();
      return;
    }

    setMessage("");
    setFieldErrors({});
    setStatus("sending");
    try {
      await submitFormElement(form, {
        category: "demo_request",
        formKey: "barco_demo_request",
      });
      setStatus("done");
    } catch (cause) {
      setStatus("error");
      const errors = fieldErrorsFrom(cause);
      setFieldErrors(errors);
      setMessage(Object.keys(errors).length ? "" : cause instanceof Error ? cause.message : data.errorText);
    }
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-3 rounded-2xl border border-[#e3e8f0] bg-white p-[clamp(20px,3vw,36px)]">
      {status === "done" ? (
        <div ref={doneRef} tabIndex={-1} className="grid gap-2 px-2 py-6 outline-none">
          <h2 className="text-[28px] font-normal text-primary">{data.successTitle}</h2>
          <p className="text-paragraph">{data.successText}</p>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit} className={`grid grid-cols-1 gap-[22px] ${tried ? invalidCls : ""}`}>
          <fieldset className="m-0 grid min-w-0 gap-3.5 border-0 p-0">
            <legend className={legendCls}>{data.detailsLegend}</legend>
            {/* gap-y-5 (20px): room for the floating error under each field, nothing reserved */}
            <div className="grid grid-cols-1 gap-x-3.5 gap-y-5 sm:grid-cols-2">
              <Field id="name" label="Full name">
                <input id="name" name="name" type="text" required aria-invalid={Boolean(fieldErrors.name)} aria-describedby="name-error" onChange={() => setFieldErrors((current) => ({ ...current, name: undefined }))} autoComplete="name" className={fieldCls} />
                <FieldError id="name-error" message={fieldErrors.name} floating />
              </Field>
              <Field id="job" label="Job title">
                <input
                  id="job"
                  name="job"
                  type="text"
                  required
                  placeholder="e.g. IT Manager"
                  autoComplete="organization-title"
                  className={fieldCls}
                />
              </Field>
              <Field id="company" label="Company" required={false}>
                <input id="company" name="company" type="text" autoComplete="organization" className={fieldCls} />
              </Field>
              <Field id="email" label="Work email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  autoComplete="email"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby="email-error"
                  onChange={() => setFieldErrors((current) => ({ ...current, email: undefined }))}
                  className={fieldCls}
                />
                <FieldError id="email-error" message={fieldErrors.email} floating />
              </Field>
              <Field id="phone" label="Mobile number">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+971 5X XXX XXXX"
                  autoComplete="tel"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby="phone-error"
                  onChange={() => setFieldErrors((current) => ({ ...current, phone: undefined }))}
                  className={fieldCls}
                />
                <FieldError id="phone-error" message={fieldErrors.phone} floating />
              </Field>
              <Field id="emirate" label="Location">
                <Select id="emirate" name="emirate" options={data.locations} />
              </Field>
            </div>
          </fieldset>

          <fieldset className="m-0 grid min-w-0 gap-3.5 border-0 p-0">
            <legend className={legendCls}>
              {data.productsLegend} <i className="not-italic text-[#c41a1a]">*</i>
            </legend>
            <div className="flex flex-wrap gap-2">
              {data.products.map((p, i) => (
                <label key={p} className="relative cursor-pointer">
                  <input
                    type="checkbox"
                    name="products"
                    value={p}
                    id={`products-${i}`}
                    onChange={() => tried && setProductsErr(false)}
                    className="peer absolute inset-0 m-0 cursor-pointer opacity-0"
                  />
                  <span className="inline-block rounded-[10px] border border-[#D3D3D3] bg-white px-3.5 py-[9px] text-[14.5px] text-[#111] transition-colors duration-200 peer-checked:border-primary peer-checked:bg-[#eef5ff] peer-checked:text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">
                    {p}
                  </span>
                </label>
              ))}
            </div>
            {productsErr && <p className={errCls}>{data.productsError}</p>}
          </fieldset>

          <fieldset className="m-0 grid min-w-0 gap-3.5 border-0 p-0">
            <legend className={legendCls}>{data.availabilityLegend}</legend>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <Field id="date-picker-trigger" label="Preferred date">
                <div ref={datePickerRef} className="relative">
                  <input type="hidden" name="date" value={dateValue} />
                  <button
                    ref={dateTriggerRef}
                    id="date-picker-trigger"
                    type="button"
                    aria-haspopup="dialog"
                    aria-expanded={calendarOpen}
                    aria-invalid={dateErr || undefined}
                    onClick={() => {
                      if (!calendarOpen) {
                        const seed = dateValue ? new Date(`${dateValue}T12:00:00`) : new Date();
                        setVisibleMonth(new Date(seed.getFullYear(), seed.getMonth(), 1));
                      }
                      setCalendarOpen((open) => !open);
                    }}
                    className={`${fieldCls} flex items-center justify-between text-left ${dateValue ? "" : "text-[#8a8a8a]"}`}
                  >
                    <span>{dateValue ? displayDate(dateValue) : "dd-mm-yyyy"}</span>
                    <CalendarDays aria-hidden="true" className="size-[18px] shrink-0 text-[#111]" />
                  </button>
                  {calendarOpen && (
                    <div
                      ref={calendarRef}
                      role="dialog"
                      aria-label="Choose a weekday for your demo"
                      style={{ maxHeight: calendarMaxHeight ? `${calendarMaxHeight}px` : undefined }}
                      className={`absolute left-0 z-30 max-h-[calc(100dvh-24px)] w-[min(100%,320px)] overflow-y-auto rounded-xl border border-[#dce4f1] bg-white p-3 shadow-[0_12px_32px_rgb(15_23_42/0.16)] ${
                        calendarPlacement === "above" ? "bottom-[calc(100%+8px)]" : "top-[calc(100%+8px)]"
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <button
                          type="button"
                          aria-label="Previous month"
                          disabled={!canGoToPreviousMonth}
                          onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1))}
                          className="grid size-8 place-items-center rounded-lg text-[#374151] hover:bg-[#f1f5f9] disabled:cursor-not-allowed disabled:text-[#c5cbd5]"
                        >
                          <ChevronLeft aria-hidden="true" className="size-4" />
                        </button>
                        <p className="m-0 text-sm font-medium text-[#111]">
                          {visibleMonth.toLocaleDateString("en", { month: "long", year: "numeric" })}
                        </p>
                        <button
                          type="button"
                          aria-label="Next month"
                          onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1))}
                          className="grid size-8 place-items-center rounded-lg text-[#374151] hover:bg-[#f1f5f9]"
                        >
                          <ChevronRight aria-hidden="true" className="size-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-7 text-center text-xs text-[#6b7280]" aria-hidden="true">
                        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((weekday) => (
                          <span key={weekday} className="py-1.5">{weekday}</span>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 text-center">
                        {calendarDays.map((day, index) => {
                          if (!day) return <span key={`empty-${index}`} aria-hidden="true" />;
                          const value = iso(day);
                          const isSelected = value === dateValue;
                          const disabled = !dateOk(value);
                          return (
                            <button
                              key={value}
                              type="button"
                              disabled={disabled}
                              aria-label={day.toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                              aria-pressed={isSelected}
                              onClick={() => {
                                setDateValue(value);
                                setDateErr(false);
                                setCalendarOpen(false);
                              }}
                              className={`mx-auto grid size-9 place-items-center rounded-full text-[13px] transition-colors ${
                                isSelected
                                  ? "bg-primary font-medium text-white"
                                  : disabled
                                    ? "cursor-not-allowed text-[#c5cbd5]"
                                    : "text-[#111] hover:bg-[#eef3fb]"
                              }`}
                            >
                              {day.getDate()}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </Field>
              <Field id="time" label="Preferred time">
                <Select id="time" name="time" options={data.times} />
              </Field>
            </div>
            <p className="m-0 text-[13.5px] text-paragraph">{data.hint}</p>
            {dateErr && <p className={errCls}>{data.dateError}</p>}
          </fieldset>

          <RecaptchaCheckbox />
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full cursor-pointer rounded-[15px] bg-linear-to-r from-[#114a9f] to-[#032c69] px-7 py-4 text-[16px] font-medium text-white shadow-[0_0_2px_0_#0000000a,0_8px_8px_0_#00000014] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:justify-self-start"
          >
            {status === "sending" ? data.sendingText : data.submitText}
          </button>

          {message && (
            <p role="alert" className={errCls}>
              {message}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
