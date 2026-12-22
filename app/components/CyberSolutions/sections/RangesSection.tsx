import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import SignalRanges from "@/app/components/common/Sections/Solution/SignalRanges";
import type { SectionOf } from "./pick";

export default function RangesSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"ranges">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <SignalRanges scale={s.scale} items={s.items} />
      <Extras items={s.after} />
    </Shell>
  );
}
