import CustomButton from "@/app/components/common/CustomButton";
import Band from "./Band";
import type { Section } from "../types";

// Smaller sections used on one or two pages each

const tint = "rounded-2xl border border-[#efefef] bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]";

// Two cards side by side, the second dark (VAPT: internal and external testing)
export function ScopeCards({ data }: { data: Extract<Section, { type: "scope" }> }) {
  return (
    <Band id={data.id} head={data.head} note={data.note}>
      <div className="grid gap-6 md:grid-cols-2">
        {data.cards.map((c) => (
          <article
            key={c.label}
            className={`flex min-h-[180px] flex-col gap-5 overflow-hidden rounded-2xl p-4 md:min-h-[220px] md:p-6 2xl:min-h-[232px] ${
              c.dark ? "bg-linear-[143deg] from-[#1a2e6e] from-3% to-[#4578ff] to-94%" : "bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]"
            }`}
          >
            <span className={`self-start rounded-full px-3 py-1 text-[14px] leading-[1.4] ${c.dark ? "bg-white/16 text-white" : "bg-white text-primary"}`}>{c.label}</span>
            <h3 className={`text-[20px] font-medium leading-[1.75] tracking-[-0.03em] lg:text-24 lg:!leading-[1.5] ${c.dark ? "text-white" : "text-paragraph"}`}>
              <span className="block">{c.title}</span>
              <span className={`block ${c.dark ? "text-white/70" : "text-paragraph/50"}`}>{c.muted}</span>
            </h3>
            <p className={`max-w-[35ch] text-18 !leading-[1.5] ${c.dark ? "text-white" : "text-paragraph"}`}>{c.text}</p>
          </article>
        ))}
      </div>
    </Band>
  );
}

// Two-column table with a blue header row (VM: assessment vs testing vs management)
export function SimpleTable({ data }: { data: Extract<Section, { type: "table" }> }) {
  return (
    <Band id={data.id} head={data.head} note={data.note}>
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-0 overflow-hidden rounded-2xl border border-[#efefef] text-left text-16 !leading-[1.5]">
          <thead>
            <tr>
              {data.columns.map((c) => (
                <th key={c} className="border-b border-[#efefef] bg-primary px-5 py-4 align-top font-medium text-white">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r, i) => {
              const last = i === data.rows.length - 1 ? "" : "border-b border-[#efefef]";
              return (
                <tr key={r.label}>
                  <th scope="row" className={`w-[34%] bg-[#f2f2f9] px-5 py-4 align-top font-medium text-[#2e2e2e] ${last}`}>
                    {r.label}
                  </th>
                  <td className={`px-5 py-4 align-top text-paragraph ${last}`}>{r.text}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Band>
  );
}

// Term cards (EDR, XDR, MDR, SIEM) with one highlighted, then two plain cards
export function DefineCards({ data }: { data: Extract<Section, { type: "define" }> }) {
  return (
    <Band id={data.id} head={data.head} note={data.note}>
      <ul className="grid list-none gap-4 p-0 md:grid-cols-2 xl:grid-cols-4">
        {data.items.map((it) => (
          <li key={it.acronym} className={`flex flex-col gap-2.5 p-6 ${tint}`}>
            <span
              className={`self-start rounded-full px-3 py-1 text-[15px] font-semibold text-white ${
                it.highlight ? "bg-linear-[143deg] from-[#1a2e6e] to-[#4578ff]" : "bg-primary"
              }`}
            >
              {it.acronym}
            </span>
            <h3 className="text-[20px] font-medium leading-[1.4] text-[#2e2e2e]">{it.title}</h3>
            <p className="text-16 !leading-[1.5] text-paragraph">{it.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {data.duo.map((d) => (
          <div key={d.title} className="rounded-2xl border border-[#efefef] bg-white px-6 py-5">
            <h3 className="mb-1.5 text-[18px] font-medium text-primary">{d.title}</h3>
            <p className="text-16 !leading-[1.5] text-paragraph">{d.text}</p>
          </div>
        ))}
      </div>
    </Band>
  );
}

// Copy and a button (VAPT: Dubai & the UAE)
export function TextBlock({ data }: { data: Extract<Section, { type: "text" }> }) {
  return (
    <Band id={data.id} head={data.head} note={data.note}>
      <div className="flex max-w-[860px] flex-col gap-5">
        {data.paragraphs.map((p) => (
          <p key={p} className="text-18 !leading-[1.5] text-paragraph">
            {p}
          </p>
        ))}
      </div>
      <div className="mt-52 flex flex-wrap gap-4">
        {data.buttons.map((b) => (
          <CustomButton key={b.text} text={b.text} icon="ArrowRight" bgButton={b.outline ? "bg-white" : "bg-primary"} dark={!b.outline} href={b.href} />
        ))}
      </div>
    </Band>
  );
}
