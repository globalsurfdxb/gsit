import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import QuoteFactors from "@/app/components/common/Sections/Solution/QuoteFactors";
import type { SectionOf } from "./pick";

export default function QuoteSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"quote">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <QuoteFactors checks={s.checks} table={s.table} tableFirst={s.tableFirst} />
      <Extras items={s.after} />
    </Shell>
  );
}
