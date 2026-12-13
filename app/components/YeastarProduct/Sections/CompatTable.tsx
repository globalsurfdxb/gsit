import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { SpecTable } from "@/app/components/common/Sections/SpecGroups";

export interface CompatTableData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  table: SpecTable; // first column holds the host model, e.g. ["Model", "Series", "Module capacity", "Fitting"]
  note?: string; // small print under the table
}

interface Props {
  data: CompatTableData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Frozen first column. The rule + shadow only show while the table can scroll (it needs 640px,
// so from md up it fits and the column looks as before).
const frozen =
  "sticky left-0 z-[1] shadow-[inset_-1px_0_0_#e3e8f0,6px_0_8px_-6px_rgb(17_74_159_/_0.18)] md:shadow-none";

// Which Yeastar systems take a module or board, one row per host model
export default function CompatTable({ data, variant, subtitleClass }: Props) {
  const { table } = data;
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        {/* The table scrolls sideways on narrow screens; the model column stays frozen on the left
            (opaque background + edge shadow so the scrolling cells slide underneath, not over it).
            border-separate: with border-collapse a sticky cell's border would not move with it. */}
        <div className="mt-52 overflow-x-auto rounded-2xl border border-[#e3e8f0]">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-[14.5px] leading-[1.5]">
            <thead>
              <tr>
                {table.columns.map((c, ci) => (
                  <th
                    key={c}
                    scope="col"
                    className={`bg-bgF5F9FC px-4 py-3.5 text-left text-[14px] font-medium text-[#111] lg:px-5 ${ci === 0 ? frozen : ""} ${c.trim().toLowerCase() === "series" ? "whitespace-nowrap" : ""}`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className={`${frozen} border-t border-[#e3e8f0] bg-white px-4 py-3 text-left align-top font-medium text-[#111] lg:px-5`}>
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className={`border-t border-[#e3e8f0] px-4 py-3 align-top text-[#111] lg:px-5 ${table.columns[i + 1]?.trim().toLowerCase() === "series" ? "whitespace-nowrap" : ""}`}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {data.note && <p className="mt-4 text-[14px] text-paragraph">{data.note}</p>}
      </div>
    </section>
  );
}
