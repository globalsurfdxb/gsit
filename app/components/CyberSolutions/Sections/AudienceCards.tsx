import type { IconItem } from "../types";
import { Chip, DARK, TINT } from "./ui";

// "Who it's for" cards from the BCDR handoff: icon at the top, title and line at the bottom, on the light tint.
// The dark lead card spans two columns at 768px, two rows at 1024px, then sits in one row of five from 1280px.
// Type and colours use the project tokens (text-24 / text-18, text-primary, text-paragraph)
// columns 4 (opt-in, device encryption types): one column, two from 640px, four from 1280px; the default stays five to a row
export default function AudienceCards({ items, columns }: { items: (IconItem & { dark?: boolean })[]; columns?: 4 }) {
  const grid = columns === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5";
  return (
    <div className={`mt-52 grid grid-cols-1 gap-3 md:gap-6 ${grid}`}>
      {items.map((it) => (
        <article
          key={it.title}
          className={`flex min-h-[220px] flex-col justify-between gap-5 rounded-2xl p-6 xl:min-h-[260px] ${
            it.dark ? `${DARK} md:col-span-2 lg:col-span-1 lg:row-span-2 xl:row-span-1` : TINT
          }`}
        >
          <Chip icon={it.icon} dark={it.dark} />
          <div>
            <h3 className={`text-24 font-medium leading-[1.4] tracking-[-0.03em] ${it.dark ? "text-white" : "text-primary"}`}>{it.title}</h3>
            <p className={`mt-2 text-18 leading-[1.6] ${it.dark ? "text-white" : "text-paragraph"}`}>{it.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
