"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

// Date field with the site's calendar pop-up (same look as the Barco demo form's "Preferred date").
// The picked date is sent in a hidden input as YYYY-MM-DD and shown as dd-mm-yyyy.
// Dates before `min` or after `max` can't be picked.
// Opt-in mode="month": a month grid by year instead; the month is sent as YYYY-MM and shown as "December 2026".

export const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const displayDate = (value: string) => {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  return `${day}-${month}-${year}`;
};

export const isoMonth = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-12" → "December 2026"
const displayMonth = (value: string) =>
  value ? new Date(`${value}-01T12:00:00`).toLocaleDateString("en", { month: "long", year: "numeric" }) : "";

const monthIndex = (d: Date) => d.getFullYear() * 12 + d.getMonth();

export default function CalendarField({
  id,
  name,
  value,
  onChange,
  min,
  max,
  invalid,
  describedBy,
  dialogLabel = "Choose a date",
  placeholder,
  className = "",
  mode = "date",
}: {
  id: string; // id of the trigger button, for the field's <label htmlFor>
  name: string; // form field name of the hidden input
  value: string; // YYYY-MM-DD (month mode: YYYY-MM) or ""
  onChange: (value: string) => void;
  min?: string; // earliest date that can be picked, YYYY-MM-DD (month mode: earliest month, YYYY-MM)
  max?: string; // latest date that can be picked, same format as min
  invalid?: boolean;
  describedBy?: string;
  dialogLabel?: string;
  placeholder?: string;
  className?: string; // field classes for the trigger button
  mode?: "date" | "month"; // optional: "month" picks a month and year only
}) {
  const monthMode = mode === "month";
  // A value or min as a date at noon (month mode: the 1st of that month)
  const parse = (v: string) => new Date(`${monthMode ? `${v}-01` : v}T12:00:00`);
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<"above" | "below">("below");
  const [maxHeight, setMaxHeight] = useState<number>();
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  // Close on a click outside, Escape or page scroll
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    const onScroll = () => setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  // Open above the field when there is more room there
  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      const trigger = triggerRef.current?.getBoundingClientRect();
      const calendar = calendarRef.current?.getBoundingClientRect();
      if (!trigger || !calendar) return;
      const spaceAbove = trigger.top - 8;
      const spaceBelow = window.innerHeight - trigger.bottom - 8;
      const next = spaceBelow < calendar.height && spaceAbove > spaceBelow ? "above" : "below";
      setPlacement(next);
      setMaxHeight(Math.min(window.innerHeight - 24, Math.max(120, next === "above" ? spaceAbove : spaceBelow)));
    });
    return () => cancelAnimationFrame(frame);
  }, [open, visibleMonth]);

  const firstWeekday = visibleMonth.getDay();
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((firstWeekday + daysInMonth) / 7) * 7 }, (_, i) => {
    const day = i - firstWeekday + 1;
    return day >= 1 && day <= daysInMonth ? new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day) : null;
  });
  // Month mode pages by year, the date calendar by month
  const canGoBack = !min || (monthMode ? visibleMonth.getFullYear() > parse(min).getFullYear() : monthIndex(visibleMonth) > monthIndex(parse(min)));
  const canGoForward = !max || (monthMode ? visibleMonth.getFullYear() < parse(max).getFullYear() : monthIndex(visibleMonth) < monthIndex(parse(max)));
  const step = (by: number) =>
    setVisibleMonth(monthMode ? new Date(visibleMonth.getFullYear() + by, 0, 1) : new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + by, 1));
  const pick = (next: string) => {
    onChange(next);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const toggle = () => {
    if (!open) {
      const seed = value ? parse(value) : min ? parse(min) : max ? parse(max) : new Date();
      setVisibleMonth(new Date(seed.getFullYear(), seed.getMonth(), 1));
    }
    setOpen((o) => !o);
  };

  return (
    <div ref={wrapRef} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-describedby={describedBy}
        onClick={toggle}
        // aria-invalid isn't allowed on a button: the red border comes from a class, the message from describedBy
        className={`${className} flex items-center justify-between text-left ${value ? "" : "!text-[#9a9a9a]"} ${invalid ? "!border-[#c41a1a]" : ""}`}
      >
        <span>{value ? (monthMode ? displayMonth(value) : displayDate(value)) : (placeholder ?? (monthMode ? "Select month" : "dd-mm-yyyy"))}</span>
        <CalendarDays aria-hidden="true" className="size-[18px] shrink-0 text-[#111]" />
      </button>
      {open && (
        <div
          ref={calendarRef}
          role="dialog"
          aria-label={dialogLabel}
          style={{ maxHeight: maxHeight ? `${maxHeight}px` : undefined }}
          className={`absolute left-0 z-30 max-h-[calc(100dvh-24px)] w-[min(100%,320px)] overflow-y-auto rounded-xl border border-[#dce4f1] bg-white p-3 text-[#111] shadow-[0_12px_32px_rgb(15_23_42/0.16)] ${
            placement === "above" ? "bottom-[calc(100%+8px)]" : "top-[calc(100%+8px)]"
          }`}
        >
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              aria-label={monthMode ? "Previous year" : "Previous month"}
              disabled={!canGoBack}
              onClick={() => step(-1)}
              className="grid size-8 place-items-center rounded-lg text-[#374151] hover:bg-[#f1f5f9] disabled:cursor-not-allowed disabled:text-[#c5cbd5]"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <p className="m-0 text-sm font-medium text-[#111]">
              {monthMode ? visibleMonth.getFullYear() : visibleMonth.toLocaleDateString("en", { month: "long", year: "numeric" })}
            </p>
            <button
              type="button"
              aria-label={monthMode ? "Next year" : "Next month"}
              disabled={!canGoForward}
              onClick={() => step(1)}
              className="grid size-8 place-items-center rounded-lg text-[#374151] hover:bg-[#f1f5f9] disabled:cursor-not-allowed disabled:text-[#c5cbd5]"
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
          {monthMode ? (
            <div className="grid grid-cols-3 gap-1.5">
              {MONTHS.map((label, m) => {
                const iso = isoMonth(new Date(visibleMonth.getFullYear(), m, 1));
                const selected = iso === value;
                const disabled = (!!min && iso < min) || (!!max && iso > max);
                const current = iso === isoMonth(new Date());
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={disabled}
                    aria-label={displayMonth(iso)}
                    aria-pressed={selected}
                    onClick={() => pick(iso)}
                    className={`h-10 rounded-lg text-[13px] transition-colors ${
                      selected
                        ? "bg-primary font-medium text-white"
                        : disabled
                          ? "cursor-not-allowed text-[#c5cbd5]"
                          : `text-[#111] hover:bg-[#eef3fb] ${current ? "font-medium ring-1 ring-inset ring-primary/40" : ""}`
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          ) : (
          <>
          <div className="grid grid-cols-7 text-center text-xs text-[#6b7280]" aria-hidden="true">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((weekday) => (
              <span key={weekday} className="py-1.5">
                {weekday}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 text-center">
            {cells.map((day, index) => {
              if (!day) return <span key={`empty-${index}`} aria-hidden="true" />;
              const iso = isoDate(day);
              const selected = iso === value;
              const disabled = (!!min && iso < min) || (!!max && iso > max);
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={disabled}
                  aria-label={day.toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                  aria-pressed={selected}
                  onClick={() => pick(iso)}
                  className={`mx-auto grid size-9 place-items-center rounded-full text-[13px] transition-colors ${
                    selected ? "bg-primary font-medium text-white" : disabled ? "cursor-not-allowed text-[#c5cbd5]" : "text-[#111] hover:bg-[#eef3fb]"
                  }`}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
          </>
          )}
        </div>
      )}
    </div>
  );
}
