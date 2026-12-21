"use client";

import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface FormSelectProps {
  id: string;
  name?: string; // submitted with the form through a hidden native select
  options: (string | { value: string; label: string })[];
  groups?: { label: string; options: (string | { value: string; label: string })[] }[]; // optional: options in labelled groups, after the plain options
  placeholder?: string;
  required?: boolean;
  clearable?: boolean; // optional fields: the placeholder is also the first option, so a choice can be undone
  value?: string; // controlled; leave out to let the form hold it
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string; // the form's own input classes, so the field matches its neighbours
  invalid?: boolean;
  describedBy?: string;
}

const LIST_MAX = 288; // px, about 7 options; longer lists scroll (thin scrollbar shows it)

// Dropdown for the site's forms: the field looks like the form's inputs, the list is the white rounded one.
// The list scrolls like the page (wheel, touch, thin scrollbar), has no scroll arrows, and never locks the page.
export default function FormSelect({
  id, name, options, groups, placeholder = "Select", required, clearable, value, defaultValue, onChange, className, invalid, describedBy,
}: FormSelectProps) {
  const listId = useId();
  const norm = (o: string | { value: string; label: string }) => (typeof o === "string" ? { value: o, label: o } : o);
  const items = [
    ...(clearable ? [{ value: "", label: placeholder }] : []),
    ...options.map(norm),
    ...(groups ?? []).flatMap((g) => g.options.map(norm)),
  ];
  // group labels, keyed by the index of each group's first option
  const heads: Record<number, string> = {};
  let at = items.length - (groups ?? []).reduce((n, g) => n + g.options.length, 0);
  for (const g of groups ?? []) {
    if (g.options.length) heads[at] = g.label;
    at += g.options.length;
  }
  const [own, setOwn] = useState(defaultValue ?? ""); // used when no `value` is passed; "" shows the placeholder
  const current = value ?? own;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState<{ left: number; width: number; top?: number; bottom?: number; max: number } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);
  const currentRef = useRef(current);
  const [more, setMore] = useState(false); // more options below the visible part: show the fade hint
  const reveal = useRef(false); // scroll the highlighted option into view (on open and keyboard moves only, never while the user scrolls)

  // back to the default when the form is reset
  useEffect(() => {
    const form = wrapRef.current?.closest("form");
    const reset = () => {
      setOwn(defaultValue ?? "");
      // a native reset puts the hidden select back to its first value: put the shown value back on the next tick
      setTimeout(() => {
        if (selectRef.current) selectRef.current.value = currentRef.current;
      });
    };
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, [defaultValue]);

  // keep the hidden select in step, so native "required" checks and FormData see the choice
  useEffect(() => {
    currentRef.current = current;
    if (selectRef.current) selectRef.current.value = current;
  }, [current]);

  // place the list under the field (or above it when there is no room below), following scrolls and resizes
  useLayoutEffect(() => {
    if (!open) return;
    const place = (e?: Event) => {
      if (e && e.target === listRef.current) return; // scrolling inside the list itself

      const r = buttonRef.current?.getBoundingClientRect();
      if (!r) return;
      const below = window.innerHeight - r.bottom - 8;
      const above = r.top - 8;
      const up = below < Math.min(LIST_MAX, 200) && above > below;
      const max = Math.max(Math.min(LIST_MAX, up ? above : below) - 4, 120);
      setPos(up
        ? { left: r.left, width: r.width, bottom: window.innerHeight - r.top + 4, max }
        : { left: r.left, width: r.width, top: r.bottom + 4, max });
    };
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [open]);

  // close on a click or tap outside the field and the list
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!wrapRef.current?.contains(t) && !listRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const checkMore = () => {
    const list = listRef.current;
    if (list) setMore(list.scrollHeight - list.scrollTop - list.clientHeight > 4);
  };

  // when the list opens or moves, check whether it has more options below (fade hint)
  useEffect(() => {
    if (!open || !pos) return;
    const raf = requestAnimationFrame(checkMore);
    return () => cancelAnimationFrame(raf);
  }, [open, pos]);

  // bring the highlighted option into view inside the list only (never scrolls the page)
  useEffect(() => {
    const list = listRef.current;
    const el = document.getElementById(`${listId}-${active}`) ?? undefined; // by id: group labels sit between the options
    if (!reveal.current || !list || !el) return;
    reveal.current = false;
    if (el.offsetTop < list.scrollTop) list.scrollTop = el.offsetTop - 4;
    else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight + 4;
  }, [pos, active, listId]);

  const openList = () => {
    setActive(Math.max(items.findIndex((o) => o.value === current), 0));
    setPos(null);
    reveal.current = true;
    setOpen(true);
  };

  const choose = (i: number) => {
    const picked = items[i].value;
    setOwn(picked);
    onChange?.(picked);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    const last = items.length - 1;
    const keys: Record<string, () => void> = {
      ArrowDown: () => setActive((a) => Math.min(a + 1, last)),
      ArrowUp: () => setActive((a) => Math.max(a - 1, 0)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => choose(active),
      " ": () => choose(active),
      Escape: () => setOpen(false),
    };
    if (keys[e.key]) {
      e.preventDefault();
      reveal.current = true;
      keys[e.key]();
    } else if (e.key === "Tab") setOpen(false);
  };

  const label = items.find((o) => o.value === current && o.value !== "")?.label;

  return (
    // relative: keeps the hidden native select (and the browser's "required" bubble) at the field
    <div ref={wrapRef} className="relative min-w-0">
      <select
        ref={selectRef}
        name={name}
        required={required}
        defaultValue={current}
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-px w-px opacity-0"
      >
        <option value="" />
        {items.filter((o) => o.value !== "").map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-invalid={invalid || undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={cn("flex h-auto min-w-0 cursor-pointer items-center justify-between gap-2 text-left shadow-none", className)}
      >
        <span className={cn("min-w-0 truncate", !label && "text-paragraph")}>{label ?? placeholder}</span>
        <ChevronDown aria-hidden="true" className={cn("size-4 shrink-0 text-[#8a97ad] transition-transform", open && "rotate-180")} />
      </button>

      {open && pos &&
        createPortal(
          // z-[1100]: above the enquiry popup (z-[1000]). data-lenis-prevent: the wheel scrolls the list, not the page.
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-labelledby={id}
            data-lenis-prevent
            onScroll={checkMore}
            style={{ left: pos.left, width: pos.width, top: pos.top, bottom: pos.bottom, maxHeight: pos.max }}
            className="thin-scroll fixed z-[1100] max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-xl border border-[#dbe7f5] bg-white p-1 text-[#111] shadow-[0_12px_32px_rgb(15_23_42/0.14)]"
          >
            {items.map((o, i) => (
              <Fragment key={`${o.value || "__empty__"}-${i}`}>
              {heads[i] && (
                <li role="presentation" className="px-3 pb-1.5 pt-2.5 text-xs font-medium text-paragraph">
                  {heads[i]}
                </li>
              )}
              <li
                id={`${listId}-${i}`}
                role="option"
                aria-selected={current === o.value}
                onPointerEnter={() => setActive(i)}
                onClick={() => choose(i)}
                className={cn(
                  "flex min-h-10 cursor-pointer items-center justify-between gap-2 whitespace-normal break-words rounded-lg py-2.5 pl-3 pr-3 text-[14px]",
                  i === active ? "bg-[#eff6ff] text-primary" : o.value ? "text-[#111]" : "text-paragraph",
                )}
              >
                {o.label}
                {o.value && current === o.value && <Check aria-hidden="true" className="size-4 shrink-0 text-primary" />}
              </li>
              </Fragment>
            ))}
            {/* fade hint: a soft white fade over the bottom edge while more options are below; gone at the end */}
            <li
              aria-hidden="true"
              role="presentation"
              className={cn(
                "pointer-events-none sticky -bottom-1 -mt-10 h-10 bg-linear-to-t from-white via-white/70 to-transparent transition-opacity duration-200",
                more ? "opacity-100" : "opacity-0",
              )}
            />
          </ul>,
          document.body,
        )}
    </div>
  );
}

// Focuses the first invalid control of a form. A FormSelect's hidden native select hands focus to its visible button.
export function focusFirstInvalid(form: HTMLFormElement) {
  const el = form.querySelector<HTMLElement>("input:invalid, select:invalid, textarea:invalid");
  if (!el) return false;
  const button = el instanceof HTMLSelectElement ? el.parentElement?.querySelector<HTMLElement>('[role="combobox"]') : null;
  (button ?? el).focus();
  return true;
}
