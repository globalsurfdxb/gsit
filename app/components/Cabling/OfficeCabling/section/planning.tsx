import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { OfficePlanningData } from "../data";

export default function OfficePlanningSection({ data }: { data: OfficePlanningData }) {
  return (
    <section id="planning" className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="default" subtitleClass="max-w-[52ch]" />

        <div className="mt-52 grid gap-8 3xl:grid-cols-[minmax(0,848px)_minmax(0,1fr)] 3xl:gap-[42px]">
          <div className="min-w-0">
            <h3 className="mb-6 text-[24px] font-medium leading-9 tracking-[-0.03em] text-primary">
              {data.tableTitle}
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-[#D3D3D3]">
              <table className="w-full min-w-[620px] border-collapse text-left">
                <thead className="bg-[#F5F9FC]">
                  <tr>
                    {data.columns.map((column, index) => (
                      <th
                        key={`${column}-${index}`}
                        className="border-b border-[#D3D3D3] px-4 py-4 text-[18px] font-medium leading-8 tracking-[-0.03em] text-paragraph"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.rows.map((row, rowIndex) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) => (
                        <td
                          key={`${row[0]}-${index}`}
                          className={`border-b border-[#D3D3D3] px-4 py-4 text-[18px] leading-8 ${rowIndex === data.rows.length - 1 ? "border-b-0" : ""} ${index === 1 ? "font-medium text-primary" : "text-paragraph"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 lg:mt-6 text-[16px] lg:text-[18px] leading-6 text-paragraph">
              <span className="text-primary">{data.footnoteLead}</span>
              {data.footnote}
            </p>
          </div>

          <div className="rounded-2xl bg-[#F5F9FC] p-6">
            <h3 className="text-[24px] font-medium leading-9 tracking-[-0.03em] text-primary">
              {data.routesTitle}
            </h3>
            <div className="mt-6 flex flex-col gap-5">
              {data.routes.map((route) => (
                <article key={route.title}>
                  <h4 className="text-[18px] font-medium leading-8 tracking-[-0.03em] text-primary">
                    {route.title}
                  </h4>
                  <p className="text-[18px] leading-[26px] text-paragraph">
                    {route.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
