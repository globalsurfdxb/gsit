import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import StepTabs from "@/app/components/common/Sections/Solution/StepTabs";
import type { SectionOf } from "./pick";

export default function StepTabsSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"stepTabs">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <StepTabs items={s.items} allInHtml={s.allStepsInHtml} />
      <Extras items={s.after} />
    </Shell>
  );
}
