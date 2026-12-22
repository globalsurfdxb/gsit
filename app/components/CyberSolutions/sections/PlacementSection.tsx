import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import PlacementCards from "@/app/components/common/Sections/Solution/PlacementCards";
import type { SectionOf } from "./pick";

// Design option cards with a diagram each, a signal legend and a closing line (e.g. hotel access point placement)
export default function PlacementSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"placement">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <PlacementCards items={s.items} keyLabels={s.keyLabels} foot={s.foot} />
      <Extras items={s.after} />
    </Shell>
  );
}
