import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import LayerCards from "@/app/components/common/Sections/Solution/LayerCards";
import type { SectionOf } from "./pick";

export default function LayersSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"layers">; w?: string }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <LayerCards items={s.items} dark={s.dark} light={s.light} />
      <Extras items={s.after} />
    </Shell>
  );
}
