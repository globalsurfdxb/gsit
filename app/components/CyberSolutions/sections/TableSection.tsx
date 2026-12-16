import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import TypesTable from "@/app/components/common/Sections/Solution/TypesTable";
import type { SectionOf } from "./pick";

export default function TableSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"table">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <TypesTable label={s.label} columns={s.columns} rows={s.rows} plainLast={s.plainLast} accentLast={s.accentLast} />
      <Extras items={s.after} />
    </Shell>
  );
}
