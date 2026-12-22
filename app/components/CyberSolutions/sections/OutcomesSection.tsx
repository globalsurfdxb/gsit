import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import OutcomeCards from "@/app/components/common/Sections/Solution/OutcomeCards";
import type { SectionOf } from "./pick";

export default function OutcomesSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"outcomes">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <OutcomeCards items={s.items} />
      <Extras items={s.after} />
    </Shell>
  );
}
