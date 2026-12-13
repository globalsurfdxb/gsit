import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface ContrastTableData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  columns: string[]; // header labels: the row-label column first, then one per value column; the last column is tinted
  rows: { label: string; values: string[] }[];
}

interface Props {
  data: ContrastTableData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Before / after table, e.g. a manual room against a controlled one. On phones each row stacks, with the column name above each cell.
export default function ContrastTable({ data, variant, subtitleClass }: Props) {
  const last = data.columns.length - 2; // index of the tinted value column
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 overflow-hidden rounded-2xl border border-[#efefef]">
          <table className="w-full border-collapse text-left text-[15px] lg:text-16">
            <thead className="hidden md:table-header-group">
              <tr>
                {data.columns.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={`px-[22px] py-[18px] text-[12px] font-medium uppercase tracking-[0.06em] ${
                      i === data.columns.length - 1 ? "bg-[#f3f6ff] text-primary" : "bg-[#fcfcfc] text-paragraph"
                    }`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((r) => (
                <tr key={r.label} className="grid border-t border-[#e3e8f0] first:border-t-0 md:table-row md:first:border-t">
                  <th scope="row" className="px-[18px] pb-1.5 pt-4 align-top text-18 font-medium tracking-[-0.01em] text-[#111] md:w-[22%] md:px-[22px] md:py-[18px]">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td
                      key={i}
                      className={`text-18 px-[18px] align-top md:px-[22px] md:py-[18px] ${
                        i === last ? "bg-[#f3f6ff] pb-4 pt-3 text-[#111]" : "pt-1.5 pb-3 text-paragraph"
                      }`}
                    >
                      <span className={`mb-0.5 block text-[12px] uppercase tracking-[0.06em] md:hidden ${i === last ? "text-primary" : "text-paragraph"}`}>
                        {data.columns[i + 1]}
                      </span>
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
