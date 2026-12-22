import ChecklistColumns from "@/app/components/common/Sections/ChecklistColumns";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import type { SectionOf } from "./pick";

// Two checklists side by side (shared ChecklistColumns), with ticks and an optional navy column
export default function CheckColumnsSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"checkColumns">; w?: string }) {
  return (
    <ChecklistColumns id={s.id} data={{ ...s.head, columns: s.columns }} variant="defaultBorder" subtitleClass={w} ticks>
      <Extras items={s.after} />
    </ChecklistColumns>
  );
}
