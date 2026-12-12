import Link from "next/link";

interface Props {
  label: string; // accessible name of the table
  columns: string[];
  rows: { label: string; href?: string; cells: string[] }[];
  plainLast?: boolean; // the last column in plain dark text instead of an italic quote
}

// Plain comparison table: row names (some linking to their page), then values; the last column is a quote
export default function TypesTable({ label, columns, rows, plainLast }: Props) {
  return (
    <div className="mt-52 overflow-x-auto rounded-2xl border border-[#e8ecf4]">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <caption className="sr-only">{label}</caption>
        <thead className="bg-[#f8f9fd]">
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col" className="px-5 py-3.5 text-18 font-normal text-[#6d6d6d] lg:px-6">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-[#eef1f6]">
              <th scope="row" className="px-5 py-4 text-18 font-medium lg:px-6">
                {r.href ? (
                  <Link href={r.href} className="text-primary hover:underline">
                    {r.label}
                  </Link>
                ) : (
                  <span className="text-[#111]">{r.label}</span>
                )}
              </th>
              {r.cells.map((c, i) => (
                <td key={i} className={`px-5 py-4 text-18 lg:px-6 ${i === r.cells.length - 1 && !plainLast ? "italic text-paragraph" : "text-[#111]"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
