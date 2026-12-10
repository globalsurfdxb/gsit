import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { Linked } from "@/app/components/common/TextLinks";

export interface OptionsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  caption: string; // screen-reader caption for the table
  columns: { label: string; sub?: string }[];
  rows: { label: string; values: string[] }[];
  footer?: string;
  links?: { text: string; href: string }[]; // phrases in the footer that link to another page
}

const linkCls = "text-primary underline underline-offset-[3px] hover:no-underline";

// Platform comparison: one column per option, one row per consideration. Scrolls sideways on phones.
export default function OptionsTable({ data, id, subtitleClass }: { data: OptionsData; id?: string; subtitleClass?: string }) {
  return (
    <section id={id} className="scroll-mt-4 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass={subtitleClass} />
        <div className="mt-52 overflow-x-auto rounded-2xl border border-[#e8e8e8] bg-[#f8f9fd]">
          <table className="w-full min-w-[760px] border-collapse text-left text-18 leading-[1.5]">
            <caption className="sr-only">{data.caption}</caption>
            <thead>
              <tr className="bg-white">
                <th scope="col" className="border-b border-[#e8e8e8] px-5 py-[18px] text-18 font-medium tracking-[-0.03em] text-[#242e37]">
                  Consideration
                </th>
                {data.columns.map((c) => (
                  <th key={c.label} scope="col" className="border-b border-[#e8e8e8] px-5 py-[18px] align-top text-18 font-medium tracking-[-0.03em] text-[#242e37]">
                    {c.label}
                    {c.sub && <span className="mt-1 block text-[14px] font-normal tracking-normal text-paragraph">{c.sub}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row) => (
                <tr key={row.label} className="[&:last-child>*]:border-b-0">
                  <th scope="row" className="w-[22%] border-b border-[#e8e8e8] px-5 py-[18px] align-top font-medium text-[#242e37]">
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={i} className="border-b border-[#e8e8e8] px-5 py-[18px] align-top text-paragraph">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {data.footer && (
          <p className="mt-4 text-18 text-paragraph">
            <Linked value={{ text: data.footer, links: data.links }} className={linkCls} />
          </p>
        )}
      </div>
    </section>
  );
}
