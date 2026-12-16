import Band from "./Band";
import { CheckCircle, Chip, DARK, TINT } from "@/app/components/common/Sections/Solution/ui";
import type { Section } from "../types";

// Sections from the Identity & Access handoff (IAM, PAM, Secure Remote Access) that no existing component matched.
// Type and colours use the project tokens (text-24 / text-18, text-primary, text-paragraph, text-colorred).

// Red numbered risk cards: large light number, title and text on a pale red card
export function ThreatCards({ data }: { data: Extract<Section, { type: "threats" }> }) {
  return (
    <Band id={data.id} head={data.head} note={data.note} noteLinks={data.noteLinks}>
      <ol className="grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 lg:grid-cols-3 2xl:gap-[42px]">
        {data.items.map((it, i) => (
          <li
            key={it.title}
            className="flex h-full flex-col gap-4 rounded-2xl bg-[#fdf1f0] p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-16px_rgba(214,50,38,0.25)]"
          >
            <span aria-hidden="true" className="text-[46px] font-light leading-none tracking-[0.03em] text-colorred">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-24 font-medium leading-[1.5] text-paragraph">{it.title}</h3>
            <p className="text-18 leading-[1.6] text-paragraph">{it.text}</p>
          </li>
        ))}
      </ol>
    </Band>
  );
}

// Three cards (one navy) with an icon, a two-tone title and a line, then a line beside a blue rule
export function FactorCards({ data }: { data: Extract<Section, { type: "factors" }> }) {
  return (
    <Band id={data.id} head={data.head} note={data.note} noteLinks={data.noteLinks}>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-6">
        {data.items.map((it) => (
          <article
            key={it.muted}
            className={`flex min-h-[180px] flex-col justify-between overflow-hidden rounded-2xl p-4 md:min-h-[232px] md:p-6 ${it.dark ? DARK : TINT}`}
          >
            <div>
              <Chip icon={it.icon} dark={it.dark} className="mb-6" />
              <h3 className={`text-24 font-medium leading-[1.5] tracking-[-0.03em] ${it.dark ? "text-white" : "text-paragraph"}`}>
                <span className="block">{it.title}</span>
                <span className={`block ${it.dark ? "text-white/50" : "text-paragraph/50"}`}>{it.muted}</span>
              </h3>
            </div>
            <p className={`mt-4 text-18 leading-[1.445] lg:mt-6 ${it.dark ? "text-white" : "text-paragraph"}`}>{it.text}</p>
          </article>
        ))}
      </div>
      {data.rule && <p className="mt-6 border-l-2 border-primary pl-4 text-18 leading-[1.6] text-paragraph">{data.rule}</p>}
    </Band>
  );
}

const LEVEL = {
  low: "bg-[#fdecec] text-[#b42318]",
  mid: "bg-[#fff4e0] text-[#8a5a07]",
  high: "bg-[#e8f5ec] text-[#0a7a1e]",
};

// An optional lead paragraph and caption, then a four-column table: one card per row on phones and tablets, a table from 1024px.
// Each row has a level pill (low / medium / high) with an optional line under it; high rows are tinted on the table
export function MethodTable({ data }: { data: Extract<Section, { type: "methods" }> }) {
  const [c1, c2, c3, c4] = data.columns;
  const cols = "lg:grid lg:grid-cols-[1.1fr_1.4fr_1.4fr_1fr] lg:items-start lg:gap-6 lg:px-6 lg:py-[18px]";
  const label = "mb-0.5 block text-[12px] uppercase tracking-[0.05em] text-primary lg:hidden";
  return (
    <Band id={data.id} head={data.head} note={data.note} noteLinks={data.noteLinks}>
      {data.lede && <p className="text-18 leading-[1.6] text-paragraph [text-wrap:pretty]">{data.lede}</p>}
      {data.caption && <p className={`mb-4 text-18 leading-[1.5] text-paragraph ${data.lede ? "mt-52" : ""}`}>{data.caption}</p>}
      <div role="table" aria-label={data.label} className="grid gap-3 lg:gap-0 lg:overflow-hidden lg:rounded-2xl lg:border lg:border-[#e8e8e8] lg:bg-white">
        <div role="row" className={`hidden bg-linear-to-r from-[#f2f2f9] to-[#eaf1fc] text-[14px] uppercase tracking-[0.05em] text-primary ${cols}`}>
          {data.columns.map((c) => (
            <span key={c} role="columnheader">
              {c}
            </span>
          ))}
        </div>
        {data.rows.map((r) => (
          <div
            key={r.method}
            role="row"
            className={`grid gap-2.5 rounded-2xl border border-[#e8e8e8] bg-[#f8f9fd] px-5 py-[18px] text-18 leading-[1.5] text-paragraph lg:rounded-none lg:border-0 lg:border-t ${
              r.level.tone === "high" ? "" : "lg:bg-white"
            } ${cols}`}
          >
            <span role="rowheader" className="font-medium text-[#2e2e2e]">
              <span className={label}>{c1}</span>
              {r.method}
            </span>
            <span role="cell">
              <span className={label}>{c2}</span>
              {r.how}
            </span>
            <span role="cell">
              <span className={label}>{c3}</span>
              <em className={`mr-2 inline-block rounded-full px-2.5 py-[3px] text-[13px] font-medium not-italic ${LEVEL[r.level.tone]}`}>{r.level.text}</em>
              {r.detail && <small className="mt-1.5 block text-[14px] leading-[1.45]">{r.detail}</small>}
            </span>
            <span role="cell" className="text-primary">
              <span className={label}>{c4}</span>
              {r.use}
            </span>
          </div>
        ))}
      </div>
    </Band>
  );
}

// Two cards side by side: an icon, a title, an optional gold badge and ticked lines; the second navy
export function OwnCards({ data }: { data: Extract<Section, { type: "own" }> }) {
  return (
    <Band id={data.id} head={data.head} note={data.note} noteLinks={data.noteLinks}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-[30px]">
        {data.cards.map((c) => (
          <article
            key={c.title}
            className={`flex flex-col gap-[18px] rounded-2xl border p-6 md:p-8 ${c.dark ? `border-transparent ${DARK}` : `border-[#efefef] ${TINT}`}`}
          >
            <Chip icon={c.icon} dark={c.dark} size="sm" />
            <h3 className={`text-24 font-medium leading-[1.35] tracking-[-0.02em] ${c.dark ? "text-white" : "text-primary"}`}>{c.title}</h3>
            {c.badge && (
              <span className="-mt-2 self-start rounded-full bg-linear-to-b from-[#fee5b4] to-[#e9cf55] px-4 py-1 text-[15px] leading-[1.445] text-[#6b4505] shadow-[0_8px_8px_0_#f9d47733]">
                {c.badge}
              </span>
            )}
            <ul className="m-0 grid list-none gap-3 p-0">
              {c.checks.map((t) => (
                <li key={t} className={`flex gap-3 text-18 leading-[1.5] ${c.dark ? "text-white" : "text-paragraph"}`}>
                  <CheckCircle className={`size-6 ${c.dark ? "text-white" : "text-primary"}`} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Band>
  );
}
