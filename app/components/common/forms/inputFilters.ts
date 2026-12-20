import type { FormEvent } from "react";
import { contactFieldForName } from "@/app/lib/form-validation";

// Each filter keeps only what the submit check in app/lib/form-validation.ts accepts.

// Phone: digits, spaces, ( ) . - and one "+" at the start.
function cleanPhone(value: string) {
  return value.replace(/[^\d\s().+-]/g, "").replace(/(?!^)\+/g, "");
}

// Name: letters (any language, with accents), spaces, . ' ’ and -.
function cleanName(value: string) {
  return value.replace(/[^\p{L}\p{M} .\u2019'-]/gu, "");
}

/**
 * Drops disallowed characters as they are typed or pasted, keeping the caret
 * where it was. Runs as onInput, before onChange, so controlled fields store
 * the cleaned value.
 */
function filterInput(event: FormEvent<HTMLInputElement>, clean: (value: string) => string) {
  const input = event.currentTarget;
  const cleaned = clean(input.value);
  if (cleaned === input.value) return;
  const caret = clean(input.value.slice(0, input.selectionStart ?? input.value.length)).length;
  input.value = cleaned;
  input.setSelectionRange(caret, caret);
}

/**
 * onInput for phone fields. type="tel" only changes the mobile keyboard: desktop
 * browsers still let letters in.
 */
export function keepPhoneChars(event: FormEvent<HTMLInputElement>) {
  filterInput(event, cleanPhone);
}

/** onInput for name fields: no digits or symbols. */
export function keepNameChars(event: FormEvent<HTMLInputElement>) {
  filterInput(event, cleanName);
}

/** The filter for a field, by its form name and input type: phone or name, else none. */
export function inputFilterFor(name: string, type?: string) {
  if (type === "tel") return keepPhoneChars;
  if (contactFieldForName(name) === "name") return keepNameChars;
  return undefined;
}
