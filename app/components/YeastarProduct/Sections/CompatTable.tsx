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

// Which Yeastar systems take a module or board, one row per host model
export default function CompatTable({ data, variant, subtitleClass }: Props) {
  const { table } = data;
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        {/* The table scrolls sideways on narrow screens */}
        <div className="mt-52 overflow-x-auto rounded-2xl border border-[#e3e8f0]">
          <table className="w-full min-w-[640px] border-collapse text-[14.5px] leading-[1.5]">
            <thead className="bg-bgF5F9FC">
              <tr>
                {table.columns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3.5 text-left text-[14px] font-medium text-[#111] lg:px-5">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r) => (
                <tr key={r.label} className="border-t border-[#e3e8f0]">
                  <th scope="row" className="px-4 py-3 text-left align-top font-medium text-[#111] lg:px-5">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className="px-4 py-3 align-top text-[#111] lg:px-5">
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
