import { Check } from "lucide-react";
import LucideIcon from "@/app/components/common/LucideIcon";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { Linked } from "@/app/components/common/TextLinks";
import type { Rich } from "./types";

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
// A line is plain text, or text with linked / bold phrases (Rich: a phrase without href is bold)
export function Checklist({ items, className = "" }: { items: (string | Rich)[]; className?: string }) {
  return (
    <ul className={`grid list-none gap-x-8 gap-y-5 p-0 md:grid-cols-2 ${className}`}>
      {items.map((t) => (
        <li key={typeof t === "string" ? t : t.text} className="flex items-center gap-4 text-[16px] leading-[1.445] text-paragraph 3xl:text-[18px]">
          <CheckCircle className="size-8 text-primary" />
          <span>{typeof t === "string" ? t : <Linked value={t} />}</span>
        </li>
      ))}
    </ul>
  );
}

// Section shell for the network & application security sections: header with a rule, then the content
export function Shell({
  id,
  head,
  children,
  subtitleClass = "max-w-[52ch]",
}: {
  id?: string;
  head: { tag: string; heading: string; highlightLast: number; subhead?: string };
  children: React.ReactNode;
  subtitleClass?: string; // width of the section description (default max-w-[52ch])
}) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={head} variant="defaultBorder" subtitleClass={subtitleClass} />
        {children}
      </div>
    </section>
  );
}

// Small ticked line, e.g. in option cards and checklists
export function Tick({ children, dark, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <li className={`flex items-start gap-2.5 text-18 ${dark ? "text-white/85" : "text-paragraph"} ${className}`}>
      <span className={`mt-[3px] grid size-[18px] shrink-0 place-items-center rounded-full ${dark ? "bg-white/14 text-white" : "bg-[#eef5ff] text-primary"}`}>
        <Check aria-hidden="true" strokeWidth={2.6} className="size-3" />
      </span>
      <span>{children}</span>
    </li>
  );
}

// Text and icon styles of the newer handoffs (large home Wi-Fi, web hosting): card title, card text and a 48px icon chip
export const CARD_T = "text-[20px] font-medium leading-[1.4] tracking-[-0.03em] lg:text-[22px] 3xl:text-[24px]";
export const CAP = "text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px] 3xl:leading-[1.5]";

export function IconChip({ icon, className = "" }: { icon: string; className?: string }) {
  return (
    <span className={`grid size-12 shrink-0 place-items-center rounded-lg border border-[#ebf2fd] bg-[#eef5ff] text-primary ${className}`}>
      <LucideIcon name={icon} className="size-6" strokeWidth={1.8} />
    </span>
  );
}
