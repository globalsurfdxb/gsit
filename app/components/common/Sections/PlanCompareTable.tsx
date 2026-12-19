// Plan comparison in the style of the site's compare table (common/Difference/ComparisonTable):
// a soft blue panel, a plain feature column, light plan columns and one highlighted
// plan in the dark gradient. Takes any number of plan columns.
// Each column is its own rounded card; CSS subgrid keeps every row the same
// height across columns, so no JS measuring is needed. Narrow screens scroll sideways.

export interface PlanCompareData {
  columns: string[]; // first = feature label, then one per plan
  rows: { cells: string[] }[]; // cells in the same order as columns
  highlight?: number; // column index to feature (default: the last plan)
  note?: string;
}

const NOT = /^not included$/i;

export default function PlanCompareTable({ table, className = "mt-6 md:mt-52" }: { table: PlanCompareData; className?: string }) {
  const plans = table.columns.length - 1;
  const hl = table.highlight ?? table.columns.length - 1;
  const rowCount = table.rows.length + 1; // header + rows

  return (
    <>
      {/* Real table for screen readers; the visual grid below is column-based */}
      {/* sr-only on a wrapper: a <table> ignores the 1px width and would widen the page */}
      <div className="sr-only">
      <table>
        <thead>
          <tr>
            {table.columns.map((c) => (
              <th key={c} scope="col">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r, i) => (
            <tr key={i}>
              {r.cells.map((v, c) => (c === 0 ? <th key={c} scope="row">{v}</th> : <td key={c}>{v}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <div aria-hidden="true" className={`${className} overflow-x-auto rounded-3xl bg-[#F3F6FB]  md:p-6`}>
        <div
          className="grid gap-x-2 md:gap-x-4 3xl:gap-x-7.5"
          style={{
            gridTemplateColumns: `minmax(140px, 1fr) repeat(${plans}, minmax(170px, 1fr))`,
            gridTemplateRows: `repeat(${rowCount}, auto)`,
            minWidth: 140 + plans * 178,
          }}
        >
          {table.columns.map((col, c) => {
            const feature = c === 0;
            const dark = c === hl;
            return (
              <div
                key={col}
                className={`row-span-full grid grid-rows-subgrid ${
                  feature
                    ? "sticky left-0 z-10 bg-[#F3F6FB] shadow-[8px_0_12px_-10px_rgba(0,0,0,0.25)] lg:static lg:shadow-none"
                    : dark
                      ? "rounded-2xl bg-[linear-gradient(135deg,#1A2E6E_0%,#1A3FA0_100%)] shadow-[0_20px_40px_-12px_rgba(26,46,110,0.35)]"
                      : "rounded-2xl bg-[#F7FBFF]"
                }`}
                style={{ gridRow: `1 / span ${rowCount}` }}
              >
                <div
                  className={`flex items-start border-b border-[#D3D3D3] px-2 py-5 text-[16px] leading-[1.75] tracking-[-0.03em] md:px-4 md:py-6 md:font-medium lg:text-27 lg:leading-[1.2967] ${
                    feature ? "text-paragraph" : dark ? "text-white" : "text-[#111]"
                  }`}
                >
                  {col}
                </div>
                {table.rows.map((r, i) => {
                  const v = r.cells[c] ?? "";
                  return (
                    <div
                      key={i}
                      className={`flex items-center px-2 py-3 md:px-4 md:py-5 xl:py-6 ${
                        i < table.rows.length - 1 ? "border-b border-[#D3D3D3]" : ""
                      }`}
                    >
                      <p
                        className={`text-base md:text-18 ${
                          feature
                            ? "text-paragraph"
                            : dark
                              ? NOT.test(v)
                                ? "text-white/55"
                                : "text-white"
                              : NOT.test(v)
                                ? "text-[#ABAFB4]"
                                : "text-paragraph"
                        }`}
                      >
                        {v}
                      </p>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      {table.note && <p className="mt-4 text-[15px] text-paragraph">{table.note}</p>}
    </>
  );
}

// Second comparison design: one rounded panel read row by row. Dark gradient header
// row, striped body rows and a tinted featured column (default: the middle plan).
// The feature column stays pinned while the table scrolls sideways on small screens.
export function PlanCompareRows({ table, className = "mt-6 md:mt-52" }: { table: PlanCompareData; className?: string }) {
  const plans = table.columns.length - 1;
  const hl = table.highlight ?? Math.ceil(plans / 2);
  const th = "px-3 py-4 text-left align-top md:px-5 md:py-5";

  return (
    <>
      <div className={`${className} overflow-x-auto rounded-3xl border border-[#e3e8f0]`}>
        <table className="w-full border-collapse" style={{ minWidth: 140 + plans * 178 }}>
          <thead>
            <tr className="bg-[linear-gradient(135deg,#1A2E6E_0%,#1A3FA0_100%)] text-white">
              {table.columns.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  className={`${th} text-[16px] font-medium leading-[1.4] tracking-[-0.02em] lg:text-[22px] ${
                    i === 0 ? "sticky left-0 z-10 bg-[#1A2E6E] lg:static lg:bg-transparent" : ""
                  } ${i === hl ? "bg-white/10" : ""}`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r, ri) => {
              const stripe = ri % 2 ? "bg-[#F7FBFF]" : "bg-white";
              return (
                <tr key={ri} className={`${stripe} border-t border-[#e3e8f0]`}>
                  {r.cells.map((v, i) =>
                    i === 0 ? (
                      <th
                        key={i}
                        scope="row"
                        className={`${th} sticky left-0 z-10 ${stripe} text-base font-medium text-[#111] shadow-[8px_0_12px_-10px_rgba(0,0,0,0.25)] md:text-18 lg:static lg:shadow-none`}
                      >
                        {v}
                      </th>
                    ) : (
                      <td
                        key={i}
                        className={`${th} text-base md:text-18 ${i === hl ? "bg-[#EAF2FF] text-primary" : ""} ${
                          NOT.test(v) ? "text-[#ABAFB4]" : i === hl ? "" : "text-paragraph"
                        }`}
                      >
                        {v}
                      </td>
                    ),
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {table.note && <p className="mt-4 text-[15px] text-paragraph">{table.note}</p>}
    </>
  );
}
