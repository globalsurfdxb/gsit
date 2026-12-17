"use client";

import { useEffect, useRef, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils/cn";

const EMPTY = "__empty__"; // Radix items cannot have an empty value

interface FormSelectProps {
  id: string;
  name?: string; // submitted with the form through Radix's hidden native select
  options: (string | { value: string; label: string })[];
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

// Dropdown for the site's forms: the field looks like the form's inputs, the list is the white rounded one from EnquiryTabs.
export default function FormSelect({
  id, name, options, placeholder = "Select", required, clearable, value, defaultValue, onChange, className, invalid, describedBy,
}: FormSelectProps) {
  const itemCls =
    "min-h-10 whitespace-normal break-words rounded-lg py-2.5 pl-3 pr-9 text-[14px] text-[#111] focus:bg-[#eff6ff] focus:text-primary";
  const [own, setOwn] = useState(defaultValue ?? ""); // used when no `value` is passed; "" shows the placeholder
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const form = wrapRef.current?.closest("form");
    const reset = () => setOwn(defaultValue ?? "");
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, [defaultValue]);

  return (
    // relative: keeps the hidden native select (and the browser's "required" bubble) at the field
    <div ref={wrapRef} className="relative min-w-0">
      <Select
        name={name}
        required={required}
        value={value ?? own}
        onValueChange={(next) => {
          // Radix sends a stray "" when the value is set before its options are ready; a real clear sends EMPTY
          if (next === "") return;
          const picked = next === EMPTY ? "" : next;
          setOwn(picked);
          onChange?.(picked);
        }}
      >
        <SelectTrigger
          id={id}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cn(
            "h-auto min-w-0 cursor-pointer text-left shadow-none focus:ring-0",
            className,
            "data-[placeholder]:text-[#999] [&>span]:min-w-0 [&>span]:truncate [&>svg]:ml-2 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-[#8a97ad] [&>svg]:opacity-100",
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        {/* z-[1100]: above the enquiry popup (z-[1000]) */}
        <SelectContent
          data-lenis-prevent
          className="z-[1100] max-h-72 w-[var(--radix-select-trigger-width)] max-w-[calc(100vw-2rem)] rounded-xl border-[#dbe7f5] bg-white text-[#111] shadow-[0_12px_32px_rgb(15_23_42/0.14)]"
        >
          {clearable && (
            <SelectItem value={EMPTY} className={itemCls}>
              {placeholder}
            </SelectItem>
          )}
          {options.map((o) => {
            const { value: v, label } = typeof o === "string" ? { value: o, label: o } : o;
            return (
              <SelectItem key={v} value={v} className={itemCls}>
                {label}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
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
