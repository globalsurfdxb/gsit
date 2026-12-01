"use client";

export default function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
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
