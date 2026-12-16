import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import TypesTable from "@/app/components/common/Sections/Solution/TypesTable";
import type { SectionOf } from "./pick";

export default function TableSection({ s }: { s: SectionOf<"table"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <TypesTable label={s.label} columns={s.columns} rows={s.rows} plainLast={s.plainLast} />
      <Extras items={s.after} />
    </Shell>
  );
}
