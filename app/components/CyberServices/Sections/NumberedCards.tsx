import Band from "./Band";
import type { Section } from "../types";

type Data = Extract<Section, { type: "numbered" }>;

// Numbered capability cards, three to a row: number chip, bold title and text
export default function NumberedCards({ data }: { data: Data }) {
  return (
    <Band id={data.id} head={data.head} note={data.note}>
      <ol className="grid list-none gap-3 p-0 md:grid-cols-2 lg:grid-cols-3">
        {data.items.map((it, i) => (
          <li
            key={it.title}
            className="flex items-start gap-3.5 rounded-2xl border border-[#efefef] bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff] px-4 lg:px-5 py-[18px] text-16 !leading-[1.5] text-paragraph"
          >
            <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-lg bg-[#eef5ff] text-[14px] font-semibold text-primary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <b className="mb-1 block text-[18px] font-medium text-[#2e2e2e]">{it.title}</b>
              {it.text}
            </span>
          </li>
        ))}
      </ol>
    </Band>
  );
}
