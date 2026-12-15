import LucideIcon from "@/app/components/common/LucideIcon";
import { Linked } from "@/app/components/common/TextLinks";
import type { RiskItem } from "../types";

// Risk cards from the data protection handoff (BaaS, DLP, BCDR "The problem"): a red "Risk 01" tag beside a
// red outlined icon, title, text, and the "How we stop it" line pinned to the bottom under a rule.
// Type and colours use the project tokens (text-24 / text-18, text-paragraph, text-primary, text-colorred)
export default function RiskCards({ items }: { items: RiskItem[] }) {
  return (
    <div className="mt-52 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {items.map((it, i) => (
        <article
          key={it.title}
          className="flex flex-col gap-3.5 rounded-2xl border border-[#f0f0f5] bg-[#fafafd] p-5 transition-[border-color,box-shadow] duration-300 hover:border-colorred/30 hover:shadow-[0_12px_30px_-16px_rgba(214,50,38,.18)] lg:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-[14px] uppercase leading-[1.4] tracking-[0.02em] text-colorred">
              <span aria-hidden="true" className="size-2 bg-colorred" />
              Risk {String(i + 1).padStart(2, "0")}
            </span>
            <span className="grid size-[42px] shrink-0 place-items-center rounded-lg border border-colorred/15 bg-white text-colorred">
              <LucideIcon name={it.icon} className="size-5" strokeWidth={1.5} />
            </span>
          </div>
          <h3 className="text-24 font-medium leading-[1.4] tracking-[-0.03em] text-paragraph">{it.title}</h3>
          <p className="text-18 leading-[1.6] text-paragraph">{it.text}</p>
          {it.fix && (
            <p className="mt-auto border-t border-[#efefef] pt-3.5 text-[16px] leading-[1.6] text-paragraph">
              <b className="font-medium text-primary">{it.fix.label}</b>{" "}
              {typeof it.fix.text === "string" ? it.fix.text : <Linked value={it.fix.text} boldClassName="font-medium text-primary" />}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
