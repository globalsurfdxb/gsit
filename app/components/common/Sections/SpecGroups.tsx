import { Download } from "lucide-react";
import type { CSSProperties } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import SpecAccordions, { type SpecGroup } from "./SpecAccordions";
import SpecTabs, { type SpecPane } from "./SpecTabs";

export type { SpecGroup, SpecPane };

// Comparison table: first column holds the row labels, then one column per version
export interface SpecTable {
  title?: string; // heading above the table, e.g. "Compare with similar models"
  columns: string[]; // header labels, e.g. ["Specification", "FS-124G", "FS-124G-FPOE"]
  rows: { label: string; values: string[] }[];
  // Optional narrow-screen sizing for tables whose columns have different content types
  mobileLayout?: { columnWidths: string[]; minWidth?: number; freezeFirst?: boolean };
}

export interface SpecGroupsDataType {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  columns?: SpecGroup[][]; // two columns of accordion groups
  table?: SpecTable; // or one comparison table, a column per version (used instead of the accordions)
  tables?: SpecTable[]; // or several tables, each under its own heading
  panes?: SpecPane[]; // or tabs, one per component, each with its own groups and datasheet
  note?: string; // e.g. the part number the specs apply to
  noteLink?: { text: string; href: string }; // link after the note, e.g. "Ask us." to the quote form
  datasheet?: { text: string; href: string };
  source?: string; // optional small print under the groups, e.g. where the figures come from
}

interface Props {
  data: SpecGroupsDataType;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

export default function SpecGroups({ data, variant, subtitleClass }: Props) {
  return (
    <section id="specs" className="bg-white py-82 rounded-2xl scroll-mt-8">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        {(data.note || data.datasheet) && (
          <div className="mt-52 mb-4 flex flex-wrap items-center justify-end gap-x-6 gap-y-3">
            {data.note && (
              <p className="text-[14px] text-paragraph">
                {data.note}
                {data.noteLink && (
                  <>
                    {" "}
                    <a href={data.noteLink.href} className="text-primary hover:underline">{data.noteLink.text}</a>
                  </>
                )}
              </p>
            )}
            {data.datasheet && (
              <a href={data.datasheet.href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-16 font-medium text-primary hover:underline">
                <Download strokeWidth={1} className="size-[18px]" />
                {data.datasheet.text}
              </a>
            )}
          </div>
        )}

        {[...(data.table ? [data.table] : []), ...(data.tables ?? [])].map((tbl, ti) => (
          <div key={ti} className={ti > 0 ? "mt-8" : data.note || data.datasheet ? "" : "mt-52"}>
            {tbl.title && <h3 className="mb-4 text-[20px] font-medium tracking-[-0.02em] text-[#111]">{tbl.title}</h3>}
            {/* The table scrolls sideways on narrow screens; the label column stays readable */}
            <div className="overflow-x-auto rounded-2xl border border-[#e3e8f0]">
              <table
                style={tbl.mobileLayout ? {
                  "--spec-mobile-min-width": `${tbl.mobileLayout.minWidth ?? 0}px`,
                } as CSSProperties : undefined}
                className={`w-full border-separate border-spacing-0 text-[14.5px] leading-[1.5] ${
                  tbl.columns.length === 2
                    ? "min-w-[360px] table-fixed"
                    : tbl.mobileLayout
                      ? "max-[1023px]:min-w-[var(--spec-mobile-min-width)] max-[1023px]:table-fixed min-[1024px]:min-w-[560px] min-[1024px]:table-auto"
                      : "min-w-[560px]"
                }`}
              >
                {tbl.mobileLayout && (
                  <colgroup>
                    {tbl.columns.map((_, ci) => (
                      <col
                        key={ci}
                        className="max-[1023px]:w-[var(--spec-mobile-column-width)] min-[1024px]:w-auto"
                        style={{ "--spec-mobile-column-width": tbl.mobileLayout!.columnWidths[ci] ?? "auto" } as CSSProperties}
                      />
                    ))}
                  </colgroup>
                )}
                <thead className="bg-bgF5F9FC">
                  <tr>
                    {tbl.columns.map((c, ci) => (
                      <th
                        key={c}
                        scope="col"
                        className={`border-b border-r border-[#e3e8f0] px-4 py-3.5 text-left text-[14px] font-medium text-[#111] last:border-r-0 lg:px-5 ${tbl.mobileLayout && !c.includes(" ") ? "max-[1023px]:whitespace-nowrap" : ""} ${
                          tbl.columns.length === 2
                            ? "w-1/2"
                            : tbl.mobileLayout
                              ? ci === 0 && tbl.mobileLayout.freezeFirst
                                ? "max-[1023px]:sticky max-[1023px]:left-0 max-[1023px]:z-10 max-[1023px]:bg-bgF5F9FC max-[1023px]:shadow-[inset_-1px_0_0_#e3e8f0,6px_0_8px_-6px_rgb(17_74_159_/_0.18)]"
                                : ""
                              : ci === 0
                                ? "max-[899px]:sticky max-[899px]:left-0 max-[899px]:z-10 max-[899px]:w-[140px] max-[899px]:min-w-[140px] max-[899px]:bg-bgF5F9FC max-[899px]:shadow-[inset_-1px_0_0_#e3e8f0,6px_0_8px_-6px_rgb(17_74_159_/_0.18)]"
                                : ""
                        }`}
                      >
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tbl.rows.map((r) => (
                    <tr key={r.label}>
                      <th scope="row" className={`border-t border-r border-[#e3e8f0] px-4 py-3 text-left align-top font-normal text-paragraph last:border-r-0 lg:px-5 ${tbl.columns.length === 2 ? "w-1/2" : tbl.mobileLayout ? (tbl.mobileLayout.freezeFirst ? "max-[1023px]:sticky max-[1023px]:left-0 max-[1023px]:z-[1] max-[1023px]:bg-white max-[1023px]:shadow-[inset_-1px_0_0_#e3e8f0,6px_0_8px_-6px_rgb(17_74_159_/_0.18)]" : "") : "max-[899px]:sticky max-[899px]:left-0 max-[899px]:z-[1] max-[899px]:w-[140px] max-[899px]:min-w-[140px] max-[899px]:bg-white max-[899px]:shadow-[inset_-1px_0_0_#e3e8f0,6px_0_8px_-6px_rgb(17_74_159_/_0.18)]"}`}>
                        {r.label}
                      </th>
                      {r.values.map((v, i) => (
                        // A tick cell (✓) is highlighted in the brand colour
                        <td key={i} className={`border-t border-r border-[#e3e8f0] px-4 py-3 align-top break-words text-[#111] last:border-r-0 lg:px-5 ${v.trim() === "✓" ? "text-primary" : ""}`}>
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        {data.columns && data.columns.length > 0 && (
          <SpecAccordions columns={data.columns} className={data.note || data.datasheet ? "" : "mt-52 "} />
        )}
        {data.panes && <SpecTabs panes={data.panes} />}
        {data.source && <p className="mt-4 text-[13px] text-paragraph">{data.source}</p>}
      </div>
    </section>
  );
}
