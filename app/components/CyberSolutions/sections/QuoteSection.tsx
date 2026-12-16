import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import QuoteFactors from "@/app/components/common/Sections/Solution/QuoteFactors";
import type { SectionOf } from "./pick";

export default function QuoteSection({ s }: { s: SectionOf<"quote"> }) {
  return (
    <Shell id={s.id} head={s.head}>
      <QuoteFactors checks={s.checks} table={s.table} tableFirst={s.tableFirst} />
      <Extras items={s.after} />
    </Shell>
  );
}
