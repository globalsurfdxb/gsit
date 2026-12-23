import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import CustomButton from "@/app/components/common/CustomButton";
import PlanCompareTable, { PlanCompareRows } from "@/app/components/common/Sections/PlanCompareTable";
import Cta from "@/app/components/common/Cta";

// hideUrl: optional, same-page href ("#…") as a button, so no address shows on hover (see CustomButton)
type Button = { text: string; icon: string; bgButton: string; dark: boolean; href: string; hideUrl?: boolean };

export interface OptionCard {
  kicker: string;
  title: string;
  text: string;
  fit?: { label: string; text: string }; // e.g. "Best for" ...
  link?: { text: string; href: string };
  highlight?: boolean; // tinted card, e.g. the recommended option
}

export interface OptionTable {
  id?: string; // anchor, e.g. "vmsizes"
  title?: string; // heading above the table; omit when the section heading covers it
  titleAs?: "h2" | "h3"; // tag of the title (default h3, small title); "h2": a section heading (HeadingTag: size, title case, blue last words)
  highlightLast?: number; // with titleAs "h2": words in blue when the heading fits on one line (default 2)
  columns: string[]; // header labels; the last column holds the row link
  rows: { cells: string[]; link?: { text: string; href: string } }[];
  note?: string;
  intro?: string; // line under the title
  pill?: number; // index of a column shown as small tags, e.g. a migration path
  style?: "compare" | "compareRows"; // compare: column cards + CTA box (PlanCompareTable); compareRows: striped rows (PlanCompareRows)
  highlight?: number; // with style "compare": column to feature (default: last)
  freezeFirstColumn?: boolean; // keep row labels visible while plan columns scroll on narrow screens
}

export interface OptionCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  data: OptionCard[]; // empty for a table-only section
  table?: OptionTable; // optional table under the cards (e.g. VM sizes)
  buttons?: Button[];
  columns?: 3 | 4; // cards per row on wide screens (default 3)
}

interface Props {
  data: OptionCardsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  id?: string;
}

const cell = "border-b border-[#e3e8f0] px-4 py-3.5 text-left align-top lg:px-5";

// Table with an optional title and intro above it; first: right under the section heading.
// Also used on its own under other sections (e.g. migration paths under the process steps)
export function OptionTableBlock({ table, first }: { table: OptionTable; first?: boolean }) {
  return (
    <>
      {table.title &&
        (table.titleAs === "h2" ? (
          <div id={table.id} className="mt-10 scroll-mt-4">
            <HeadingTag as="h2" text={table.title} highlightLast={table.highlightLast} />
          </div>
        ) : (
          <h3 id={table.id} className="mt-10 scroll-mt-4 text-[22px] font-medium tracking-[-0.03em] text-[#111]">
            {table.title}
          </h3>
        ))}
      {table.intro && <p className="mt-2 max-w-[70ch] text-16 text-paragraph">{table.intro}</p>}
      {/* The table scrolls sideways on narrow screens instead of squashing the columns */}
      <div
        tabIndex={table.freezeFirstColumn ? 0 : undefined}
        role={table.freezeFirstColumn ? "region" : undefined}
        aria-label={table.freezeFirstColumn ? "Plan comparison table" : undefined}
        className={`${table.title ? "mt-4" : first ? "mt-52" : "mt-10"} overflow-x-auto rounded-2xl border border-[#e3e8f0]`}
      >
        <table className={`w-full min-w-[560px] border-collapse text-16 ${table.freezeFirstColumn ? "table-fixed" : ""}`}>
          {table.freezeFirstColumn && (
            <colgroup>
              <col className="w-[28%] md:w-[40%]" />
              {table.columns.slice(1).map((_, i) => <col key={i} className="w-[24%] md:w-[20%]" />)}
            </colgroup>
          )}
          <thead className="bg-bgF5F9FC">
            <tr>
              {table.columns.map((c, i) => (
                <th key={i} scope="col" className={`${cell} text-[14px] font-medium text-[#111] ${table.freezeFirstColumn && i === 0 ? "sticky left-0 z-10 bg-bgF5F9FC shadow-[inset_-1px_0_0_#e3e8f0,6px_0_8px_-6px_rgb(17_74_159_/_0.18)] md:static md:shadow-none" : ""}`}>
                  {i === table.columns.length - 1 && table.rows.some((r) => r.link) ? <span className="sr-only">{c}</span> : c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r) => (
              <tr key={r.cells[0]} className="last:[&>*]:border-b-0">
                {r.cells.map((v, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className={`${cell} font-medium text-[#111] ${table.freezeFirstColumn ? "sticky left-0 z-[1] bg-white shadow-[inset_-1px_0_0_#e3e8f0,6px_0_8px_-6px_rgb(17_74_159_/_0.18)] md:static md:shadow-none" : ""}`}>
                      {v}
                    </th>
                  ) : (
                    <td key={i} className={`${cell} text-paragraph`}>
                      {i === table.pill ? (
                        <span className="inline-block whitespace-nowrap rounded-sm border border-[#ebf2fd] bg-[#eef5ff] px-2.5 py-0.5 text-[13px] font-medium uppercase tracking-[0.04em] text-primary">
                          {v}
                        </span>
                      ) : (
                        v
                      )}
                    </td>
                  ),
                )}
                {r.link && (
                  <td className={`${cell} text-right`}>
                    <Link href={r.link.href} className="font-medium text-primary hover:underline">
                      {r.link.text}
                    </Link>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="mt-4  text-[14.5px] text-paragraph">{table.note}</p>}
    </>
  );
}

// Three option cards (kicker, title, text, "Best for" line, optional link),
// with an optional comparison table and buttons underneath
export default function OptionCards({ data, variant, subtitleClass, id }: Props) {
  const { table, buttons } = data;
  // Compare-style tables: the note and first button sit together in a CTA box, as under the site's compare tables
  const compare = table?.style === "compare" || table?.style === "compareRows";

  return (
    <section id={id} className="scroll-mt-4 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        {data.data.length > 0 && (
        <div className={`mt-52 grid gap-3 ${data.columns === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
          {data.data.map((c) => (
            <article
              key={c.title}
              className={`flex min-w-0 flex-col gap-3 rounded-2xl border p-6 ${
                c.highlight ? "border-[#c7d9fb] bg-linear-to-b from-[#eef4fd] to-[#f6f9ff]" : "border-[#efefef] bg-[#fcfcfc]"
              }`}
            >
              <span
                className={`self-start rounded-sm border px-2 py-0.5 text-[12px] uppercase tracking-[0.06em] ${
                  c.highlight ? "border-primary bg-primary text-white" : "border-[#ebf2fd] bg-[#eef5ff] text-primary"
                }`}
              >
                {c.kicker}
              </span>
              <h3 className="text-[20px] font-medium leading-[1.3] tracking-[-0.02em] text-[#111]">{c.title}</h3>
              <p className="text-16 text-paragraph">{c.text}</p>
              {c.fit && (
                <p className="border-t border-[#e3e8f0] pt-3 text-[14.5px] text-paragraph">
                  <b className="font-medium text-[#111]">{c.fit.label}</b> {c.fit.text}
                </p>
              )}
              {c.link && (
                <Link
                  href={c.link.href}
                  className="group mt-auto inline-flex items-center gap-1.5 self-start pt-1.5 text-16 font-medium text-primary hover:underline"
                >
                  {c.link.text}
                  <ArrowRight aria-hidden="true" strokeWidth={1} className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              )}
            </article>
          ))}
        </div>
        )}

        {table &&
          (compare ? (
            <>
              {table.style === "compareRows" ? (
                <PlanCompareRows table={{ ...table, note: undefined }} className={data.data.length ? "mt-10" : "mt-6 md:mt-52"} />
              ) : (
                <PlanCompareTable table={{ ...table, note: undefined }} className={data.data.length ? "mt-10" : "mt-6 md:mt-52"} />
              )}
              {(table.note || buttons?.[0]) && (
                <Cta
                  items={{ description: table.note, button: buttons?.[0]?.text ?? "", href: buttons?.[0]?.href, background: "bg-[#F5F9FC]" }}
                  classcta="mt-6 md:mt-8"
                  buttonClass="!w-fit shrink-0 whitespace-nowrap"
                  hideUrl={buttons?.[0]?.hideUrl}
                />
              )}
            </>
          ) : (
            <OptionTableBlock table={table} first={!data.data.length} />
          ))}

        {buttons && !compare && (
          <div className="mt-5 flex flex-wrap gap-4">
            {buttons.map((b) => (
              <CustomButton key={b.text} text={b.text} icon={b.icon} bgButton={b.bgButton} dark={b.dark} href={b.href} hideUrl={b.hideUrl} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
