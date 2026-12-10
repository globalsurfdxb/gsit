"use client";

/**
 * floating: never takes layout space. The message (4px + one 16px line) sits just
 * below the field, inside the row gap, so nothing shifts when it appears. Needs a
 * `relative` field wrapper and a row gap of at least 20px (gap-y-5) below it.
 */
export default function FieldError({
  id,
  message,
  floating = false,
}: {
  id: string;
  message?: string;
  floating?: boolean;
}) {
  if (floating) {
    return (
      <p
        id={id}
        role={message ? "alert" : undefined}
        aria-live="polite"
        className="absolute inset-x-0 top-full pt-1 text-xs leading-4 text-red-700"
      >
        {message}
      </p>
    );
  }

  return (
    <p
      id={id}
      role={message ? "alert" : undefined}
      aria-live="polite"
      className="min-h-5 pt-1 text-xs leading-4 text-red-700"
    >
      {message || <span aria-hidden="true">&nbsp;</span>}
    </p>
  );
}
