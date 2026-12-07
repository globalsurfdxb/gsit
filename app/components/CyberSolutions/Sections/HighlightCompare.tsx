import Link from "next/link";
import type { CSSProperties } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { CompareCell, Head } from "../types";
import { CheckCircle, Checklist, TINT } from "./ui";

interface Props {
  id?: string;
  head: Head;
  caption: string; // label over the row names, e.g. "Comparison"
  label: string; // accessible name of the table
  columns: { label: string; short?: string; badge?: string; href?: string }[]; // the first is highlighted; short: name above each value on phones
  rows: { label: string; values: CompareCell[] }[];
  overlap?: { title: string; items: string[] }; // "Where EPP & EDR Overlap" panel under the table
}

// lg: the value columns of each row line up in one grid, the first sitting on a raised navy panel.
// Below lg each row is its own card with the column names above the values.
const COL = ["lg:col-start-2", "lg:col-start-3", "lg:col-start-4"];

export default function HighlightCompare({ id, head, caption, label, columns, rows, overlap }: Props) {
  const four = columns.length === 3;
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={head} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
        <div
          role="group"
          aria-label={label}
          style={{ "--rows": rows.length + 2 } as CSSProperties}
          className={`mt-52 flex flex-col gap-3 lg:relative lg:mt-[calc(clamp(32px,2vw+17px,52px)+24px)] lg:grid lg:gap-0 lg:rounded-2xl lg:border lg:border-[#e8e8e8] lg:bg-[#f8f9fd] lg:px-6 ${
            four
              ? "lg:grid-cols-[minmax(150px,.55fr)_repeat(3,minmax(0,1fr))]"
              : "lg:grid-cols-[minmax(180px,.7fr)_minmax(0,1.15fr)_minmax(0,1.15fr)]"
          }`}
        >
          {/* raised navy panel behind the first value column */}
          <div
            aria-hidden="true"
            className="mx-3 -mt-6 hidden rounded-2xl bg-[linear-gradient(126.83deg,#1a2e6e_3.29%,#4578ff_140%)] shadow-[0_24px_40px_-16px_rgba(17,74,159,.45)] lg:col-start-2 lg:row-start-1 lg:block lg:[grid-row-end:var(--rows)]"
          />
          <div className="hidden pb-6 pt-8 text-[16px] uppercase text-[#6d6d6d] lg:col-start-1 lg:row-start-1 lg:flex lg:items-end">{caption}</div>
          {columns.map((c, i) => (
            <div
              key={c.label}
              className={`hidden flex-col justify-end gap-2.5 px-6 pb-6 pt-8 font-medium tracking-[-0.03em] lg:row-start-1 lg:flex ${COL[i]} ${
                four ? "text-18" : "text-[20px] leading-[1.4]"
              } ${i === 0 ? "relative z-1 mx-3 pt-2 text-white" : "text-[#242e37]"}`}
            >
              {c.badge && (
                <span className="-mt-1.5 self-start whitespace-nowrap rounded-full bg-linear-to-b from-[#fee5b4] to-[#e9cf55] px-4 py-1 text-[16px] font-normal leading-[1.445] tracking-normal text-[#6b4505] shadow-[0_8px_8px_0_#f9d47733]">
                  {c.badge}
                </span>
              )}
              {c.href ? (
                <Link href={c.href} className="underline underline-offset-[3px]">
                  {c.label}
                </Link>
              ) : (
                c.label
              )}
            </div>
          ))}

          {rows.map((r, ri) => (
            <div
              key={r.label}
              style={{ "--r": ri + 2 } as CSSProperties}
              className="grid gap-2 rounded-2xl border border-[#e8e8e8] bg-[#f8f9fd] p-4 lg:contents"
            >
              <div className="text-18 font-medium leading-[1.445] tracking-[-0.03em] text-[#242e37] lg:col-start-1 lg:flex lg:items-center lg:border-t lg:border-[#e8e8e8] lg:py-6 lg:pr-4 lg:[grid-row:var(--r)]">
                {r.label}
              </div>
              {r.values.map((v, i) => (
                <div
                  key={i}
                  className={`rounded-xl p-4 text-[16px] leading-[1.55] lg:flex lg:items-start lg:rounded-none lg:border-t lg:[grid-row:var(--r)] ${COL[i]} ${
                    four ? "lg:p-5" : "lg:p-6 lg:text-[17px] 3xl:text-[18px] 3xl:leading-[1.445]"
                  } ${
                    i === 0
                      ? "bg-[linear-gradient(126.83deg,#1a2e6e_3.29%,#1a3fa0_94.24%)] text-white lg:relative lg:z-1 lg:mx-3 lg:border-white/16 lg:bg-none"
                      : "border border-[#e8e8e8] bg-white text-paragraph lg:border-x-0 lg:border-b-0 lg:bg-transparent"
                  } ${ri === rows.length - 1 ? "lg:pb-8" : ""}`}
                >
                  <div>
                    <small className={`mb-1.5 block text-[13px] uppercase leading-[1.4] tracking-[0.02em] lg:hidden ${i === 0 ? "text-white/80" : "text-[#6d6d6d]"}`}>
                      {columns[i].short ?? columns[i].label}
                    </small>
                    {v.check && <CheckCircle className="mr-1.5 inline-block size-[18px] align-[-4px]" />}
                    {v.strong ? <strong className="font-medium">{v.text}</strong> : v.text}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {overlap && (
          <div className={`mt-6 flex flex-col gap-6 rounded-2xl border border-[#efefef] p-6 lg:flex-row lg:items-center lg:gap-12 lg:px-10 lg:py-8 ${TINT}`}>
            <h3 className="text-[22px] font-medium leading-[1.4] tracking-[-0.03em] text-primary lg:flex-[0_0_260px]">{overlap.title}</h3>
            <Checklist items={overlap.items} className="w-full lg:grid-cols-2" />
          </div>
        )}
      </div>
    </section>
  );
}
