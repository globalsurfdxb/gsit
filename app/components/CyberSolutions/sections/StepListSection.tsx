import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import StepList from "@/app/components/common/Sections/Solution/StepList";
import type { SectionOf } from "./pick";

export default function StepListSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"stepList">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <StepList items={s.items} aside={s.aside} />
      <Extras items={s.after} />
    </Shell>
  );
}
