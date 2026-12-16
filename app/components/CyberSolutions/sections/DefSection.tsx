import Definition from "@/app/components/common/Sections/Solution/Definition";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import type { SectionOf } from "./pick";

export default function DefSection({ s }: { s: SectionOf<"def"> }) {
  return (
    <Definition id={s.id} head={s.head} headInside={s.headInside} lead={s.lead} paragraphs={s.paragraphs} feats={s.feats} panel={s.panel}>
      <Extras items={s.after} />
    </Definition>
  );
}
