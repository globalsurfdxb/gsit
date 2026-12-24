import { Plus } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { keepCaseWords } from "@/app/components/common/KeepCase";

interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqGroupsData {
  tag: string;
  heading: string;
  highlightLast: number;
  leftCount: number; // questions in the left column; the rest go in the right column
  groups: { title: string; items: FaqItem[] }[];
}

type Row = { group: string; item: FaqItem; n: number; first: boolean };

// FAQs in labelled groups, numbered 01–10 across two columns (one column below lg). Native <details>, so every answer
// is in the HTML and works without JavaScript. The FAQPage schema is built from the same data (see ../seo.ts).
export default function FaqGroups({ data }: { data: FaqGroupsData }) {
  let n = 0;
  const rows: Row[] = data.groups.flatMap((g) => g.items.map((item, i) => ({ group: g.title, item, n: ++n, first: i === 0 })));
  const columns = [rows.slice(0, data.leftCount), rows.slice(data.leftCount)];

  return (
    <section id="faq" className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={{ ...data, subhead: "" }} variant="defaultBorder" />

        <div className="mt-6 grid lg:grid-cols-2 lg:gap-x-[60px]">
          {columns.map((col, c) => (
            <div key={c}>
              {col.map((r, i) => (
                <div key={r.n}>
                  {/* Group label: at the start of each group; the right column opens with a blank label to line up */}
                  {(r.first || i === 0) && (
                    <p
                      aria-hidden={!r.first || undefined}
                      className={`mb-1 mt-7 text-[14px] uppercase tracking-[0.06em] text-paragraph ${!r.first ? "hidden lg:block" : ""}`}
                    >
                      {r.first ? keepCaseWords(r.group) : " "}
                    </p>
                  )}
                  <details className="group border-b border-[#D3D3D3]">
                    <summary className="flex cursor-pointer list-none justify-between gap-4 py-5 text-18 text-primary [&::-webkit-details-marker]:hidden">
                      <span className="flex gap-3.5">
                        <span className="shrink-0">{String(r.n).padStart(2, "0")}</span>
                        <span>{r.item.question}</span>
                      </span>
                      <Plus aria-hidden="true" strokeWidth={1.6} className="size-[22px] shrink-0 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none" />
                    </summary>
                    <p className="max-w-[66ch] pb-5 pl-8 text-16 leading-[1.625] text-paragraph">{r.item.answer}</p>
                  </details>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
