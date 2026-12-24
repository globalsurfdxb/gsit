import { ArrowRight, Cpu } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

// A list column of the diagram. text: optional small paragraph under the list (default none)
export interface FlowColumn {
  title: string;
  items: string[];
  text?: string;
}

export interface ControlFlowData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  label: string; // what the diagram shows, for screen readers
  inputs: FlowColumn; // what starts an action
  core: { title: string; text: string }; // what decides, in the navy card
  outputs: FlowColumn; // what it drives
  band: { strong: string; text: string }; // full-width layer under the three columns
  note?: string; // small print under the diagram
}

interface Props {
  data: ControlFlowData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

function ListColumn({ col }: { col: FlowColumn }) {
  return (
    <div className="min-w-0 rounded-2xl border border-[#efefef] bg-[#fcfcfc] p-4 md:p-[22px]">
      <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.06em] text-primary">{col.title}</p>
      <ul className="grid list-none gap-2 p-0">
        {col.items.map((it) => (
          <li key={it} className="rounded-lg border border-[#e3e8f0] bg-white px-3.5 py-2.5 text-[15px] text-[#111]">
            {it}
          </li>
        ))}
      </ul>
      {col.text && <p className="mt-3 text-[14px] text-paragraph">{col.text}</p>}
    </div>
  );
}

const Arrow = () => (
  <div aria-hidden="true" className="grid place-items-center text-primary">
    <ArrowRight strokeWidth={1.6} className="size-7 rotate-90 lg:rotate-0" />
  </div>
);

// Inputs → core → outputs diagram built from cards, with a full-width layer underneath (e.g. how a controlled room works)
export default function ControlFlow({ data, variant, subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div role="group" aria-label={data.label} className="mt-52 grid items-stretch gap-3 lg:grid-cols-[1fr_40px_1fr_40px_1fr]">
          <ListColumn col={data.inputs} />
          <Arrow />
          <div className="flex min-w-0 flex-col justify-center gap-2.5 rounded-2xl bg-[linear-gradient(143.49deg,#1a2e6e_3.29%,#2f5fd6_94.24%)] p-[22px] text-white/80">
            <span className="grid size-11 place-items-center rounded-lg border border-white/20 bg-white/10 text-white">
              <Cpu aria-hidden="true" strokeWidth={1.6} className="size-[22px]" />
            </span>
            <p className="text-[20px] font-medium tracking-[-0.02em] text-white">{data.core.title}</p>
            <p className="text-[15px]">{data.core.text}</p>
          </div>
          <Arrow />
          <ListColumn col={data.outputs} />
          <div className="rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] p-4 md:p-[22px] lg:col-span-full">
            <p className="text-[15px] text-paragraph">
              <b className="font-medium text-[#111]">{data.band.strong}</b> {data.band.text}
            </p>
          </div>
        </div>

        {data.note && <p className="mt-3.5 max-w-[100ch] text-[14px] text-paragraph">{data.note}</p>}
      </div>
    </section>
  );
}
