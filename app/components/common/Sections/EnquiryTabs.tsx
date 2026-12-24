"use client";

import TalkFirstLine from "@/app/components/common/Banner/TalkFirstLine";
import { Fragment, useEffect, useRef, useState, type FormEvent } from "react";
import { Check, CheckCircle2 } from "lucide-react";
import SectionTag from "@/app/components/common/SectionTag";
import { keepCaseWords } from "@/app/components/common/KeepCase";
import { toTitleCase } from "@/app/components/common/titleCase";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import CustomButton from "@/app/components/common/CustomButton";
import HashButton from "@/app/components/common/HashButton";
import { useLenis, type LenisContextType } from "@/app/components/common/Layout/LenisProvider";
import { submitFormElement } from "@/app/lib/form-submissions";
import { FORM_KEY_CATEGORIES } from "@/app/types/formSubmission";
import RecaptchaCheckbox from "@/app/components/common/forms/RecaptchaCheckbox";
import FieldError from "@/app/components/common/forms/FieldError";
import { inputFilterFor } from "@/app/components/common/forms/inputFilters";
import { fieldErrorsFrom, formErrorMessage, validateContact, validateNumberControls } from "@/app/lib/form-validation";
import FormSelect from "@/app/components/common/forms/FormSelect";
import CalendarField, { isoDate, isoMonth } from "@/app/components/common/forms/CalendarField";

// Types and the enquiryHref() link helper live in ./enquiry (a plain module, so server data files can use them)
import type { EnquiryField, EnquiryOption, EnquiryTabsData } from "./enquiry";

const CONTACT = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "company", label: "Company", type: "text", autoComplete: "organization" },
  { name: "email", label: "Work email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", placeholder: "+971" },
] as const;

const opt = (o: string | EnquiryOption): EnquiryOption => (typeof o === "string" ? { label: o } : o);
const val = (o: EnquiryOption) => o.value ?? o.label;
// Every option of a select field, grouped or not
const allOptions = (f: EnquiryField) => [...(f.options ?? []), ...(f.groups ?? []).flatMap((g) => g.options)].map(opt);
// Month and date fields use the site's calendar pop-up (common/forms/CalendarField), never the browser's own picker
const usesPicker = (f: EnquiryField) => f.calendar || f.type === "month" || f.type === "date";
// Which dates a month/date field allows, from what it asks for: a purchase is in the past; an expiry can be either
// (a licence that already ran out can still be renewed); a target, renewal, contract end or preferred date is ahead.
// `when` in the data overrides it.
const dateWhen = (f: EnquiryField): "future" | "past" | "any" =>
  f.when ?? (/purchase|bought|installed/i.test(f.label) ? "past" : /expir/i.test(f.label) ? "any" : "future");
// min/max for the picker and the check before sending (month fields: YYYY-MM, date fields: YYYY-MM-DD)
const dateRange = (f: EnquiryField) => {
  const now = f.type === "month" ? isoMonth(new Date()) : isoDate(new Date());
  const when = dateWhen(f);
  return { min: when === "future" ? now : undefined, max: when === "past" ? now : undefined };
};
const visible = (o: EnquiryOption, tab: string) => !(o.onlyIn && !o.onlyIn.includes(tab)) && !o.hideIn?.includes(tab);

const input =
  "w-full rounded-[10px] border border-[#e3eff6] bg-white px-4 py-3 text-[15.5px] text-[#111] placeholder:text-[#9a9a9a] outline-none transition-colors hover:border-[#b9c6dc] focus:border-primary  aria-[invalid=true]:border-[#c41a1a]";
const LABEL = "text-[14px] font-medium";

type Status = "idle" | "sending" | "done" | "error";

// The glance line, with any linked phrases (each at its first match) as links
function glanceText(g: NonNullable<EnquiryTabsData["glance"]>) {
  if (!g.links?.length) return g.text;
  const out: React.ReactNode[] = [];
  let rest = g.text;
  g.links.forEach((l, i) => {
    const at = rest.indexOf(l.text);
    if (at < 0) return;
    out.push(<Fragment key={`t${i}`}>{rest.slice(0, at)}</Fragment>);
    const cls = "text-primary underline underline-offset-[3px] hover:no-underline";
    // Same-page targets ("#…") as a HashButton, so no address shows on hover
    out.push(
      l.href.startsWith("#") ? (
        <HashButton key={`l${i}`} href={l.href} className={`inline ${cls}`}>
          {l.text}
        </HashButton>
      ) : (
        <a key={`l${i}`} href={l.href} className={cls}>
          {l.text}
        </a>
      ),
    );
    rest = rest.slice(at + l.text.length);
  });
  out.push(<Fragment key="end">{rest}</Fragment>);
  return out;
}

export default function EnquiryTabs({
  data,
  id = "start",
  afterIntro = <TalkFirstLine />,
}: {
  data: EnquiryTabsData;
  id?: string;
  afterIntro?: React.ReactNode; // shown on the left after the intro; defaults to the "Prefer to talk first?" line, pass null to hide
}) {
  const { scrollTo }: LenisContextType = useLenis();
  const startTab = data.noDefaultTab ? "" : data.tabs[0].value;
  const [tab, setTab] = useState(startTab);
  const [values, setValues] = useState<Record<string, string>>(data.initial ?? {});
  const [source, setSource] = useState(""); // which button opened the form
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [doneText, setDoneText] = useState("");
  const [submitError, setSubmitError] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const prefilled = useRef<{ field: string; value: string } | null>(null); // model set by the last button click

  // With noDefaultTab and nothing picked yet, the first tab's title and texts stand in
  const current = data.tabs.find((t) => t.value === tab) ?? data.tabs[0];
  const photo = !!data.image || !!data.noImage; // background-photo layout (noImage: same layout on plain white, no photo)
  const labelCls = `${LABEL} ${data.paragraphLabels ? "text-paragraph" : "text-[#111]"}`; // field labels (opt-in #525252)
  // A step is plain text, or a title with its text under it
  const stepText = (step: EnquiryTabsData["steps"][number], titleCls = "") =>
    typeof step === "string" ? (
      step
    ) : (
      <>
        <b className={`block font-medium ${titleCls}`}>{step.title}</b>
        {step.text}
      </>
    );
  const dark = data.dark; // dark navy layout
  const fields = data.fields.filter(
    (f) =>
      f.show.includes(tab) &&
      // e.g. the FortiGate fields only while the product area is empty or "FortiGate firewalls"
      !(f.onlyWhen && f.onlyWhen.tabs.includes(tab) && values[f.onlyWhen.field] && !f.onlyWhen.values.includes(values[f.onlyWhen.field])),
  );

  // Switching tab clears any choice that the new tab does not offer
  const switchTab = (next: string) => {
    setTab(next);
    setValues((v) => {
      const out = { ...v };
      for (const f of data.fields) {
        if (f.type !== "select" || !out[f.name]) continue;
        const o = allOptions(f).find((x) => val(x) === out[f.name]);
        if (o && !visible(o, next)) out[f.name] = "";
      }
      return out;
    });
  };

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setSubmitError("");
    setStatus("idle");
    if (errors[name])
      setErrors((cur) => {
        const rest = { ...cur };
        delete rest[name];
        return rest;
      });
  };

  // Links built with enquiryHref() anywhere on the page open the form here
  // (also buttons carrying the same value in data-href, e.g. CustomButton with hideUrl)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#enq="], [data-href^="#enq="]');
      if (!a) return;
      e.preventDefault();
      e.stopPropagation(); // keep next/link and the smooth-scroll button handler out of it
      const p = new URLSearchParams((a.getAttribute("data-href") ?? a.getAttribute("href"))!.slice(1));
      const type = data.tabs.some((t) => t.value === p.get("enq")) ? p.get("enq")! : data.tabs[0].value;
      const target = data.tabs.find((t) => t.value === type)!.modelField;
      setStatus("idle");
      switchTab(type);
      const model = p.get("model");
      const bundle = p.get("bundle");
      // A model filled in by an earlier button is cleared by a button without one; a model the visitor picked stays
      const prev = prefilled.current;
      prefilled.current = model && target ? { field: target, value: model } : null;
      setValues((v) => {
        const out = { ...v };
        if (prev && out[prev.field] === prev.value) out[prev.field] = data.initial?.[prev.field] ?? "";
        // Like the page design: a model that is not in the list leaves the selection as it was
        const field = data.fields.find((f) => f.name === target);
        if (model && target && (!field || allOptions(field).some((x) => val(x) === model || x.label === model))) {
          const match = field && allOptions(field).find((x) => val(x) === model || x.label === model);
          out[target] = match ? val(match) : model;
        }
        if (bundle) out.bundle = bundle;
        for (const k of data.linkFields ?? []) out[k] = p.get(`f_${k}`) ?? "";
        return out;
      });
      setSource(p.get("src") || a.textContent?.trim() || "");
      const el = document.getElementById(id);
      if (el) scrollTo(el);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 450);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, id, scrollTo]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    // Month and date fields: one is picked when required, and it sits in the range the field allows (see dateRange)
    const calendarErrs: Record<string, string> = {};
    for (const f of fields) {
      if (!usesPicker(f)) continue;
      const v = values[f.name] ?? "";
      const isMonth = f.type === "month";
      const { min, max } = dateRange(f);
      if (!v && f.required) calendarErrs[f.name] = isMonth ? "Please choose a month." : "Please choose a date.";
      else if (v && min && v < min)
        calendarErrs[f.name] = isMonth ? "Please choose this month or a later one." : "Please choose today or a later date.";
      else if (v && max && v > max)
        calendarErrs[f.name] = isMonth ? "Please choose this month or an earlier one." : "Please choose today or an earlier date.";
    }
    const errs = {
      ...validateContact(values, { phoneRequired: true }),
      ...validateNumberControls(form),
      ...calendarErrs,
    };
    setErrors(errs);
    const firstInvalid = fields.find((field) => errs[field.name]) ?? CONTACT.find((field) => errs[field.name]);
    if (firstInvalid) {
      // A month or date field's value sits in a hidden input: focus its picker button instead
      const target = "show" in firstInvalid && usesPicker(firstInvalid)
        ? document.getElementById(`${id}-${firstInvalid.name}`)
        : (form.elements.namedItem(firstInvalid.name) as HTMLElement | null);
      target?.focus();
      return;
    }

    setStatus("sending");
    setSubmitError("");
    try {
      const formKey = data.formKey ?? "fortinet_tabbed_enquiry";
      // The category the server files this form under (service pages: service_enquiry; the rest: product_enquiry)
      await submitFormElement(form, { category: FORM_KEY_CATEGORIES[formKey], formKey });
      const firstName = (values.name ?? "").trim().split(" ")[0];
      setDoneText(
        `Thank you, ${firstName}. A GS IT ${data.engineer ?? "security engineer"} will review your ${current.doneName} request and contact you at ${values.email}.`,
      );
      setStatus("done");
    } catch (cause) {
      setStatus("error");
      const nextErrors = fieldErrorsFrom(cause);
      setErrors(nextErrors);
      setSubmitError(Object.keys(nextErrors).length ? "" : formErrorMessage(cause, data.errorText));
    }
  }

  const again = () => {
    prefilled.current = null;
    setValues(data.initial ?? {});
    setSource("");
    setErrors({});
    setStatus("idle");
    setTab(startTab);
  };

  const renderField = (f: EnquiryField) => {
    const fid = `${id}-${f.name}`;
    const value = values[f.name] ?? "";
    // Pill checkboxes: the picks are kept and sent as one comma-separated value
    if (f.type === "checks") {
      const picked = value ? value.split(", ") : [];
      const toggle = (v: string) => {
        const next = picked.includes(v) ? picked.filter((p) => p !== v) : [...picked, v];
        // keep the options' order
        set(f.name, allOptions(f).map(val).filter((o) => next.includes(o)).join(", "));
      };
      return (
        <fieldset key={f.name} className={`grid min-w-0 content-start gap-2.5 ${f.full && !f.halfIn?.includes(tab) ? "sm:col-span-2" : ""}`}>
          <legend className={`${labelCls} mb-2.5`}>{f.label}</legend>
          <input type="hidden" name={f.name} value={value} />
          <div className="flex flex-wrap gap-2">
            {allOptions(f).filter((o) => visible(o, tab)).map((o) => {
              const on = picked.includes(val(o));
              return (
                <label
                  key={o.label}
                  className={`flex min-h-10 cursor-pointer items-center whitespace-nowrap rounded-full border px-4 text-16 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
                    on ? "border-primary bg-primary font-medium text-white" : "border-[#d9e2f0] bg-white text-paragraph hover:border-primary hover:text-primary"
                  }`}
                >
                  <input type="checkbox" checked={on} onChange={() => toggle(val(o))} className="sr-only" />
                  {o.label}
                </label>
              );
            })}
          </div>
        </fieldset>
      );
    }
    return (
      <div key={f.name} className={`relative grid min-w-0 grid-cols-1 content-start gap-1.5 ${f.full && !f.halfIn?.includes(tab) ? "sm:col-span-2" : ""}`}>
        <label htmlFor={fid} className={labelCls}>
          {f.label}
          {f.calendar && f.required && <span className="text-[#c41a1a]" aria-hidden="true"> *</span>}
        </label>
        {usesPicker(f) ? (
          <>
            <CalendarField
              id={fid}
              name={f.name}
              value={value}
              onChange={(next) => set(f.name, next)}
              mode={f.type === "month" ? "month" : "date"}
              // Only dates that fit the question can be picked (see dateRange)
              {...dateRange(f)}
              invalid={!!errors[f.name]}
              describedBy={`${fid}-err`}
              dialogLabel={`Choose the ${f.label.toLowerCase()}`}
              className={input}
            />
            <FieldError id={`${fid}-err`} message={errors[f.name]} floating />
          </>
        ) : f.type === "select" ? (
          <div className="relative">
            <input type="hidden" name={f.name} value={value} />
            {/* Same dropdown as the home page form: scrolls like the page and never locks it */}
            <FormSelect
              id={fid}
              clearable={!f.noEmpty}
              placeholder={f.empty ?? "Select"}
              options={(f.options ?? []).map(opt).filter((o) => visible(o, tab)).map((o) => ({ value: val(o), label: o.label }))}
              groups={f.groups?.map((g) => ({
                label: g.label,
                options: g.options.map(opt).filter((o) => visible(o, tab)).map((o) => ({ value: val(o), label: o.label })),
              }))}
              value={value}
              onChange={(next) => set(f.name, next)}
              // The dark layout's section sets text-white: keep the picked option readable on the white field
              className={`${dark ? "text-[#111]" : ""} min-h-[48px] w-full rounded-[10px] border border-[#e3eff6] bg-white px-4 py-3 text-[15.5px] font-normal outline-none transition-colors hover:border-[#b9c6dc] focus:border-[#c7d9fb] focus:ring-1 focus:ring-[#ebf2fd]`}
            />
          </div>
        ) : f.type === "textarea" ? (
          <textarea
            id={fid}
            name={f.name}
            rows={2}
            value={value}
            onChange={(e) => set(f.name, e.target.value)}
            placeholder={f.placeholder}
            className={`${input} resize-y`}
          />
        ) : (
          <input
            id={fid}
            name={f.name}
            type={f.type}
            value={value}
            onChange={(e) => set(f.name, e.target.value)}
            placeholder={f.placeholder}
            autoComplete="off"
            {...(f.type === "number" ? { min: 1, inputMode: "numeric" as const } : {})}
            aria-invalid={errors[f.name] ? true : undefined}
            aria-describedby={f.type === "number" ? `${fid}-err` : undefined}
            className={input}
          />
        )}
        {f.type === "number" && <FieldError id={`${fid}-err`} message={errors[f.name]} floating />}
      </div>
    );
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-8 rounded-2xl py-82 ${dark ? `${dark.bg ?? "bg-[#000c27]"} text-white` : "bg-white"} ${photo ? "relative isolate overflow-clip" : ""}`}
    >
      {photo && !data.noImage && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={data.image} alt={data.imageAlt ?? ""} aria-hidden={data.imageAlt ? undefined : "true"} loading="lazy" className="absolute inset-0 -z-10 hidden h-full w-full object-cover lg:block" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-linear-to-r from-white from-35% via-white/85 via-50% to-white/0 lg:block" />
        </>
      )}
      <div
        className={`container grid grid-cols-1 items-start gap-8 lg:gap-14 [&>*]:min-w-0 ${
          data.narrowForm ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,542px)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
        }`}
      >
        {/* CTA copy */}
        {dark ? (
          <div className="flex flex-col gap-4 lg:sticky lg:top-8">
            <div className="flex gap-2">
              <span aria-hidden="true" className="relative top-2 size-2.5 min-w-2.5 bg-[#7fb2ff]" />
              <span className="text-[12px] uppercase leading-[2.167] text-[#c9d5ee] md:text-18 md:leading-[1.6255] lg:leading-[1.625] 3xl:leading-[1.445]">{keepCaseWords(data.tag)}</span>
            </div>
            <h2 id={`${id}-heading`} className="home-banner-heading">
              {toTitleCase(data.heading).split("\n").map((line, i) => (
                <span key={i} className={`${dark.inline ? "" : "block"} ${i > 0 ? "text-[#7fb2ff]" : "text-white"}`}>
                  {dark.inline && i > 0 ? " " : ""}
                  {line.trim()}
                </span>
              ))}
            </h2>
            {dark.sub && <p className="text-18 !leading-[1.45] text-[#d3dcf0]">{dark.sub}</p>}
            {data.steps.length > 0 && (
            <ol className="mt-2 grid list-none gap-2.5 p-0 ">
              {data.steps.map((step, i) => (
                <li key={i} className="grid grid-cols-[28px_1fr] items-start gap-3 text-[15.5px] leading-[1.45] text-[#d3dcf0]">
                  <b className="grid size-7 place-items-center rounded-lg bg-primary text-[13px] font-medium text-white">{i + 1}</b>
                  <span>{stepText(step)}</span>
                </li>
              ))}
            </ol>
            )}
            {data.note && <p className="text-16 text-[#d3dcf0]">{data.note}</p>}
            {dark.links && (
              <p className="mt-1 text-[14px] leading-[21px] text-white/70">
                {dark.links.map((l, i) =>
                  l.href ? (
                    <a key={i} href={l.href} className="text-white underline underline-offset-[3px]">{l.text}</a>
                  ) : (
                    <Fragment key={i}>{l.text}</Fragment>
                  ),
                )}
              </p>
            )}
            {dark.buttons && (
              <div className="mt-2 flex flex-col gap-3 md:flex-row md:flex-wrap">
                {dark.buttons.map((b, i) => (
                  <CustomButton
                    key={b.href}
                    text={b.text}
                    href={b.href}
                    leadingIcon={b.icon}
                    icon={b.icon ? "" : "/assets/images/icons/fullarrow.svg"}
                    dark={i === 0}
                    bgButton={i === 0 ? "bg-primary" : "bg-white"}
                  />
                ))}
              </div>
            )}
            {dark.art && (
              <div
                aria-hidden="true"
                className={`mx-auto mt-5 hidden aspect-[900/603] w-full max-w-[520px] bg-cover bg-center lg:block ${
                  dark.artSolid
                    ? "[mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_72%,transparent_100%)]"
                    : "[mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_52%,transparent_100%)]"
                }`}
                style={{ backgroundImage: `url('${dark.art}')` }}
              />
            )}
          </div>
        ) : (
        <div className="grid gap-4 lg:sticky top-5">
          {data.tag && <SectionTag text={data.tag} />}
          <div id={`${id}-heading`}>
            <HeadingTag as="h2" text={data.heading} highlightLast={data.highlightLast} />
          </div>
          {data.intro && <p className="max-w-[60ch] text-18 text-paragraph">{data.intro}</p>}
          {photo ? (
            <>
              {/* Large step numbers, then the note above a rule and a plain glance line */}
              {data.steps.length > 0 && (
              <ol className="mt-4 grid max-w-[46ch] list-none gap-5 p-0">
                {data.steps.map((step, i) => (
                  <li key={i} className={`grid grid-cols-[auto_1fr] gap-3 text-18 text-primary ${typeof step === "string" ? "items-start" : "items-start"}`}>
                    <b className=" font-medium">{String(i + 1).padStart(2, "0")}</b>
                    {typeof step === "string" ? (
                      <span>{step}</span>
                    ) : (
                      <span>
                        {step.title}
                        <span className="mt-1 block text-16 text-paragraph">{step.text}</span>
                      </span>
                    )}
                  </li>
                ))}
              </ol>
              )}
              {data.note && <p className="mt-2 border-b border-[#d3d3d3] pb-4 text-18 text-primary">{data.note}</p>}
              {data.contacts && (
                // Call / email buttons: the first filled, the rest outlined; icon from the link type
                <div className="mt-2 flex flex-col gap-3 md:flex-row md:flex-wrap">
                  {data.contacts.map((c, i) => (
                    <CustomButton
                      key={c.href}
                      text={c.text}
                      href={c.href}
                      leadingIcon={c.href.startsWith("tel:") ? "Phone" : c.href.startsWith("mailto:") ? "Mail" : undefined}
                      icon={c.href.startsWith("tel:") || c.href.startsWith("mailto:") ? "" : "/assets/images/icons/fullarrow.svg"}
                      keepCase
                      dark={i === 0}
                      bgButton={i === 0 ? "bg-primary" : "bg-white"}
                    />
                  ))}
                </div>
              )}
              {data.glance && (
                <p className="text-18 text-paragraph">
                  <b className="font-medium text-[#111]">{data.glance.strong}</b> {glanceText(data.glance)}
                </p>
              )}
            </>
          ) : (
            <>
              {data.ticks && !data.ticksAfterSteps && (
                <ul className="mt-1.5 grid list-none gap-2.5 p-0">
                  {data.ticks.map((t) => (
                    <li key={t} className="grid grid-cols-[22px_1fr] items-start gap-3 text-[15.5px] text-[#111]">
                      <span className="mt-0.5 grid size-5 place-items-center rounded-full bg-[#eef5ff] text-primary">
                        <Check aria-hidden="true" strokeWidth={2.6} className="size-[13px]" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              )}
              {data.need && (
                <>
                  <h3 className="mt-2 text-16 font-medium text-[#111]">{data.need.title}</h3>
                  <p className="mt-1.5 text-[15px] text-paragraph">{data.need.text}</p>
                </>
              )}
              {data.stepsTitle && <h3 className="mt-2 text-16 font-medium text-[#111]">{data.stepsTitle}</h3>}
              {data.steps.length > 0 && (
              <ol className="mt-2 grid list-none gap-2.5 p-0 border-b border-[#ebebeb] pb-4">
                {data.steps.map((step, i) => (
                  <li key={i} className="grid grid-cols-[28px_1fr] items-start gap-3 text-[15.5px] text-paragraph">
                    <b className="grid size-7 place-items-center rounded-lg bg-primary text-[13px] font-medium text-white">{i + 1}</b>
                    <span>{stepText(step)}</span>
                  </li>
                ))}
              </ol>
              )}
              {data.ticks && data.ticksAfterSteps && (
                <ul className="mt-1.5 flex list-none flex-wrap gap-x-6 gap-y-2.5 border-t border-[#e3e8f0] p-0 pt-4">
                  {data.ticks.map((t) => (
                    <li key={t} className="flex items-center gap-2 text-[15px] text-[#111]">
                      <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-[#eef5ff] text-primary">
                        <Check aria-hidden="true" strokeWidth={2.6} className="size-3" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              )}
              {/* Top line only when the ticks row sits above; otherwise the steps list's own bottom line already separates it */}
              {data.note && (
                <p
                  className={`mt-1 text-16 text-paragraph ${
                    data.steps.length > 0 && !(data.ticks && data.ticksAfterSteps) ? "" : "border-t border-[#e3e8f0] pt-4"
                  }`}
                >
                  {data.note}
                </p>
              )}
              {data.glance && (
                <p className="rounded-xl bg-bgF5F9FC px-4 py-3 text-16 text-paragraph">
                  <b className="font-medium text-[#111]">{data.glance.strong}</b> {glanceText(data.glance)}
                </p>
              )}
            </>
          )}
          {afterIntro && !data.contacts && <div className="max-w-[60ch] text-18 text-paragraph">{afterIntro}</div>}
        </div>
        )}

        {/* Form card */}
        <div
          className={`rounded-2xl p-4.5 sm:p-7 lg:p-8 ${
            photo && data.noImage
              ? "border border-[#e8ecf4] bg-[#f8f9fd]" // no photo behind it: a light grey card on the white section
              : photo
              ? `border border-white/70 ${dark ? "bg-white/80" : "bg-gray-100/80 lg:bg-white/80"} backdrop-blur-md`
              : "border border-[#ebf2fd] bg-[#f6fbff]"
          }  `}
        >
          {status === "done" ? (
            <div role="status" className="grid justify-items-start gap-4 py-6">
              <span className="grid size-12 place-items-center rounded-full bg-[#eef8f0] text-[#0a7a1e]">
                <CheckCircle2 strokeWidth={1} className="size-7" aria-hidden="true" />
              </span>
              <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[#111]">{data.doneTitle}</h3>
              <p className="max-w-[48ch] text-[15.5px] text-paragraph">{doneText}</p>
              <button
                type="button"
                onClick={again}
                className="rounded-full border border-primary px-5 py-2.5 text-16 font-medium text-primary transition-colors hover:bg-white"
              >
                {data.againText}
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby={`${id}-form-title`} className="grid grid-cols-1 gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {data.formSubAsParagraph ? (
                  // Opt-in: the h3 holds the title only; the line under it is a paragraph, same look
                  <div>
                    <h3
                      id={`${id}-form-title`}
                      className={photo ? "text-24 font-normal tracking-[-0.02em] text-primary" : "text-[20px] font-medium tracking-[-0.02em] text-[#111]"}
                    >
                      {current.title}
                    </h3>
                    {data.formSub && <p className="mt-1.5 text-16 font-normal tracking-normal text-paragraph">{data.formSub}</p>}
                  </div>
                ) : (
                  <h3
                    id={`${id}-form-title`}
                    className={photo ? "text-24 font-normal tracking-[-0.02em] text-primary" : "text-[20px] font-medium tracking-[-0.02em] text-[#111]"}
                  >
                    {current.title}
                    {data.formSub && <span className="mt-1.5 block text-16 font-normal tracking-normal text-paragraph">{data.formSub}</span>}
                  </h3>
                )}
              </div>

              {/* Tabs: each one shows its own fields below. A single-tab form skips the picker and sends its type hidden. */}
              {data.tabs.length === 1 ? (
                <input type="hidden" name="enquiry_type" value={tab} />
              ) : (
              <fieldset className="grid min-w-0 gap-2.5">
                {/* An empty legend (cyber pages) is kept for screen readers only */}
                <legend className={data.legend ? `${labelCls} mb-2.5` : "sr-only"}>{data.legend || "Service"}</legend>
                <div className="flex flex-wrap gap-2">
                  {data.tabs.map((t) => (
                    <label
                      key={t.value}
                      className={`flex min-h-10 cursor-pointer items-center whitespace-nowrap rounded-full border px-4 text-16 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
                        tab === t.value
                          ? "border-primary bg-primary font-medium text-white"
                          : "border-[#d9e2f0] bg-white text-paragraph hover:border-primary hover:text-primary"
                      }`}
                    >
                      <input
                        type="radio"
                        name="enquiry_type"
                        value={t.value}
                        checked={tab === t.value}
                        onChange={() => switchTab(t.value)}
                        className="sr-only"
                      />
                      {t.label}
                    </label>
                  ))}
                </div>
              </fieldset>
              )}

              <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
                {fields.map(renderField)}

                <p className="border-t border-[#dfe6f2] pt-4 text-[13px] font-medium uppercase tracking-[0.06em] text-paragraph sm:col-span-2">
                  {data.detailsTitle}
                </p>
                {CONTACT.map((c) => (
                  <div key={c.name} className="relative grid min-w-0 grid-cols-1 content-start gap-1.5">
                    <label htmlFor={`${id}-${c.name}`} className={labelCls}>
                      {c.label}{c.name !== "company" && <span className="text-[#c41a1a]" aria-hidden="true"> *</span>}
                    </label>
                    <input
                      ref={c.name === "name" ? nameRef : undefined}
                      id={`${id}-${c.name}`}
                      name={c.name}
                      type={c.type}
                      autoComplete={c.autoComplete}
                      placeholder={"placeholder" in c ? c.placeholder : undefined}
                      required={c.name !== "company"}
                      value={values[c.name] ?? ""}
                      onInput={inputFilterFor(c.name, c.type)}
                      onChange={(e) => set(c.name, e.target.value)}
                      aria-invalid={errors[c.name] ? true : undefined}
                      aria-describedby={`${id}-${c.name}-err`}
                      className={input}
                    />
                    <FieldError id={`${id}-${c.name}-err`} message={errors[c.name]} floating />
                  </div>
                ))}
                <div className="grid gap-1.5 sm:col-span-2">
                  <label htmlFor={`${id}-message`} className={labelCls}>
                    {data.messageLabel}
                  </label>
                  <textarea
                    id={`${id}-message`}
                    name="message"
                    rows={3}
                    placeholder={data.messagePlaceholder}
                    value={values.message ?? ""}
                    onChange={(e) => set("message", e.target.value)}
                    className={`${input} resize-y`}
                  />
                </div>
              </div>

              <input type="hidden" name="page" value={data.page} />
              {Object.entries(data.hidden ?? {}).map(([k, v]) => (
                <input key={k} type="hidden" name={k} value={v} />
              ))}
              <input type="hidden" name="source_button" value={source} />

              <RecaptchaCheckbox />
              <div className={photo ? "grid gap-3 text-center" : "flex flex-col gap-3 sm:flex-row sm:items-center justify-between"}>
                <CustomButton
                  submit
                  disabled={status === "sending"}
                  text={status === "sending" ? (data.sendingText ?? "Sending…") : (current.submitText ?? data.submitText ?? "")}
                  icon={photo ? "" : "/assets/images/icons/fullarrow.svg"}
                  dark
                  bgButton="bg-primary"
                  className={` shrink-0 whitespace-nowrap ${photo ? "!w-full" : ""}`}
                />
                <p className="text-[13px] text-paragraph">{data.smallText}</p>
              </div>

              {status === "error" && !Object.keys(errors).length && (
                <p role="alert" className="rounded-[10px] border border-[#f3c9c9] bg-[#fdf3f3] px-4 py-3 text-16 text-[#c41a1a]">
                  {submitError || data.errorText}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
