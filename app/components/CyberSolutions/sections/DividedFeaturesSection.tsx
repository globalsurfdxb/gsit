import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import DividedFeatures from "@/app/components/common/Sections/Solution/DividedFeatures";
import type { SectionOf } from "./pick";

export default function DividedFeaturesSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"dividedFeatures">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <DividedFeatures items={s.items} />
      <Extras items={s.after} />
    </Shell>
  );
}
