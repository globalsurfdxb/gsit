import { CAP, CARD_T } from "./ui";

// Security layers from the web hosting handoff: cards on a light gradient with a small tag, title, text and four depth bars
// (depth of them lit), one to a row, two from 768px, four from 1440px. Under them a navy panel with zone pills beside a light panel.
interface Props {
  items: { tag: string; title: string; text: string; depth: number }[];
  dark: { title: string; text: string; zones: string[] };
  light: { title: string; text: string };
  className?: string;
}

export default function LayerCards({ items, dark, light, className = "mt-52" }: Props) {
  return (
    <div className={className}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 2xl:grid-cols-4 2xl:gap-5">
        {items.map((l) => (
          <article key={l.title} className="flex min-w-0 flex-col gap-3 rounded-2xl bg-[linear-gradient(180deg,#f2f2f9,#f3f6ff)] p-6">
            <span className="self-start rounded border border-[#ebf2fd] bg-white px-2.5 py-[3px] text-[12px] uppercase tracking-[0.06em] text-primary">{l.tag}</span>
            <h3 className={`${CARD_T} text-paragraph`}>{l.title}</h3>
            <p className={CAP}>{l.text}</p>
            <span aria-hidden="true" className="mt-auto flex gap-1 pt-2">
              {[0, 1, 2, 3].map((n) => (
                <i key={n} className={`h-1 flex-1 rounded-sm ${n < l.depth ? "bg-primary" : "bg-[#c7d9fb]"}`} />
              ))}
            </span>
          </article>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-5">
        <aside className="grid gap-5 rounded-2xl bg-[linear-gradient(143.49deg,#1a2e6e_3.29%,#4578ff_94.24%)] p-7 text-white">
          <div aria-hidden="true" className="flex flex-wrap gap-2.5">
            {dark.zones.map((z) => (
              <span key={z} className="inline-flex items-center gap-2 rounded-full border border-white/28 bg-white/10 px-3 py-[7px] text-[14px]">
                <i className="size-2 rounded-full bg-[#7cf0a4]" />
                {z}
              </span>
            ))}
          </div>
          <div>
            <h3 className={`${CARD_T} text-white`}>{dark.title}</h3>
            <p className="mt-3 text-[16px] leading-[1.625] text-white/78 3xl:text-[18px] 3xl:leading-[1.5]">{dark.text}</p>
          </div>
        </aside>
        <aside className="grid content-start gap-3 rounded-2xl border border-[#e9e9e9] bg-[linear-gradient(180deg,#fff_0%,#f5f9fc_100%)] p-7">
          <h3 className={`${CARD_T} text-primary`}>{light.title}</h3>
          <p className={CAP}>{light.text}</p>
        </aside>
      </div>
    </div>
  );
}
