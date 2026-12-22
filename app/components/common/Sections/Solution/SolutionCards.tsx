import type { IconItem } from "./types";
import { CAP, IconChip } from "./ui";

// Obstacle cards from the large home Wi-Fi handoff ("Signal obstacles"): icon, blue title and text, then a tinted strip
// pinned to the bottom with a tick, a small uppercase label ("Our Solution") and the fix. Lifts on hover.
export default function SolutionCards({ items, className = "mt-52" }: { items: (IconItem & { fix: { label: string; text: string } })[]; className?: string }) {
  return (
    <div className={`grid grid-cols-1 gap-6 min-[901px]:grid-cols-3 ${className}`}>
      {items.map((o) => (
        <article
          key={o.title}
          className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#efefef] bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#c7d9fb] hover:shadow-[0_12px_30px_-16px_rgba(17,74,159,.25)]"
        >
          <div className="flex-1 px-6 pb-6 pt-7">
            <IconChip icon={o.icon} />
            <h3 className="mb-2.5 mt-[22px] text-[20px] leading-[1.4] tracking-[-0.02em] text-primary lg:text-[22px] 3xl:text-[24px]">{o.title}</h3>
            <p className={CAP}>{o.text}</p>
          </div>
          <div className="flex items-start gap-3.5 border-t border-[#ebf2fd] bg-[#f5f9fc] px-6 py-5 text-[15px] text-primary">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-[3px] shrink-0">
              <path d="m3.5 8.2 2.8 2.8 6-6.2" />
            </svg>
            <div className="text-[#2b2b2b]">
              <small className="mb-1 block text-[11.5px] uppercase tracking-[0.02em] text-[#4a6496]">{o.fix.label}</small>
              {o.fix.text}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
