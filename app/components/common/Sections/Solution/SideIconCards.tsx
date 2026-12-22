import type { IconItem } from "./types";
import { CAP, CARD_T, IconChip } from "./ui";

// Bordered cards with an icon chip beside the title and text (web hosting "What's included" and "Pricing factors").
// columns 3: one, two from 768px, three from 1280px (border tints on hover); columns 2: one, two from 768px, roomier.
export default function SideIconCards({ items, columns = 3, className = "mt-52" }: { items: IconItem[]; columns?: 2 | 3; className?: string }) {
  const three = columns === 3;
  return (
    <div className={`grid grid-cols-1 ${three ? "gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3 xl:gap-5" : "gap-4 md:grid-cols-2 md:gap-5"} ${className}`}>
      {items.map((c) => (
        <article
          key={c.title}
          className={`flex min-w-0 items-start gap-[18px] rounded-2xl border border-[#efefef] bg-[#fcfcfc] ${
            three ? "p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#c7d9fb] hover:shadow-[0_12px_30px_-16px_rgba(17,74,159,.2)]" : "p-7"
          }`}
        >
          <IconChip icon={c.icon} />
          <div>
            <h3 className={`${CARD_T} text-paragraph`}>{c.title}</h3>
            <p className={`${CAP} ${three ? "mt-1.5" : "mt-2 max-w-[60ch]"}`}>{c.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
