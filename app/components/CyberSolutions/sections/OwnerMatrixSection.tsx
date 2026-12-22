import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import OwnerMatrix from "@/app/components/common/Sections/Solution/OwnerMatrix";
import type { SectionOf } from "./pick";

export default function OwnerMatrixSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"ownerMatrix">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <OwnerMatrix aside={s.aside} label={s.label} columns={s.columns} rows={s.rows} />
      <Extras items={s.after} />
    </Shell>
  );
}
