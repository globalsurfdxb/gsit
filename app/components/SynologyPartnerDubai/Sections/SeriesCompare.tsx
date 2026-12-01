import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";

export interface SeriesCompareData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  columns: string[]; // header labels; the first column holds the series names
  rows: string[][];
  notes: { icon: string; title: string; text: string }[]; // buying notes under the table
}

// Buying guide: a table comparing the series, then short notes on warranty, drives and support
export default function SeriesCompare({ data }: { data: SeriesCompareData }) {
  const cell = "border-b border-[#e3e8f0] px-4 py-3.5 text-left align-top lg:px-5";

  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />

        {/* The table scrolls sideways on narrow screens instead of squashing the columns */}
        <div className="mt-52 overflow-x-auto rounded-2xl border border-[#e3e8f0]">
          <table className="w-full min-w-[720px] border-collapse text-16">
            <thead className="bg-bgF5F9FC">
              <tr>
                {data.columns.map((c) => (
                  <th key={c} scope="col" className={`${cell} text-[14px] font-medium text-[#111]`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((r) => (
                <tr key={r[0]} className="last:[&>*]:border-b-0">
                  {r.map((v, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className={`${cell} whitespace-nowrap font-medium text-[#111]`}>
                        {v}
                      </th>
                    ) : (
                      <td key={i} className={`${cell} text-paragraph`}>
                        {v}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {data.notes.map((n) => (
            <article key={n.title} className="flex min-w-0 flex-col gap-3 rounded-2xl border border-[#efefef] bg-[#fcfcfc] p-6">
              <span className="grid size-11 place-items-center rounded-lg border border-[#ebf2fd] bg-[#eef5ff] text-primary">
                <SvgIcon markup={n.icon} className="size-5.5" />
              </span>
              <h3 className="text-[20px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">{n.title}</h3>
              <p className="text-16 text-paragraph">{n.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
