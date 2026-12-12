import { Linked } from "@/app/components/common/TextLinks";
import type { Rich } from "../types";

interface Props {
  table: { title: string; label?: string; caption: string; columns: string[]; rows: { label: string; cells: string[] }[]; blockLast?: boolean };
  title: string;
  paragraphs: Rich[];
  rule?: string;
  className?: string;
}

// Example table on a panel (e.g. "Sample Segmentation Policy", blockLast: the last column in red) beside a short text
export default function PolicyExample({ table: t, title, paragraphs, rule, className = "mt-6" }: Props) {
  return (
    <div className={`grid items-center gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12 ${className}`}>
      <figure className="m-0 min-w-0 rounded-2xl border border-[#e8e8e8] bg-[#f8f9fd] p-4 lg:p-6">
        <figcaption className="mb-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <b className="text-[18px] font-medium leading-[1.35] tracking-[-0.02em] text-primary">{t.title}</b>
          {t.label && <span className="text-[13px] text-[#6b6b6b]">{t.label}</span>}
        </figcaption>
        <div className="overflow-x-auto rounded-xl border border-[#e8e8e8] bg-white">
          <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
            <caption className="sr-only">{t.caption}</caption>
            <thead>
              <tr>
                {t.columns.map((c) => (
                  <th key={c} scope="col" className="bg-[#f8f9fd] px-3.5 py-[11px] text-[13px] font-medium uppercase tracking-[0.04em] text-[#6b6b6b]">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r) => (
                <tr key={r.label} className="border-t border-[#e8e8e8] align-top leading-[1.45]">
                  <th scope="row" className="px-3.5 py-[11px] font-medium text-[#111]">
                    {r.label}
                  </th>
                  {r.cells.map((c, i) => (
                    <td key={i} className={`px-3.5 py-[11px] ${t.blockLast && i === r.cells.length - 1 ? "text-[#b42318]" : "text-[#111]"}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>
      <div className="min-w-0">
        <h3 className="mb-2.5 text-[20px] font-medium leading-[1.4] tracking-[-0.03em] text-primary lg:text-[24px]">{title}</h3>
        {paragraphs.map((p, i) => (
          <p key={i} className={`text-18 text-paragraph ${i ? "mt-3" : ""}`}>
            <Linked value={p} />
          </p>
        ))}
        {rule && <p className="mt-3 border-l-2 border-primary pl-4 text-18 text-paragraph">{rule}</p>}
      </div>
    </div>
  );
}
