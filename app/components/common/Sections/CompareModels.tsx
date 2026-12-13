"use client";

import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { useSyncedModel } from "./ModelSync";

export interface CompareModelsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  columns: { model: string; label: string; sub: string }[]; // one column per model
  rows: { label: string; values: string[] }[];
}

interface Props {
  data: CompareModelsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Frozen label column: opaque background, right rule and a soft shadow that separates it from the scrolling cells
const sticky =
  "sticky left-0 z-[1] px-3 py-3 align-top break-words shadow-[inset_-1px_0_0_#e3e8f0,6px_0_8px_-6px_rgb(17_74_159_/_0.18)] sm:px-4 2xl:shadow-[inset_-1px_0_0_#e3e8f0]";

// Side-by-side table of the values that differ between models; the model picked on the page is highlighted
export default function CompareModels({ data, variant, subtitleClass }: Props) {
  const [model] = useSyncedModel(data.columns.map((c) => c.model));

  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        {/* Scrolls sideways on narrow screens. Every column has a fixed minimum width (--label / --col) so text
            wraps inside its own cell instead of running into the next one. The label column is frozen (sticky)
            with a solid background and an edge shadow, so model columns slide cleanly underneath it. */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Model comparison table"
          className="mt-52 overflow-x-auto rounded-xl border border-[#e3e8f0] [--col:128px] [--label:118px] sm:[--col:150px] sm:[--label:180px] lg:[--label:200px]"
        >
          <table
            className="table-fixed border-separate border-spacing-0 text-left text-[13.5px] leading-[1.45] sm:text-[14.5px]"
            style={{ width: `max(100%, calc(var(--label) + ${data.columns.length} * var(--col)))` }}
          >
            <colgroup>
              <col className="w-(--label)" />
              {data.columns.map((c) => (
                <col key={c.model} />
              ))}
            </colgroup>
            <thead>
              <tr>
                <td className={`${sticky} bg-[#f3f6ff]`} />
                {data.columns.map((c) => (
                  <th
                    key={c.model}
                    scope="col"
                    className={`px-3 py-3 align-top text-[15px] font-medium tracking-[-0.01em] break-words transition-colors sm:px-4 sm:text-16 ${
                      c.model === model ? "bg-primary text-white" : "bg-[#f3f6ff] text-[#111]"
                    }`}
                  >
                    {c.label}
                    <small className={`block text-[13px] font-normal ${c.model === model ? "text-white/80" : "text-paragraph"}`}>{c.sub}</small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className={`${sticky} border-t border-[#e3e8f0] bg-white font-normal text-paragraph`}>
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td
                      key={i}
                      className={`border-t border-[#e3e8f0] px-3 py-3 align-top break-words text-[#111] transition-colors sm:px-4 ${
                        data.columns[i]?.model === model ? "bg-[#eef4fd]" : ""
                      }`}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
