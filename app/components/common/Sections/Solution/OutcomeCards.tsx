import LucideIcon from "@/app/components/common/LucideIcon";
import type { IconItem } from "./types";

// Capabilities from the interactive display for education handoff: a tinted icon square, a blue title, text and the outcome
// for the class beside a blue rule, pinned to the bottom. One to a row, two from 768px, three from 1024px; no card boxes.
export default function OutcomeCards({ items, className = "mt-52" }: { items: (IconItem & { outcome: string })[]; className?: string }) {
  return (
    <div className={`grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2 md:gap-x-6 md:gap-y-[42px] lg:grid-cols-3 ${className}`}>
      {items.map((c) => (
        <article key={c.title} className="flex min-w-0 flex-col lg:px-3 xl:px-6">
          <span className="grid size-[52px] place-items-center rounded-lg border border-[#ebf2fd] bg-[#eef5ff] text-primary sm:size-[58px]">
            <LucideIcon name={c.icon} className="size-6" strokeWidth={1.8} />
          </span>
          <h3 className="mt-4 text-[20px] font-normal leading-[1.75] text-primary lg:text-[24px] lg:leading-[1.5]">{c.title}</h3>
          <p className="my-4 text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px]">{c.text}</p>
          <p className="mt-auto border-l-2 border-primary pl-3 text-[16px] leading-[1.625] text-primary 3xl:text-[18px]">{c.outcome}</p>
        </article>
      ))}
    </div>
  );
}
