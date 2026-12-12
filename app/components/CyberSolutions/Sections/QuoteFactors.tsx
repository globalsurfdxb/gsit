import { DARK, Tick } from "./ui";

interface Props {
  checks: { title: string; items: string[]; tip?: { label: string; text: string }; foot?: string };
  table: { title?: string; rows: { label: string; text: string }[] };
  tableFirst?: boolean; // navy table on the left
}

// What we size or price against (ticked lines) beside a navy table of what a quote is made of
export default function QuoteFactors({ checks, table, tableFirst }: Props) {
  const list = (
    <div className="flex flex-col gap-5 rounded-2xl border border-[#e8ecf4] bg-white p-6 lg:p-8">
      <h3 className="text-[22px] font-medium leading-[1.35] tracking-[-0.03em] text-primary">{checks.title}</h3>
      <ul className="m-0 grid list-none gap-x-6 gap-y-3.5 p-0 sm:grid-cols-2">
        {checks.items.map((t) => (
          <Tick key={t}>{t}</Tick>
        ))}
      </ul>
      {checks.tip && (
        <p className="border-l-2 border-primary pl-4 text-18 text-paragraph">
          <b className="font-medium text-[#111]">{checks.tip.label}</b> {checks.tip.text}
        </p>
      )}
      {checks.foot && <p className="text-18 text-primary">{checks.foot}</p>}
    </div>
  );
  const dark = (
    <div className={`rounded-2xl p-6 lg:p-8 ${DARK}`}>
      {table.title && <h3 className="text-[22px] font-medium leading-[1.35] tracking-[-0.03em] text-white">{table.title}</h3>}
      <dl className={`m-0 grid ${table.title ? "mt-4" : ""}`}>
        {table.rows.map((r) => (
          <div key={r.label} className="grid gap-1.5 border-b border-white/16 py-4 last:border-0 sm:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] sm:gap-6">
            <dt className="text-18 font-medium text-white">{r.label}</dt>
            <dd className="m-0 text-18 text-white/80">{r.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
  return (
    <div className="mt-52 grid items-stretch gap-4 lg:grid-cols-2 lg:gap-5">
      {tableFirst ? dark : list}
      {tableFirst ? list : dark}
    </div>
  );
}
