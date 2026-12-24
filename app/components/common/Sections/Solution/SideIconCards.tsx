import type { IconItem } from "./types";
import { CAP, CARD_T, IconChip } from "./ui";

// Bordered cards with an icon chip beside the title and text (web hosting "What's included" and "Pricing factors").
// columns 3: one, two from 768px, three from 1280px (border tints on hover); columns 2: one, two from 768px, roomier.
// compact (interactive display use cases): no border, smaller padding and a plain 16px title; three to a row from 768px.
// stackOnPhone (optional, default off): up to 430px the icon sits above the title and text.
export default function SideIconCards({
  items,
  columns = 3,
  compact,
  stackOnPhone = false,
  className = "mt-52",
}: {
  items: IconItem[];
  columns?: 2 | 3;
  compact?: boolean;
  stackOnPhone?: boolean;
  className?: string;
}) {
  const three = columns === 3;
  if (compact)
    return (
      <div className={`grid grid-cols-1 gap-3 md:grid-cols-3 ${className}`}>
        {items.map((c) => (
          <article key={c.title} className="flex h-full min-w-0 gap-4 rounded-2xl bg-[#fcfcfc] p-4">
            <IconChip icon={c.icon} />
            <div>
              <h3 className="text-[16px] font-normal leading-[1.625] text-paragraph 3xl:text-[18px]">{c.title}</h3>
              <p className="text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px]">{c.text}</p>
            </div>
          </article>
        ))}
      </div>
    );
  return (
    <div className={`grid grid-cols-1 ${three ? "gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3 xl:gap-5" : "gap-4 md:grid-cols-2 md:gap-5"} ${className}`}>
      {items.map((c) => (
        <article
          key={c.title}
          className={`flex min-w-0 items-start gap-[18px] ${stackOnPhone ? "max-[430px]:flex-col max-[430px]:gap-4" : ""} rounded-2xl border border-[#efefef] bg-[#fcfcfc] ${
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
