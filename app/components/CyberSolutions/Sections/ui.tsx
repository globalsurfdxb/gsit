import LucideIcon from "@/app/components/common/LucideIcon";

// Small pieces shared by the cybersecurity solution sections

export const DARK = "bg-[linear-gradient(143.49deg,#1a2e6e_3.29%,#4578ff_94.24%)] text-white";
export const TINT = "bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]";

// Icon in a rounded square. dark: on a navy card. size "sm" is the 42px chip used beside steps
export function Chip({ icon, dark, size = "md", className = "" }: { icon: string; dark?: boolean; size?: "sm" | "md"; className?: string }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-lg ${size === "sm" ? "size-[42px]" : "size-[52px] sm:size-[58px]"} ${
        dark ? "bg-white/14 text-white" : "bg-white text-primary"
      } ${className}`}
    >
      <LucideIcon name={icon} className={size === "sm" ? "size-5" : "size-6"} strokeWidth={1.5} />
    </span>
  );
}

// Faint grid of squares in the top-right corner of a navy card
export function Squares() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-4 top-4 grid grid-cols-[repeat(4,10px)] gap-4 opacity-22">
      {Array.from({ length: 8 }, (_, i) => (
        <i key={i} className="size-2.5 bg-white" />
      ))}
    </div>
  );
}

export function CheckCircle({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="16" cy="16" r="12" />
      <path d="m11 16 3.5 3.5L21 13" />
    </svg>
  );
}

// Two-column list of ticked lines
export function Checklist({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid list-none gap-x-8 gap-y-5 p-0 md:grid-cols-2 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-4 text-[16px] leading-[1.445] text-paragraph 3xl:text-[18px]">
          <CheckCircle className="size-8 text-primary" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
