import { Check } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface BoxListData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: string[];
  note?: string; // e.g. what is sold separately
}

// "What comes in the box" as a plain checklist (no item photos), with an optional note under it
export default function BoxList({ data }: { data: BoxListData }) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
        <ul className="mt-52 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((it) => (
            <li key={it} className="flex items-center gap-3 rounded-xl border border-[#efefef] bg-[#fcfcfc] px-4 py-3.5 text-16 text-[#333]">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#eef5ff] text-primary">
                <Check className="size-3.5" strokeWidth={2.4} />
              </span>
              {it}
            </li>
          ))}
        </ul>
        {data.note && <p className="mt-4 text-16 text-paragraph">{data.note}</p>}
      </div>
    </section>
  );
}
