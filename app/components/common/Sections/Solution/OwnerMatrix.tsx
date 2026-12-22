import { CAP, CARD_T } from "./ui";

// Shared responsibility from the web hosting handoff: a title, text and legend beside a table of tasks; each cell is a pill,
// solid blue where that side leads and light where it supports. On a soft grey panel; the table scrolls sideways on phones.
interface Props {
  aside: { title: string; text: string; lead: string; support: string };
  label: string;
  columns: string[];
  rows: { label: string; cells: { text: string; lead?: boolean }[] }[];
  className?: string;
}

const PILL = "inline-block rounded-full px-2.5 py-[3px] text-[14px] font-medium";
const LEAD = `${PILL} bg-primary text-white`;
const SUPPORT = `${PILL} border border-[#c7d9fb] bg-[#eef5ff] text-primary`;

export default function OwnerMatrix({ aside, label, columns, rows, className = "mt-52" }: Props) {
  return (
    <div
      className={`grid gap-6 rounded-2xl border border-[#e9e9e9] bg-[linear-gradient(90deg,rgb(244_244_244/.25)_0%,rgb(240_240_240/.25)_100%)] p-6 xl:grid-cols-[340px_1fr] xl:items-start xl:gap-12 xl:p-8 ${className}`}
    >
      <div>
        <h3 className={`${CARD_T} text-primary`}>{aside.title}</h3>
        <p className={`${CAP} mt-2.5`}>{aside.text}</p>
        <div className="mt-5 grid gap-2.5 text-[15px] text-paragraph">
          <span className="inline-flex items-center gap-2.5">
            <i className="inline-block size-3 rounded-[3px] bg-primary" />
            {aside.lead}
          </span>
          <span className="inline-flex items-center gap-2.5">
            <i className="inline-block size-3 rounded-[3px] border border-[#c7d9fb] bg-[#eef5ff]" />
            {aside.support}
          </span>
        </div>
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={label}>
        <table className="w-full min-w-[560px] border-collapse text-[16px] leading-[1.5] text-paragraph 3xl:text-[18px]">
          <caption className="sr-only">{label}</caption>
          <thead>
            <tr>
              {columns.map((c, i) => (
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
            {rows.map((r) => (
              <tr key={r.label} className="[&:last-child>td]:border-b-0">
                <td className="border-b border-[#e3e8f0] px-4 py-3.5 text-left">{r.label}</td>
                {r.cells.map((c, i) => (
                  <td key={i} className="border-b border-[#e3e8f0] px-4 py-3.5 text-center">
                    <span className={c.lead ? LEAD : SUPPORT}>{c.text}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
