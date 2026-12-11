import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";
import type { DefPanel, Head, IconItem } from "../types";
import { DARK, Shell, TINT, Tick } from "./ui";
import { FeatList, TagPill } from "./InfoPanels";

interface Props {
  id?: string;
  head: Head;
  headInside?: boolean;
  lead?: { text: string; strong?: boolean };
  paragraphs: string[];
  feats: IconItem[];
  panel: DefPanel;
  children?: React.ReactNode; // blocks under the definition
}

// Two layer cards with ticked lines over a navy strip of numbered steps (switching & routing overview)
function Layers({ p }: { p: Extract<DefPanel, { kind: "layers" }> }) {
  return (
    <div aria-label={p.label} className={`grid min-w-0 gap-3 rounded-2xl p-3 sm:grid-cols-2 sm:gap-4 sm:p-4 ${TINT}`}>
      {p.layers.map((l) => (
        <div key={l.title} className="min-w-0 rounded-xl border border-[#e3e8f0] bg-white p-5 lg:p-6">
          <div className="mb-3.5 flex items-center gap-3.5 border-b border-[#e3e8f0] pb-3.5">
            <span className="grid size-[42px] shrink-0 place-items-center rounded-lg bg-[#eef5ff] text-primary">
              <LucideIcon name={l.icon} className="size-5" strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-[12px] font-medium uppercase leading-[1.4] tracking-[0.06em] text-[#6b6b6b]">{l.kicker}</p>
              <h3 className="text-[22px] font-medium leading-[1.3] tracking-[-0.02em] text-primary">{l.title}</h3>
            </div>
          </div>
          <ul className="m-0 grid list-none gap-2 p-0">
            {l.checks.map((c) => (
              <Tick key={c}>{c}</Tick>
            ))}
          </ul>
        </div>
      ))}
      <div className={`rounded-xl px-5 py-[18px] sm:col-span-2 lg:px-6 lg:py-5 ${DARK}`}>
        <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.06em] text-white/78">{p.scope.title}</p>
        <ol className="m-0 flex list-none flex-wrap gap-2 p-0">
          {p.scope.steps.map((s, i) => (
            <li key={s} className="inline-flex items-center gap-2 rounded-full bg-white/12 py-1.5 pl-1.5 pr-3 text-[14px] font-medium">
              <span aria-hidden="true" className="grid size-[22px] place-items-center rounded-full bg-white text-[12px] text-primary">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

// Link health rows (status, figures and a bar) over the list of where each app is sent (SD-WAN)
function Health({ p }: { p: Extract<DefPanel, { kind: "health" }> }) {
  return (
    <figure className="m-0 min-w-0 rounded-2xl border border-[#e8e8e8] bg-[#f8f9fd] p-4 lg:p-6">
      <figcaption className="mb-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <b className="text-[18px] font-medium leading-[1.35] tracking-[-0.02em] text-primary">{p.title}</b>
        {p.label && <span className="text-[13px] text-[#6b6b6b]">{p.label}</span>}
      </figcaption>
      <div className="grid gap-2.5">
        {p.links.map((l) => (
          <div key={l.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5 rounded-xl border border-[#e8e8e8] bg-white px-3.5 py-3">
            <b className="text-[15px] font-medium text-[#111]">{l.name}</b>
            <TagPill tag={l.tag} />
            <small className="col-span-2 flex flex-wrap gap-x-4 gap-y-0.5 text-[13px] text-[#6b6b6b]">
              {l.stats.map((s) => (
                <span key={s.label}>
                  {s.label} <em className="font-medium not-italic text-[#111]">{s.value}</em>
                </span>
              ))}
            </small>
            <span aria-hidden="true" className="col-span-2 h-1.5 overflow-hidden rounded-md bg-[#e2e8f2]">
              <i className={`block h-full rounded-md ${l.warn ? "bg-[#d98a0b]" : "bg-primary"}`} style={{ width: `${l.percent}%` }} />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3.5 overflow-hidden rounded-xl border border-[#e8e8e8] bg-white">
        <div className="bg-[#f8f9fd] px-3.5 py-2.5 text-[13px] font-medium uppercase tracking-[0.04em] text-[#6b6b6b]">{p.policy.title}</div>
        <ul className="m-0 list-none p-0">
          {p.policy.items.map((it) => (
            <li
              key={it.text}
              className="flex flex-wrap items-center justify-between gap-x-2.5 gap-y-1.5 border-t border-[#e8e8e8] px-3.5 py-2.5 text-[14px] leading-[1.45] text-[#111]"
            >
              {it.text}
              <TagPill tag={it.tag} />
            </li>
          ))}
        </ul>
      </div>
      {p.note && <p className="mt-3 text-[13px] leading-[1.5] text-[#6b6b6b]">{p.note}</p>}
    </figure>
  );
}

// Definition: a lead, paragraphs and icon features beside a panel.
// headInside: the tag and heading sit at the top of the left column instead of a header row (switching & routing overview)
export default function Definition({ id, head, headInside, lead, paragraphs, feats, panel, children }: Props) {
  const copy = (
    <div className="min-w-0">
      {headInside && <SectionHeader data={{ tag: head.tag, heading: head.heading, highlightLast: head.highlightLast }} variant="subtitle" />}
      {lead &&
        (lead.strong ? (
          <p className="text-[20px] leading-[1.45] tracking-[-0.01em] text-[#111] lg:text-[22px]">
            <strong className="font-medium">{lead.text}</strong>
          </p>
        ) : (
          <p className={`text-[17px] leading-[1.6] text-paragraph lg:text-[18px] ${headInside ? "mt-6" : ""}`}>{lead.text}</p>
        ))}
      {paragraphs.map((p) => (
        <p key={p} className={`text-18 text-paragraph ${headInside ? "mt-3.5" : "mt-4"}`}>
          {p}
        </p>
      ))}
      <FeatList items={feats} plain={headInside} className={headInside ? "mt-7 border-t border-[#e3e8f0] pt-6" : "mt-6"} />
    </div>
  );
  const grid = (
    <div
      className={`grid gap-7 lg:items-center ${
        headInside ? "lg:grid-cols-2 lg:gap-14" : "mt-52 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14"
      }`}
    >
      {copy}
      {panel.kind === "layers" ? <Layers p={panel} /> : <Health p={panel} />}
    </div>
  );
  if (!headInside)
    return (
      <Shell id={id} head={head}>
        {grid}
        {children}
      </Shell>
    );
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        {grid}
        {children}
      </div>
    </section>
  );
}
