import CtaBand from "@/app/components/common/Sections/CtaBand";
import { ServiceCard } from "@/app/components/common/Sections/ServicesGrid";
import LucideIcon from "@/app/components/common/LucideIcon";
import { Linked } from "@/app/components/common/TextLinks";
import type { Extra } from "./types";
import SampleCard from "./SampleCard";
import ChoiceCards from "./ChoiceCards";
import LinkCards from "./LinkCards";
import CheckBand from "./CheckBand";
import { CompareGrid } from "./HighlightCompare";
import StagePath from "./StagePath";
import InfoPanels from "./InfoPanels";
import PolicyExample from "./PolicyExample";

const COLS = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 xl:grid-cols-3", 4: "md:grid-cols-2 xl:grid-cols-4" };

// One block under a section's main content. nested: inside a "pair", so no top margin of its own
function Block({ b, nested }: { b: Extra; nested?: boolean }) {
  const mt = nested ? "" : "mt-6";
  switch (b.kind) {
    case "band":
      return <CtaBand data={b} className={nested ? "" : "mt-6"} />;
    case "checks":
      return <CheckBand {...b} />;
    case "sample":
      return <SampleCard sample={b.sample} className={mt} />;
    case "note":
      return (
        <div className={`flex flex-col md:flex-row items-start gap-4 rounded-2xl px-5 py-5 lg:px-6 ${b.tint === false ? "border border-[#e8ecf4] bg-white" : "bg-[#f3f6fc]"} ${mt}`}>
          <span className="grid size-5 md:size-10 shrink-0 place-items-center rounded-lg bg-white text-primary">
            <LucideIcon name={b.icon ?? "Info"} className="size-5" strokeWidth={1.5} />
          </span>
          <div className="grid gap-1 self-center">
            {b.title && <p className="text-20 font-medium tracking-[-0.02em] text-primary">{b.title}</p>}
            <p className="text-18 text-paragraph">
              <Linked value={b.text} />
            </p>
          </div>
        </div>
      );
    case "cards":
      return (
        <div className={nested ? "" : "mt-6 lg:mt-10"}>
          {b.title && <h3 className="mb-4 text-[22px] font-medium tracking-[-0.03em] text-primary">{b.title}</h3>}
          <div className={`grid gap-3 ${COLS[b.columns ?? 4]}`}>
            {b.items.map((it) => (
              <ServiceCard key={it.title} item={it} tint />
            ))}
          </div>
        </div>
      );
    case "choices":
      return <ChoiceCards items={b.items} columns={b.columns} title={b.title} className={b.title && !nested ? "mt-52" : mt} />;
    case "links":
      return <LinkCards {...b} className={nested ? "" : "mt-8 lg:mt-10"} />;
    case "compare":
      return <CompareGrid {...b.compare} className={nested ? "" : "mt-12 lg:mt-16"} />;
    case "pair":
      return (
        <div className={`grid items-stretch gap-4 ${b.wideFirst ? "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]" : "lg:grid-cols-2"} ${mt}`}>
          {b.items.map((x, i) => (
            <Block key={i} b={x} nested />
          ))}
        </div>
      );
    case "path":
      return <StagePath title={b.title} items={b.items} className={nested ? "" : "mt-8"} />;
    case "panels":
      return <InfoPanels items={b.items} wideFirst={b.wideFirst} className={mt} />;
    case "example":
      return <PolicyExample table={b.table} title={b.title} paragraphs={b.paragraphs} rule={b.rule} className={mt} />;
  }
}

// Blocks under a section's main content, in order
export default function Extras({ items }: { items?: Extra[] }) {
  if (!items?.length) return null;
  return (
    <>
      {items.map((b, i) => (
        <Block key={i} b={b} />
      ))}
    </>
  );
}
