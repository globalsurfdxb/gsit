import type { IconItem } from "../types";
import { Chip, DARK, TINT } from "./ui";

// "Why GS IT" cards from the data protection handoff: icon in a white square, blue title and grey text on the
// light tint; a dark card (navy gradient, white text) leads the grid. One column on phones, two from 768px, three from 1024px.
// Type and colours use the project tokens (text-24 / text-18, text-primary, text-paragraph)
export default function RoleCards({ items }: { items: (IconItem & { dark?: boolean })[] }) {
  return (
    <div className="mt-52 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
      {items.map((it) => (
        <article key={it.title} className={`flex flex-col gap-8 rounded-2xl p-6 ${it.dark ? DARK : TINT}`}>
          <Chip icon={it.icon} dark={it.dark} />
          <div>
            <h3 className={`text-24 font-medium leading-[1.4] tracking-[-0.03em] ${it.dark ? "text-white" : "text-primary"}`}>{it.title}</h3>
            <p className={`mt-3 text-18 leading-[1.6] ${it.dark ? "text-white" : "text-paragraph"}`}>{it.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
