import ProcedureSteps from "@/app/components/common/Sections/ProcedureSteps";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function ProcedureSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"procedure">; w?: string }) {
  return (
    <Anchor id={s.id}>
      <ProcedureSteps variant="defaultBorder" subtitleClass={w} data={{ ...s.head, subhead: s.head.subhead, data: s.items }} columns={s.items.length === 3 ? 3 : 5}>
        <Extras items={s.after} />
      </ProcedureSteps>
    </Anchor>
  );
}
