import type { Sample } from "../types";

const STATUS = {
  red: "bg-[#fdecec] text-[#b42318]",
  amber: "bg-[#fef4e2] text-[#9a5b00]",
  blue: "bg-[#eaf1fd] text-primary",
  green: "bg-[#e7f6ec] text-[#0a7a1e]",
};

// Illustrative example card (e.g. "Sample Firewall Sizing Summary", a WAF tuning summary or an AI event log):
// label / value rows, stage pills, throughput bars, chips and a small table with status pills
export default function SampleCard({ sample, className = "" }: { sample: Sample; className?: string }) {
  const s = sample;
  const split = !!(s.rows && s.bars); // rows on the left, bars on the right
  return (
    <figure className={`m-0 rounded-2xl border border-[#e8ecf4] bg-[#f8f9fd] p-5 lg:p-7 ${className}`}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <b className="text-[19px] font-medium tracking-[-0.02em] text-primary">{s.title}</b>
        {s.label && <span className="text-[13px] text-[#6d6d6d]">{s.label}</span>}
      </figcaption>

      <div className={`mt-5 grid gap-6 ${split ? "lg:grid-cols-[1fr_1.1fr] lg:gap-10" : ""}`}>
        {s.rows && (
          <dl className="m-0 grid content-start">
            {s.rows.map((r) => (
              <div key={r.label} className="grid grid-cols-[110px_1fr] gap-3 border-b border-[#e3e8f0] py-3 text-16 last:border-0">
                <dt className="text-[#6d6d6d]">{r.label}</dt>
                <dd className="m-0 font-medium text-[#111]">{r.text}</dd>
              </div>
            ))}
          </dl>
        )}

        {(s.bars || s.chips || s.stages || s.table) && (
          <div className="grid min-w-0 content-start gap-4">
            {s.stages && (
              <div className="flex flex-wrap gap-2">
                {s.stages.map((st) => (
                  <span
                    key={st.strong}
                    className={`rounded-full border px-3.5 py-1.5 text-[13px] ${
                      st.active ? "border-primary bg-primary text-white" : "border-[#dce5f5] bg-white text-paragraph"
                    }`}
                  >
                    <b className={`font-medium ${st.active ? "" : "text-primary"}`}>{st.strong}</b> · {st.text}
                  </span>
                ))}
              </div>
            )}

            {s.bars && (
              <div className="grid gap-3">
                <p className="text-18 font-medium text-[#111]">{s.bars.title}</p>
                {s.bars.items.map((b) => (
                  <div key={b.label} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 text-16 sm:grid-cols-[150px_1fr_auto]">
                    <span className="text-paragraph">{b.label}</span>
                    <span className="col-span-2 row-start-2 h-2 overflow-hidden rounded-full bg-[#e3e8f0] sm:col-span-1 sm:row-start-auto">
                      <i className={`block h-full rounded-full ${b.ok ? "bg-primary" : "bg-[#9fb6dc]"}`} style={{ width: `${b.percent}%` }} />
                    </span>
                    <b className="font-medium text-[#111]">{b.value}</b>
                  </div>
                ))}
                {s.bars.note && <p className="text-16 text-paragraph">{s.bars.note}</p>}
              </div>
            )}

            {s.chips && (
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {s.chips.map((c) => (
                  <li
                    key={c.text}
                    className={`rounded-full border px-3.5 py-1 text-[13px] font-medium ${
                      c.active ? "border-primary bg-primary text-white" : "border-[#dce5f5] bg-white text-primary"
                    }`}
                  >
                    {c.text}
                  </li>
                ))}
              </ul>
            )}

            {s.table && (
              <div className="overflow-x-auto rounded-xl border border-[#e3e8f0] bg-white">
                <table className="w-full min-w-[460px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr>
                      {[...s.table.columns].map((c) => (
                        <th key={c} scope="col" className="border-b border-[#e3e8f0] px-4 py-2.5 font-normal text-[#6d6d6d]">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r, i) => (
                      <tr key={i} className="border-b border-[#eef1f6] last:border-0">
                        {r.cells.map((c, j) => (
                          <td key={j} className="px-4 py-3 text-[#111]">
                            {typeof c === "string" ? (
                              c
                            ) : (
                              <>
                                {c.before}
                                <code className="rounded bg-[#eef3fb] px-1.5 py-0.5 font-mono text-[12.5px] text-primary">{c.code}</code>
                              </>
                            )}
                          </td>
                        ))}
                        <td className="px-4 py-3">
                          <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12.5px] font-medium ${STATUS[r.status.tone]}`}>{r.status.text}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
      {s.foot && <p className="mt-4 text-[13.5px] text-paragraph">{s.foot}</p>}
    </figure>
  );
}
