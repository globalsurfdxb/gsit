import LucideIcon from "@/app/components/common/LucideIcon";
import type { IconItem } from "../types";

// Risk cards from the data protection handoff (BaaS, DLP, BCDR "The problem"): a red "Risk 01" tag beside a
// red outlined icon, title, text, and the "How we stop it" line pinned to the bottom under a rule
export default function RiskCards({ items }: { items: IconItem[] }) {
  return (
    <div className="mt-52 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {items.map((it, i) => (
        <article
          key={it.title}
          className="flex flex-col gap-3.5 rounded-2xl border border-[#f0f0f5] bg-[#fafafd] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#f3c9c9] hover:shadow-[0_12px_30px_-16px_rgba(224,0,0,.18)] lg:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-[14px] uppercase leading-[1.4] tracking-[0.02em] text-[#c40000]">
              <span aria-hidden="true" className="size-2 bg-[#e00000]" />
              Risk {String(i + 1).padStart(2, "0")}
            </span>
            <span className="grid size-[42px] shrink-0 place-items-center rounded-lg border border-[#f3dede] bg-white text-[#c40000]">
              <LucideIcon name={it.icon} className="size-5" strokeWidth={1.5} />
            </span>
          </div>
          <h3 className="text-[20px] font-medium leading-[1.4] tracking-[-0.03em] text-paragraph lg:text-[22px]">{it.title}</h3>
          <p className="text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px] 3xl:leading-[1.445]">{it.text}</p>
          {it.fix && (
            <p className="mt-auto border-t border-[#efefef] pt-3.5 text-[15px] leading-[1.5] text-paragraph 3xl:text-[16px]">
              <b className="font-medium text-primary">{it.fix.label}</b> {it.fix.text}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
