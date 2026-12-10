export interface ResponsibilityData {
  title: string;
  text: string;
  caption: string; // screen-reader caption for the table
  columns: [string, string, string]; // activity, GS IT, your business
  rows: [string, string, string][];
}

// "Who does what" panel shown under the delivery steps
export default function ResponsibilityTable({ data }: { data: ResponsibilityData }) {
  return (
    <div className="mt-52 grid gap-2 md:gap-8 rounded-2xl border border-[#e9e9e9] bg-linear-to-r from-[#f4f4f4]/20 to-[#f0f0f0]/20 p-4 md:p-6 xl:grid-cols-[minmax(0,360px)_1fr]">
      <div>
        <h3 className="text-24-medium text-primary">{data.title}</h3>
        <p className="mt-3 text-18 text-paragraph">{data.text}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-18 leading-[1.5]">
          <caption className="sr-only">{data.caption}</caption>
          <thead>
            <tr>
              {data.columns.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  className={`border-b border-[#e3e8f0] px-4 py-3.5 text-[15px] font-medium uppercase tracking-[0.03em] text-[#242e37] ${i ? "text-center" : "text-left"}`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map(([activity, ours, yours]) => (
              <tr key={activity}>
                <td className="border-b border-[#e3e8f0] px-4 py-3.5 text-paragraph">{activity}</td>
                <td className="border-b border-[#e3e8f0] px-4 py-3.5 text-center font-medium text-primary">{ours}</td>
                <td className="border-b border-[#e3e8f0] px-4 py-3.5 text-center font-medium text-primary">{yours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
