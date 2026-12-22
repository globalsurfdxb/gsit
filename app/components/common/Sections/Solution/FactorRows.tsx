import { CARD_T } from "./ui";

// Buyer checklist from the web hosting handoff: numbered rows between rules. Each row: number and title, why it matters,
// and a tinted pill with what it usually points to (right-aligned from 1024px, where the three sit in one line).
export default function FactorRows({ items, className = "mt-52" }: { items: { title: string; text: string; fit: string }[]; className?: string }) {
  return (
    <ol className={`m-0 list-none border-t border-[#e8e8e8] p-0 ${className}`}>
      {items.map((r, i) => (
        <li
          key={r.title}
          className="grid gap-2.5 border-b border-[#e8e8e8] py-[22px] lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center lg:gap-8 lg:py-[26px]"
        >
          <div className="flex items-center gap-4">
            <span className="min-w-7 text-[15px] font-medium text-primary">{String(i + 1).padStart(2, "0")}</span>
            <h3 className={`${CARD_T} text-paragraph`}>{r.title}</h3>
          </div>
          <p className="text-[16px] leading-[1.6] text-paragraph 3xl:text-[18px]">{r.text}</p>
          <span className="inline-flex items-center gap-2 justify-self-start rounded-lg border border-[#ebf2fd] bg-[#eef5ff] px-3.5 py-2 text-[15px] font-medium leading-[1.4] text-primary lg:justify-self-end 3xl:text-[16px]">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 shrink-0">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
            {r.fit}
          </span>
        </li>
      ))}
    </ol>
  );
}
