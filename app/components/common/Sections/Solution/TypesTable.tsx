import Link from "next/link";

interface Props {
  label: string; // accessible name of the table
  columns: string[];
  rows: { label: string; href?: string; cells: string[] }[];
  plainLast?: boolean; // the last column in plain dark text instead of an italic quote
  accentLast?: boolean; // the last column's values in primary with a 2px primary left line with a gap at top and bottom (e.g. "How we plan for it")
}

// Plain comparison table: row names (some linking to their page), then values; the last column is a quote
export default function TypesTable({ label, columns, rows, plainLast, accentLast }: Props) {
  const last = (i: number, n: number) => i === n - 1;
  const accent = "relative text-primary before:absolute before:left-0 before:top-4 before:bottom-4 before:w-0.5 before:bg-primary";
  return (
    <>
    {/* Phones: one card per row, each value under its column name, so no column is hidden off-screen */}
    <ul className="mt-52 grid gap-4 md:hidden" aria-label={label}>
      {rows.map((r) => (
        <li key={r.label} className="rounded-2xl border border-[#e8ecf4] p-5">
          <p className="text-18 font-medium">
            {r.href ? (
              <Link href={r.href} className="text-primary hover:underline">
                {r.label}
              </Link>
            ) : (
              <span className="text-[#111]">{r.label}</span>
            )}
          </p>
          <dl className="mt-3 grid gap-3">
            {r.cells.map((c, i) => (
              <div key={i} className={last(i, r.cells.length) && accentLast ? "border-l-2 border-primary pl-3" : ""}>
                <dt className="text-14 uppercase tracking-wide text-[#6d6d6d]">{columns[i + 1]}</dt>
                <dd className={`mt-1 text-16 ${last(i, r.cells.length) && accentLast ? "text-primary" : last(i, r.cells.length) && !plainLast ? "italic text-paragraph" : "text-[#111]"}`}>{c}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
    <div className="mt-52 hidden overflow-x-auto rounded-2xl border border-[#e8ecf4] md:block">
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
                <td key={i} className={`px-5 py-4 text-18 lg:px-6 ${i === r.cells.length - 1 && accentLast ? accent : i === r.cells.length - 1 && !plainLast ? "italic text-paragraph" : "text-[#111]"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}
